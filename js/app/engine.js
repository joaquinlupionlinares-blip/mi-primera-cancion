// Audio de la app: contexto, muestras, transporte, micrófono, latencia y trabajos pesados.
import { SampleBank } from '../audio/sampler.js';
import { Transport } from '../audio/transport.js';
import { Recorder } from '../audio/recorder.js';
import { sampleInsts } from '../audio/render.js';
import { getMeta, setMeta } from '../store/db.js';

export const audio = {
  ctx: null,
  bank: null,
  transport: null,
  recorder: null,
  manifest: null,
  latency: null, // { value, source: 'medida'|'estimada' }
  liveOut: null,
  testStream: null, // solo pruebas automáticas
};

export async function ensureAudio() {
  if (audio.ctx) {
    if (audio.ctx.state !== 'running') { try { await audio.ctx.resume(); } catch { /* sigue */ } }
    return audio;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) {
    const e = new Error('Este navegador no puede hacer sonar música. Abre la app en Safari (iPhone) o Chrome (Android) actualizados.');
    e.code = 'noaudio';
    throw e;
  }
  audio.ctx = new AC({ latencyHint: 'interactive' });
  setSession('playback');
  try { await audio.ctx.resume(); } catch { /* iOS: se reanuda en el siguiente toque */ }
  const res = await fetch('samples/manifest.json');
  audio.manifest = await res.json();
  audio.bank = new SampleBank(audio.manifest, 'samples/');
  audio.transport = new Transport(audio.ctx, audio.bank);
  const comp = audio.ctx.createDynamicsCompressor();
  comp.threshold.value = -8; comp.ratio.value = 8;
  audio.liveOut = audio.ctx.createGain();
  audio.liveOut.gain.value = 0.9;
  audio.liveOut.connect(comp).connect(audio.ctx.destination);
  const saved = await getMeta('latency');
  if (saved) audio.latency = saved;
  // Cambiar de altavoz a auriculares cambia la latencia: se avisa y se vuelve a estimar.
  navigator.mediaDevices?.addEventListener?.('devicechange', () => {
    if (audio.latency?.source === 'medida') {
      audio.latency = null;
      setMeta('latency', null);
      window.dispatchEvent(new CustomEvent('mpc:output-changed'));
    }
  });
  return audio;
}

/** iOS (Safari 16.4+): con 'playback' suena aunque el interruptor de silencio esté puesto. */
export function setSession(type) {
  try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* no soportado */ }
}

export async function loadStyleSounds(style, onProgress) {
  const insts = new Set(['piano', 'perc']);
  if (style.parts.guia) insts.add(style.guideSample || 'sax'); // la melodía guía: el instrumento elegido (o el saxo) y el piano
  for (const p of Object.values(style.parts)) for (const i of sampleInsts(p)) insts.add(i);
  await audio.bank.load(audio.ctx, [...insts], onProgress);
}

export async function openMic() {
  if (!audio.ctx) await ensureAudio(); // abrir el micro lo primero (p. ej. el afinador nada más abrir la app) dejaba el análisis sordo
  if (!audio.recorder) audio.recorder = new Recorder(audio.ctx);
  setSession('play-and-record');
  const report = await audio.recorder.open(audio.testStream || undefined);
  if (!audio.latency) audio.latency = { value: audio.recorder.estimatedLatency(), source: 'estimada' };
  return report;
}

export function closeMic() {
  audio.recorder?.close();
  audio.recorder = null;
  setSession('playback');
}

export const latencySec = () => audio.latency?.value ?? ((audio.ctx?.outputLatency || 0) + (audio.ctx?.baseLatency || 0) + 0.01);

export async function saveLatency(value, source) {
  audio.latency = { value, source, at: Date.now() };
  await setMeta('latency', audio.latency);
}

// ---------------------------------------------------------------- trabajo en segundo plano
let worker = null;
let seq = 0;
const pending = new Map();
export function runEnhance(data, sr, kind) {
  if (!worker) {
    worker = new Worker(new URL('../dsp/enhance-worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = (e) => { const p = pending.get(e.data.id); if (p) { pending.delete(e.data.id); e.data.error ? p.reject(new Error(e.data.error)) : p.resolve(e.data); } };
  }
  const id = ++seq;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    const copy = data.slice();
    worker.postMessage({ id, data: copy, sr, kind }, [copy.buffer]);
  });
}

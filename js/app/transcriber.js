// Escucha un audio y devuelve las notas que suenan, con Basic Pitch (Spotify, Apache-2.0) en el propio móvil.
// Nada sale del teléfono: el modelo se descarga con la app y se ejecuta aquí.

const BP_SR = 22050;
let bpMod = null, model = null;

async function loadModel() {
  if (!bpMod) bpMod = await import('../../vendor/basic-pitch/basic-pitch.js');
  if (!model) {
    await bpMod.tf.ready();
    model = new bpMod.BasicPitch(new URL('../../vendor/basic-pitch/model.json', import.meta.url).href);
    await model.model;
  }
  return bpMod;
}

/** Un trozo de audio (Float32Array a cualquier frecuencia) a mono 22 050 Hz. */
export async function toModelRate(data, sr) {
  if (sr === BP_SR) return data;
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const len = Math.max(1, Math.ceil(data.length * BP_SR / sr));
  const ctx = new OAC(1, len, BP_SR);
  const b = ctx.createBuffer(1, data.length, sr);
  b.copyToChannel(data, 0);
  const s = ctx.createBufferSource();
  s.buffer = b;
  s.connect(ctx.destination);
  s.start();
  const out = await new Promise((resolve, reject) => {
    ctx.oncomplete = (e) => resolve(e.renderedBuffer);
    const p = ctx.startRendering();
    if (p && p.then) p.then(resolve, reject);
  });
  return out.getChannelData(0);
}

/** AudioBuffer → mono, recortado entre `start` y `start + dur` segundos. */
export function monoSlice(buf, start = 0, dur = Infinity) {
  const sr = buf.sampleRate;
  const a = Math.max(0, Math.floor(start * sr));
  const b = Math.min(buf.length, a + Math.floor(Math.min(dur, buf.duration) * sr));
  const out = new Float32Array(Math.max(0, b - a));
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const ch = buf.getChannelData(c);
    for (let i = 0; i < out.length; i++) out[i] += ch[a + i] / buf.numberOfChannels;
  }
  // nivel parecido para cualquier archivo o grabación
  let peak = 0;
  for (let i = 0; i < out.length; i++) peak = Math.max(peak, Math.abs(out[i]));
  if (peak > 1e-4) { const g = 0.9 / peak; for (let i = 0; i < out.length; i++) out[i] *= g; }
  return { data: out, sr };
}

/**
 * Notas que suenan en el audio.
 * @returns [{ s, d, m, a }] s y d en segundos, m nota MIDI, a confianza
 */
export async function detectNotes(data, sr, { onProgress = () => {} } = {}) {
  onProgress(0.02, 'model');
  const bp = await loadModel();
  const x = await toModelRate(data, sr);
  const frames = [], onsets = [], contours = [];
  await model.evaluateModel(x, (f, o, c) => {
    for (const r of f) frames[frames.length] = r;
    for (const r of o) onsets[onsets.length] = r;
    for (const r of c) contours[contours.length] = r;
  }, (p) => onProgress(0.05 + 0.9 * p, 'listen'));
  const ev = bp.noteFramesToTime(bp.outputToNotesPoly(frames, onsets, 0.5, 0.3, 5));
  onProgress(1, 'done');
  return ev.map((n) => ({ s: n.startTimeSeconds, d: n.durationSeconds, m: n.pitchMidi, a: n.amplitude })).sort((p, q) => p.s - q.s);
}

export const modelBackend = () => bpMod?.tf.getBackend() || null;

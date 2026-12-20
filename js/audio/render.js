// Preparación de pistas y exportación de la mezcla (OfflineAudioContext + mismo grafo que en directo).
import { MixGraph } from './mix.js';
import { songStyle, barSec, activeTake } from '../song/song.js';
import { encodeWav } from '../dsp/wav.js';

export function toBuffer(ctx, { sr, data }) {
  const b = ctx.createBuffer(1, Math.max(1, data.length), sr);
  b.copyToChannel(data, 0);
  return b;
}

/** Pistas de la canción listas para sonar en `graph`. loadAudio(id) -> { sr, data } */
export async function prepareTracks(ctx, song, graph, loadAudio, { solo = null } = {}) {
  const tracks = [], noteTracks = [];
  let vocals = false;
  for (const t of song.tracks) {
    if (t.muted || (solo && solo !== t.id)) continue;
    const k = activeTake(t);
    if (!k) continue;
    const node = graph.trackChain({ ...t, matchGain: k.matchGain });
    if (k.notes) { noteTracks.push({ notes: k.notes, node }); continue; }
    const id = t.useEnhanced && k.enhancedId ? k.enhancedId : k.audioId;
    const a = await loadAudio(id);
    if (!a) continue;
    tracks.push({ buffer: toBuffer(ctx, a), startSec: k.startSec, node });
    if (t.kind === 'voz' || t.kind === 'violin' || t.kind === 'saxo' || t.kind === 'flauta') vocals = true;
  }
  graph.setVocalsPresent(vocals);
  return { tracks, noteTracks };
}

/** Duración total de la canción (s), con el compás final y la cola de reverberación. */
export function songDuration(song) {
  const bs = barSec(song);
  let end = song.bars * bs + (song.noBase ? 0.3 : bs * 1.6);
  for (const t of song.tracks) {
    const k = activeTake(t);
    if (!k || t.muted) continue;
    const e = k.notes ? Math.max(0, ...k.notes.map((n) => n.t + n.d + 1)) : k.startSec + k.durSec;
    end = Math.max(end, e);
  }
  return end + 1.2;
}

/** Renderiza la canción entera. Devuelve un AudioBuffer estéreo. */
export async function renderSong(song, bank, loadAudio, { sampleRate = 44100, onProgress } = {}) {
  const style = songStyle(song);
  const dur = songDuration(song);
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ctx = new OAC(2, Math.ceil(dur * sampleRate), sampleRate);
  const needed = new Set(['piano']);
  if (!song.noBase) for (const p of Object.values(style.parts)) for (const e of sampleInsts(p)) needed.add(e);
  await bank.load(ctx, [...needed, 'perc'], onProgress);
  const graph = new MixGraph(ctx, style);
  graph.output.connect(ctx.destination);
  const { tracks, noteTracks } = await prepareTracks(ctx, song, graph, loadAudio);
  const t0 = 0.05;
  const bs = barSec(song), beat = 60 / song.bpm;
  if (!song.noBase) {
    for (let b = 0; b < song.bars; b++) graph.scheduleBar(bank, song.arr, b, t0 + b * bs, beat);
    graph.scheduleBar(bank, song.arr, song.bars, t0 + song.bars * bs, beat, { ending: true });
  }
  for (const tr of tracks) {
    const s = ctx.createBufferSource();
    s.buffer = tr.buffer;
    s.connect(tr.node);
    if (tr.startSec >= 0) s.start(t0 + tr.startSec);
    else s.start(t0, -tr.startSec);
  }
  for (const nt of noteTracks) for (const n of nt.notes) bank.play(ctx, nt.node, 'piano', n.n, t0 + n.t, n.d, n.v);
  const out = await new Promise((resolve, reject) => {
    ctx.oncomplete = (e) => resolve(e.renderedBuffer);
    const p = ctx.startRendering();
    if (p && p.then) p.then(resolve, reject);
  });
  return out;
}

/** Todos los instrumentos de muestra que puede usar una parte. */
export function sampleInsts(part) {
  const set = new Set();
  for (let bar = 0; bar < 8; bar++) for (const energy of [0, 1]) {
    try { for (const e of part.gen({ chord: 'D', next: 'G', energy, rhythm: 0, bar, barInLoop: bar, meter: 4 })) set.add(e.i); } catch { /* parte sin acordes */ }
  }
  return set;
}

/** WAV estéreo de 16 bits; si algún pico pasara de -1 dBFS se baja el conjunto (no hay recorte). */
export function bufferToWav(buf) {
  const ch = [];
  let peak = 0;
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const d = buf.getChannelData(c);
    ch.push(d);
    for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i]));
  }
  const ceil = 0.89;
  const k = peak > ceil ? ceil / peak : 1;
  const scaled = k === 1 ? ch : ch.map((d) => d.map((v) => v * k));
  return { wav: encodeWav(scaled, buf.sampleRate, 16), peak, gain: k };
}

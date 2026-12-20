// Análisis: prueba de micrófono, afinación (YIN), sonoridad, problemas por compás y sincronía.
import { fft, hann } from './fft.js';

export const db = (x) => 20 * Math.log10(Math.max(x, 1e-9));

export function frameRms(x, sr, win = 0.02) {
  const n = Math.max(1, Math.round(win * sr));
  const out = new Float64Array(Math.floor(x.length / n));
  for (let f = 0; f < out.length; f++) {
    let s = 0;
    for (let k = f * n; k < (f + 1) * n; k++) s += x[k] * x[k];
    out[f] = Math.sqrt(s / n);
  }
  return out;
}

const pct = (arr, p) => {
  if (!arr.length) return 0;
  const s = Float64Array.from(arr).sort();
  return s[Math.min(s.length - 1, Math.max(0, Math.floor(p * (s.length - 1))))];
};

/** Sonoridad de las partes con sonido (RMS con puerta), en lineal. */
export function activeLoudness(x, sr) {
  const fr = frameRms(x, sr, 0.05);
  if (!fr.length) return 0;
  const top = pct(fr, 0.95);
  const gate = top * 0.1; // -20 dB respecto a lo más fuerte
  let s = 0, n = 0;
  for (const v of fr) if (v > gate && v > 1e-5) { s += v * v; n++; }
  return n ? Math.sqrt(s / n) : 0;
}

/** Cuenta muestras recortadas (rachas de 3 o más casi a fondo de escala). */
export function clipCount(x, thr = 0.985) {
  let run = 0, count = 0;
  for (let i = 0; i < x.length; i++) {
    if (Math.abs(x[i]) >= thr) { run++; if (run === 3) count++; } else run = 0;
  }
  return count;
}

/**
 * Prueba de micrófono. `silence`: grabación callada; `play`: tocando/cantando.
 * Devuelve { status: 'ok'|'baja'|'saturada'|'ruido', ... } con medidas en dBFS.
 */
export function micCheck(silence, play, sr) {
  const nf = silence && silence.length ? pct(frameRms(silence, sr), 0.5) : pct(frameRms(play, sr), 0.1);
  const fr = frameRms(play, sr);
  const sig = pct(fr, 0.95);
  let peak = 0;
  for (const v of play) peak = Math.max(peak, Math.abs(v));
  const clips = clipCount(play);
  const r = { noiseDb: db(nf), signalDb: db(sig), peakDb: db(peak), snrDb: db(sig) - db(nf), clips };
  if (clips >= 2 || peak >= 0.995) r.status = 'saturada';
  else if (sig < 0.008) r.status = 'baja';
  else if (nf > 0.012 || r.snrDb < 18) r.status = 'ruido';
  else r.status = 'ok';
  return r;
}

/** YIN: frecuencia fundamental de un bloque. Devuelve { freq, clarity } o null. */
export function yin(buf, sr, { fmin = 70, fmax = 1500, threshold = 0.12 } = {}) {
  const tauMax = Math.min(Math.floor(sr / fmin), Math.floor(buf.length / 2));
  const tauMin = Math.floor(sr / fmax);
  const W = buf.length - tauMax;
  if (W < 64) return null;
  let energy = 0;
  for (let i = 0; i < W; i++) energy += buf[i] * buf[i];
  if (energy / W < 1e-6) return null;
  const d = new Float64Array(tauMax + 1);
  for (let tau = 1; tau <= tauMax; tau++) {
    let s = 0;
    for (let i = 0; i < W; i++) { const df = buf[i] - buf[i + tau]; s += df * df; }
    d[tau] = s;
  }
  const c = new Float64Array(tauMax + 1);
  c[0] = 1;
  let run = 0;
  for (let tau = 1; tau <= tauMax; tau++) { run += d[tau]; c[tau] = (d[tau] * tau) / (run || 1); }
  let tau = -1;
  for (let t = tauMin; t <= tauMax; t++) {
    if (c[t] < threshold) { while (t + 1 <= tauMax && c[t + 1] < c[t]) t++; tau = t; break; }
  }
  if (tau < 0) return null;
  let better = tau;
  if (tau > 1 && tau < tauMax) {
    const a = c[tau - 1], b = c[tau], e = c[tau + 1];
    const den = a - 2 * b + e;
    if (den) better = tau + (0.5 * (a - e)) / den;
  }
  return { freq: sr / better, clarity: 1 - c[tau] };
}

/** Cuerdas del violín: Sol3, Re4, La4, Mi5. */
export const VIOLIN_STRINGS = [
  { id: 'G', name: 'Sol', midi: 55, freq: 196.0 },
  { id: 'D', name: 'Re', midi: 62, freq: 293.66 },
  { id: 'A', name: 'La', midi: 69, freq: 440.0 },
  { id: 'E', name: 'Mi', midi: 76, freq: 659.26 },
];

/** Detector de nota estable para el afinador (pide ~0,5 s sin cambios grandes). */
export class StableTuner {
  constructor() { this.hist = []; }
  push(cents, t) {
    this.hist.push({ cents, t });
    while (this.hist.length && t - this.hist[0].t > 0.6) this.hist.shift();
    if (this.hist.length < 6 || t - this.hist[0].t < 0.45) return null;
    const vals = this.hist.map((h) => h.cents).sort((a, b) => a - b);
    const med = vals[Math.floor(vals.length / 2)];
    const spread = vals[vals.length - 1] - vals[0];
    return spread < 25 ? med : null;
  }
  reset() { this.hist = []; }
}

/** Mensaje sencillo para el afinador a partir de los cents medidos (estables). */
export function tunerHint(cents) {
  if (Math.abs(cents) <= 6) return { ok: true, text: '¡Esta cuerda ya está afinada!' };
  if (cents < -40) return { text: 'Suena bajita: sube la clavija con cuidado' };
  if (cents < 0) return { text: 'Un poquito más aguda: gira el tensor fino a la derecha' };
  if (cents > 40) return { text: 'Suena alta: afloja la clavija con cuidado' };
  return { text: 'Un poquito más grave: gira el tensor fino a la izquierda' };
}

/**
 * Problemas por compás en una toma: recortes o ruido fuerte encima de la interpretación.
 * @returns [{ bar, type: 'saturada'|'ruido' }]
 */
export function findIssues(x, sr, { startSec, barSec, kind = 'violin' }) {
  const N = 1024, hop = 512;
  const w = hann(N);
  const re = new Float64Array(N), im = new Float64Array(N);
  const frames = [];
  for (let s = 0; s + N <= x.length; s += hop) {
    let e = 0;
    for (let i = 0; i < N; i++) { re[i] = x[s + i] * w[i]; im[i] = 0; e += x[s + i] * x[s + i]; }
    fft(re, im);
    let lg = 0, ar = 0, n = 0;
    const k0 = Math.floor((300 * N) / sr), k1 = Math.floor((8000 * N) / sr);
    for (let k = k0; k < k1; k++) { const p = re[k] * re[k] + im[k] * im[k] + 1e-12; lg += Math.log(p); ar += p; n++; }
    const flat = Math.exp(lg / n) / (ar / n);
    frames.push({ t: s / sr, rms: Math.sqrt(e / N), flat });
  }
  const act = frames.map((f) => f.rms).filter((v) => v > 1e-4);
  const med = pct(act, 0.5);
  const minRun = kind === 'voz' ? 0.14 : 0.07;
  const issues = new Map();
  const mark = (t, type) => {
    const bar = Math.floor((startSec + t) / barSec + 1e-6);
    if (!issues.has(bar) || type === 'saturada') issues.set(bar, type);
  };
  let runStart = -1;
  frames.forEach((f, i) => {
    const noisy = f.flat > 0.25 && f.rms > med * 0.6 && f.rms > 0.01;
    if (noisy && runStart < 0) runStart = i;
    if ((!noisy || i === frames.length - 1) && runStart >= 0) {
      if (frames[i].t - frames[runStart].t >= minRun) mark(frames[runStart].t, 'ruido');
      runStart = -1;
    }
  });
  let run = 0;
  for (let i = 0; i < x.length; i++) {
    if (Math.abs(x[i]) >= 0.985) { run++; if (run === 3) mark(i / sr, 'saturada'); } else run = 0;
  }
  return [...issues.entries()].map(([bar, type]) => ({ bar, type })).sort((a, b) => a.bar - b.bar);
}

/**
 * Sincronía: detecta los clics grabados y devuelve la latencia de ida y vuelta (s) o null.
 * clickTimes y startTime en el reloj del AudioContext.
 */
export function measureLoopback(x, sr, startTime, clickTimes) {
  const env = frameRms(x, sr, 0.001);
  const noise = pct(env, 0.3);
  const peak = pct(env, 1);
  if (peak < noise * 8 || peak < 0.01) return null;
  const thr = noise + (peak - noise) * 0.3;
  const offs = [];
  for (const ct of clickTimes) {
    const from = Math.floor((ct - startTime) * 1000);
    for (let i = Math.max(0, from); i < Math.min(env.length, from + 600); i++) {
      if (env[i] > thr) { offs.push(i / 1000 - (ct - startTime)); break; }
    }
  }
  if (offs.length < Math.ceil(clickTimes.length * 0.75)) return null;
  offs.sort((a, b) => a - b);
  const med = offs[Math.floor(offs.length / 2)];
  const spread = offs[offs.length - 1] - offs[0];
  if (spread > 0.03 || med < 0 || med > 0.5) return null;
  return med;
}

/** Notas de una melodía monofónica: [{ t, d, midi }] (para "Acompaña mi melodía"). */
export function melodyNotes(x, sr, { hopSec = 0.01, minDur = 0.09, fmin = 120, fmax = 1400 } = {}) {
  const hop = Math.round(hopSec * sr);
  const win = Math.round(0.046 * sr);
  const track = [];
  const fr = frameRms(x, sr, hopSec);
  const gate = Math.max(0.006, pct(fr, 0.95) * 0.08);
  for (let s = 0, f = 0; s + win < x.length; s += hop, f++) {
    if ((fr[f] || 0) < gate) { track.push(null); continue; }
    const r = yin(x.subarray(s, s + win), sr, { fmin, fmax, threshold: 0.15 });
    track.push(r && r.clarity > 0.8 ? 69 + 12 * Math.log2(r.freq / 440) : null);
  }
  const notes = [];
  let cur = null;
  const close = (i) => {
    if (cur && (i - cur.start) * hopSec >= minDur) {
      const vals = cur.vals.slice().sort((a, b) => a - b);
      notes.push({ t: cur.start * hopSec, d: (i - cur.start) * hopSec, midi: Math.round(vals[Math.floor(vals.length / 2)]) });
    }
    cur = null;
  };
  track.forEach((m, i) => {
    if (m === null) { close(i); return; }
    if (cur) {
      const ref = cur.vals.slice(-5).reduce((a, b) => a + b, 0) / Math.min(5, cur.vals.length);
      if (Math.abs(m - ref) > 0.7) { close(i); }
    }
    if (!cur) cur = { start: i, vals: [] };
    cur.vals.push(m);
  });
  close(track.length);
  return notes;
}

// "Mejorar sonido": tratamiento por tipo de pista. Funciones puras (sirven en un Worker y en Node).
//  - Voz: filtro de graves, quita zumbido, reducción de ruido constante, nivelador y presencia.
//  - Violín: filtro de graves, quita zumbido y vibraciones, reducción de ruido suave que respeta
//    el ataque del arco, las notas bajitas y los finales. Sin compresión.
//  - Piano: reducción de ruido muy suave con liberación lenta (pedal y resonancia). Sin compresión.
// Nunca se cambia la afinación ni el tempo.
import { fft, hann } from './fft.js';
import { activeLoudness } from './analysis.js';

export const PRESETS = {
  voz: { hp: 80, hpOrder: 2, nfft: 1024, over: 1.4, floorDb: -15, releaseMs: 80, level: true, presence: true },
  violin: { hp: 110, hpOrder: 2, nfft: 2048, over: 1.25, floorDb: -12, releaseMs: 150, level: false, presence: false },
  // saxo alto: la nota más grave real es Re♭3 (139 Hz)
  saxo: { hp: 100, hpOrder: 2, nfft: 2048, over: 1.25, floorDb: -12, releaseMs: 150, level: false, presence: false },
  piano: { hp: 30, hpOrder: 2, nfft: 4096, over: 1.15, floorDb: -11, releaseMs: 350, level: false, presence: false },
};

// ---------------------------------------------------------------- biquads (RBJ)
function biquad(type, f0, sr, q = Math.SQRT1_2, gainDb = 0) {
  const A = Math.pow(10, gainDb / 40);
  const w = (2 * Math.PI * f0) / sr, cw = Math.cos(w), sw = Math.sin(w), al = sw / (2 * q);
  let b0, b1, b2, a0, a1, a2;
  if (type === 'hp') { b0 = (1 + cw) / 2; b1 = -(1 + cw); b2 = b0; a0 = 1 + al; a1 = -2 * cw; a2 = 1 - al; }
  else if (type === 'notch') { b0 = 1; b1 = -2 * cw; b2 = 1; a0 = 1 + al; a1 = -2 * cw; a2 = 1 - al; }
  else if (type === 'peak') { b0 = 1 + al * A; b1 = -2 * cw; b2 = 1 - al * A; a0 = 1 + al / A; a1 = -2 * cw; a2 = 1 - al / A; }
  return [b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0];
}

function applyBiquad(x, c) {
  const [b0, b1, b2, a1, a2] = c;
  const y = new Float32Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
  }
  return y;
}

/** Filtro de fase cero (ida y vuelta) para no mover los ataques. */
function zeroPhase(x, c) {
  const y = applyBiquad(x, c);
  y.reverse();
  const z = applyBiquad(y, c);
  return z.reverse();
}

// ---------------------------------------------------------------- zumbido de red
export function detectHum(x, sr) {
  const N = 16384;
  if (x.length < N) return null;
  const w = hann(N);
  const acc = new Float64Array(N / 2);
  const re = new Float64Array(N), im = new Float64Array(N);
  let frames = 0;
  for (let s = 0; s + N <= x.length && frames < 24; s += N / 2, frames++) {
    for (let i = 0; i < N; i++) { re[i] = x[s + i] * w[i]; im[i] = 0; }
    fft(re, im);
    for (let k = 0; k < N / 2; k++) acc[k] += re[k] * re[k] + im[k] * im[k];
  }
  const bin = (f) => Math.round((f * N) / sr);
  const score = (base) => {
    let s = 0, n = 0;
    for (let h = 1; h <= 4; h++) {
      const k = bin(base * h);
      let nb = 0;
      for (let d = 4; d <= 12; d++) nb += acc[k - d] + acc[k + d];
      nb /= 18;
      const pk = Math.max(acc[k - 1], acc[k], acc[k + 1]);
      s += 10 * Math.log10((pk + 1e-20) / (nb + 1e-20)); n++;
    }
    return s / n;
  };
  const s50 = score(50), s60 = score(60);
  const best = s50 > s60 ? { f: 50, s: s50 } : { f: 60, s: s60 };
  return best.s > 12 ? best.f : null;
}

// ---------------------------------------------------------------- reducción de ruido espectral
export function denoise(x, sr, p) {
  const n = 1 << Math.max(8, Math.round(Math.log2((p.nfft * sr) / 48000)));
  const hop = n / 4;
  const win = hann(n, true);
  const pad = n;
  const len = x.length + 2 * pad;
  const src = new Float64Array(len);
  src.set(x, pad);
  const out = new Float64Array(len);
  const nb = n / 2 + 1;
  const nFrames = Math.floor((len - n) / hop) + 1;
  // 1) espectro de potencia por trama
  const powF = new Array(nFrames);
  const energy = new Float64Array(nFrames);
  const re = new Float64Array(n), im = new Float64Array(n);
  for (let f = 0; f < nFrames; f++) {
    const s = f * hop;
    for (let i = 0; i < n; i++) { re[i] = src[s + i] * win[i]; im[i] = 0; }
    fft(re, im);
    const pw = new Float32Array(nb);
    let e = 0;
    for (let k = 0; k < nb; k++) { pw[k] = re[k] * re[k] + im[k] * im[k]; e += pw[k]; }
    powF[f] = pw;
    energy[f] = e;
  }
  // 2) perfil de ruido por banda: percentil bajo de la potencia suavizada en el tiempo
  //    (estadística de mínimos: funciona aunque la música no tenga silencios).
  const active = [...energy.keys()].filter((f) => energy[f] > 1e-12);
  const noise = new Float64Array(nb);
  const col = new Float64Array(active.length);
  for (let k = 0; k < nb; k++) {
    for (let j = 0; j < active.length; j++) {
      const f = active[j];
      const a = powF[Math.max(0, f - 1)][k], b = powF[f][k], c = powF[Math.min(nFrames - 1, f + 1)][k];
      col[j] = (a + b + c) / 3;
    }
    col.sort();
    noise[k] = col[Math.floor(col.length * 0.08)] * 1.8 || 0; // corrección del sesgo del mínimo
  }
  // ¿Hay de verdad ruido que quitar? Contraste entre la música y el suelo de ruido.
  let sumN = 0;
  for (let k = 0; k < nb; k++) sumN += noise[k];
  const sorted = active.map((f) => energy[f]).sort((a, b) => a - b);
  const loud = sorted.length ? sorted[Math.floor(sorted.length * 0.9)] : 0;
  const contrastDb = 10 * Math.log10((loud + 1e-20) / (sumN + 1e-20));
  const strength = contrastDb > 22 ? 1 : contrastDb > 8 ? (contrastDb - 8) / 14 : 0;
  const gmin = Math.pow(10, p.floorDb / 20);
  const floor = 1 - (1 - gmin) * strength;
  const rel = Math.exp(-hop / sr / (p.releaseMs / 1000));
  const prevG = new Float64Array(nb).fill(1);
  const prevS = new Float64Array(nb);
  // 3) ganancia de Wiener con SNR a priori dirigida por decisión (menos "ruido musical")
  for (let f = 0; f < nFrames; f++) {
    const s = f * hop;
    for (let i = 0; i < n; i++) { re[i] = src[s + i] * win[i]; im[i] = 0; }
    fft(re, im);
    const pw = powF[f];
    const g = new Float64Array(nb);
    for (let k = 0; k < nb; k++) {
      const nk = noise[k] * p.over + 1e-20;
      const post = pw[k] / nk;
      const prio = 0.92 * (prevS[k] / nk) + 0.08 * Math.max(post - 1, 0);
      let gk = prio / (1 + prio);
      gk = Math.max(gk, floor);
      // liberación lenta: los finales y la resonancia no se cortan de golpe; ataque instantáneo
      gk = Math.max(gk, prevG[k] * rel);
      g[k] = Math.min(1, gk);
      prevS[k] = g[k] * g[k] * pw[k];
    }
    // suavizado en frecuencia
    // mediana de 3 bandas: quita picos aislados ("ruido musical") sin rebajar los armónicos
    const raw = Float64Array.from(g);
    for (let k = 1; k < nb - 1; k++) {
      const a = raw[k - 1], b = raw[k], c = raw[k + 1];
      g[k] = Math.max(Math.min(a, b), Math.min(Math.max(a, b), c));
    }
    for (let k = 0; k < nb; k++) prevG[k] = g[k];
    for (let k = 0; k < nb; k++) {
      re[k] *= g[k]; im[k] *= g[k];
      if (k > 0 && k < n / 2) { re[n - k] = re[k]; im[n - k] = -im[k]; }
    }
    fft(re, im, true);
    for (let i = 0; i < n; i++) out[s + i] += re[i] * win[i];
  }
  // ventana raíz de Hann al 75 %: la suma de solapes es 2
  const y = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) y[i] = out[i + pad] / 2;
  return { y, strength, contrastDb, noiseProfile: noise };
}

// ---------------------------------------------------------------- nivelador de voz
function leveler(x, sr, { targetDb = -20, ratio = 3, maxBoostDb = 6 } = {}) {
  const at = Math.exp(-1 / (0.012 * sr));
  const rt = Math.exp(-1 / (0.25 * sr));
  const y = new Float32Array(x.length);
  let env = 0;
  // ganancia suavizada para no bombear
  let g = 1;
  const gs = Math.exp(-1 / (0.03 * sr));
  const gate = Math.pow(10, -50 / 20);
  for (let i = 0; i < x.length; i++) {
    const v = x[i] * x[i];
    env = v > env ? at * env + (1 - at) * v : rt * env + (1 - rt) * v;
    const lvl = 10 * Math.log10(env + 1e-12);
    let gainDb = 0;
    if (Math.sqrt(env) > gate) {
      const over = lvl - targetDb;
      gainDb = over > 0 ? -over * (1 - 1 / ratio) : Math.min(maxBoostDb, -over * 0.5);
    }
    const tg = Math.pow(10, gainDb / 20);
    g = gs * g + (1 - gs) * tg;
    y[i] = x[i] * g;
  }
  return y;
}

/** Limita picos a `ceil` sin distorsión audible (ataque anticipado de 3 ms). */
export function softLimit(x, sr, ceil = 0.89) {
  const look = Math.round(0.003 * sr);
  const rel = Math.exp(-1 / (0.08 * sr));
  const y = new Float32Array(x.length);
  let g = 1;
  const need = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) need[i] = Math.abs(x[i]) > ceil ? ceil / Math.abs(x[i]) : 1;
  // mínimo en ventana adelantada
  const minAhead = new Float32Array(x.length);
  for (let i = x.length - 1; i >= 0; i--) {
    let m = need[i];
    if (i + 1 < x.length && i + look < x.length) m = Math.min(m, minAhead[i + 1]);
    minAhead[i] = m;
  }
  for (let i = 0; i < x.length; i++) {
    const tgt = minAhead[i];
    g = tgt < g ? tgt : rel * g + (1 - rel) * tgt;
    y[i] = Math.max(-ceil, Math.min(ceil, x[i] * g));
  }
  return y;
}

/**
 * Tratamiento completo.
 * @param {Float32Array} x  toma original (no se modifica)
 * @param {number} sr
 * @param {'voz'|'saxo'|'violin'|'piano'} kind
 * @returns {{ y: Float32Array, report: object }}
 */
export function enhance(x, sr, kind, { cleanOnly = false } = {}) {
  const p = { ...(PRESETS[kind] || PRESETS.violin), ...(cleanOnly ? { level: false, presence: false } : {}) };
  const steps = [];
  // quitar continua
  let mean = 0;
  for (const v of x) mean += v;
  mean /= x.length || 1;
  let y = Float32Array.from(x, (v) => v - mean);
  // ida y vuelta de un biquad de 2.º orden = 4.º orden efectivo, sin desfase
  y = zeroPhase(y, biquad('hp', p.hp, sr, Math.SQRT1_2));
  steps.push(`filtro de graves ${p.hp} Hz`);
  const hum = detectHum(y, sr);
  if (hum) {
    for (let h = 1; h <= 6; h++) if (hum * h < sr / 2) y = zeroPhase(y, biquad('notch', hum * h, sr, 25));
    steps.push(`zumbido de ${hum} Hz eliminado`);
  }
  const d = denoise(y, sr, p);
  y = d.y;
  steps.push(`reducción de ruido ${(d.strength * 100).toFixed(0)} % (contraste ${d.contrastDb.toFixed(0)} dB)`);
  if (p.presence) {
    y = applyBiquad(y, biquad('peak', 300, sr, 1, -2));
    y = applyBiquad(y, biquad('peak', 3500, sr, 0.9, 3));
    steps.push('claridad de palabras');
  }
  if (p.level) {
    y = leveler(y, sr);
    steps.push('volumen más uniforme');
  }
  // igualar sonoridad con el original para poder comparar de forma justa
  const lo = activeLoudness(x, sr), le = activeLoudness(y, sr);
  if (le > 0 && lo > 0) {
    const k = lo / le;
    for (let i = 0; i < y.length; i++) y[i] *= k;
  }
  y = softLimit(y, sr, 0.97);
  return { y, report: { kind, steps, hum, strength: d.strength, contrastDb: d.contrastDb } };
}

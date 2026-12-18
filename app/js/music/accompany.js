// "Acompaña mi melodía": de una frase a una nota cada vez (violín o voz) a acordes por compás.
import { NOTE_NAMES } from './theory.js';

const MAJOR = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const MINOR = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
const SHARP = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

function corr(a, b) {
  const ma = a.reduce((s, v) => s + v, 0) / 12, mb = b.reduce((s, v) => s + v, 0) / 12;
  let n = 0, da = 0, db = 0;
  for (let i = 0; i < 12; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; }
  return n / Math.sqrt(da * db || 1);
}

/** Tonalidad por perfiles de Krumhansl-Schmuckler, ponderando por duración. */
export function detectKey(notes) {
  const h = new Array(12).fill(0);
  for (const n of notes) h[((n.midi % 12) + 12) % 12] += n.d;
  // las melodías suelen terminar en la tónica: la última nota cuenta más
  if (notes.length) { const last = notes.reduce((a, b) => (b.t > a.t ? b : a)); h[((last.midi % 12) + 12) % 12] += Math.max(last.d, 0.5) * 2; }
  let best = null;
  for (let t = 0; t < 12; t++) for (const minor of [false, true]) {
    const prof = (minor ? MINOR : MAJOR).map((_, i, p) => p[(i - t + 12) % 12]);
    const r = corr(h, prof);
    if (!best || r > best.r) best = { tonic: t, minor, r };
  }
  return best;
}

function diatonic(key) {
  const t = key.tonic;
  const S = (i) => SHARP[(t + i) % 12];
  if (!key.minor) return [
    { sym: S(0), deg: 'I' }, { sym: S(2) + 'm', deg: 'ii' }, { sym: S(4) + 'm', deg: 'iii' },
    { sym: S(5), deg: 'IV' }, { sym: S(7), deg: 'V' }, { sym: S(9) + 'm', deg: 'vi' },
  ];
  return [
    { sym: S(0) + 'm', deg: 'i' }, { sym: S(3), deg: 'III' }, { sym: S(5) + 'm', deg: 'iv' },
    { sym: S(7), deg: 'V' }, { sym: S(8), deg: 'VI' }, { sym: S(10), deg: 'VII' },
  ];
}

const pcsOf = (sym) => {
  const m = /^([A-G])(#|b)?(m?)$/.exec(sym);
  const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  const r = (base + 12) % 12;
  return [r, (r + (m[3] ? 3 : 4)) % 12, (r + 7) % 12];
};

const GOOD = { I: { IV: 0.3, V: 0.3, vi: 0.25, ii: 0.1 }, ii: { V: 0.4 }, iii: { vi: 0.3, IV: 0.2 }, IV: { V: 0.35, I: 0.25, ii: 0.1 }, V: { I: 0.5, vi: 0.25 }, vi: { IV: 0.3, ii: 0.3, V: 0.1 },
  i: { iv: 0.3, V: 0.3, VI: 0.25, III: 0.15 }, III: { VI: 0.3, iv: 0.2 }, iv: { V: 0.35, i: 0.25, VII: 0.15 }, VII: { III: 0.35, i: 0.2 }, VI: { iv: 0.2, VII: 0.3, V: 0.2 } };

/**
 * @param notes [{ t, d, midi }] en segundos desde el inicio de la canción
 * @returns { key, keyName, chords: string[], bars, confidence }
 */
export function harmonize(notes, { bpm, meter = 4, bars: minBars = 4 }) {
  const beat = 60 / bpm, bar = beat * meter;
  const key = detectKey(notes);
  const cands = diatonic(key);
  const lastT = Math.max(...notes.map((n) => n.t + n.d));
  let bars = Math.max(minBars, Math.ceil(lastT / bar - 0.15));
  bars = Math.ceil(bars / 2) * 2;
  // puntuación por compás y acorde
  const score = [];
  let covered = 0, total = 0;
  for (let b = 0; b < bars; b++) {
    const t0 = b * bar, t1 = t0 + bar;
    const row = cands.map((c) => {
      const pcs = pcsOf(c.sym);
      let s = 0;
      for (const n of notes) {
        const a = Math.max(t0, n.t), e = Math.min(t1, n.t + n.d);
        if (e <= a) continue;
        const pc = ((n.midi % 12) + 12) % 12;
        const onBeat = n.t >= t0 - 0.06 && (n.t - t0) % beat < 0.12 * beat;
        const strong = Math.abs(n.t - t0) < 0.15 * beat ? 1.5 : onBeat ? 1.2 : 1;
        const w = (e - a) / beat * strong;
        s += pcs.includes(pc) ? w : -0.7 * w;
      }
      // los acordes principales (I, IV, V) son la elección natural de oído
      return s + (['I', 'IV', 'V', 'i', 'iv'].includes(c.deg) ? 0.35 : 0);
    });
    score.push(row);
  }
  // Viterbi con preferencias de enlace
  const N = cands.length;
  const dp = score.map(() => new Array(N).fill(-Infinity));
  const bk = score.map(() => new Array(N).fill(0));
  for (let j = 0; j < N; j++) dp[0][j] = score[0][j] + (j === 0 ? 1 : 0);
  for (let b = 1; b < bars; b++) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const trans = i === j ? -0.15 : (GOOD[cands[i].deg]?.[cands[j].deg] || -0.1);
    const end = b === bars - 1 ? (j === 0 ? 0.8 : cands[j].deg === 'V' ? 0.2 : -0.3) : 0;
    const v = dp[b - 1][i] + score[b][j] + trans + end;
    if (v > dp[b][j]) { dp[b][j] = v; bk[b][j] = i; }
  }
  let j = dp[bars - 1].indexOf(Math.max(...dp[bars - 1]));
  const path = [];
  for (let b = bars - 1; b >= 0; b--) { path.unshift(j); j = bk[b][j]; }
  const chords = path.map((k) => cands[k].sym);
  // confianza: proporción de duración de nota que cae dentro del acorde elegido
  for (const n of notes) {
    const b = Math.min(bars - 1, Math.floor((n.t + 0.01) / bar));
    total += n.d;
    if (pcsOf(chords[b]).includes(((n.midi % 12) + 12) % 12)) covered += n.d;
  }
  return { key, keyName: NOTE_NAMES[key.tonic] + (key.minor ? ' menor' : ' mayor'), chords, bars, confidence: total ? covered / total : 0, keyStrength: key.r };
}

/** Dos arreglos que encajan, según el tempo y el modo. */
export function proposals(h, { bpm, meter }) {
  if (meter === 3) return [{ from: 'vals', name: 'Vals para tu melodía', energy: 0 }, { from: 'tranquilo', name: 'Tranquila', energy: 0 }];
  if (bpm >= 100) return [{ from: 'pop', name: 'Alegre', energy: 0 }, { from: 'acustica', name: 'Acústica', energy: 1 }];
  return [{ from: 'tranquilo', name: 'Tranquila', energy: 0 }, { from: 'pelicula', name: 'De película', energy: 1 }];
}

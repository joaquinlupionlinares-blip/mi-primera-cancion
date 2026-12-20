// De notas detectadas en un audio (Basic Pitch) a una melodía que se pueda leer y tocar:
// limpieza de armónicos, línea melódica, tempo y compás, cuadrícula de corcheas y tonalidad fácil.
import { detectKey } from './accompany.js';

const HARMONICS = [12, 19, 24, 28, 31, 34, 36];
const overlap = (a, b) => Math.max(0, Math.min(a.s + a.d, b.s + b.d) - Math.max(a.s, b.s));

/**
 * Quita las notas que son armónicos de otra más grave que suena a la vez (el modelo las «oye»
 * aunque nadie las toque) y las demasiado débiles o cortas.
 * @param raw [{ s, d, m, a }] s y d en segundos, m nota MIDI, a confianza 0..1
 */
export function cleanNotes(raw, { minAmp = 0.2, minDur = 0.05, octRatio = 0.75, harmRatio = 0.95 } = {}) {
  const ns = raw.filter((n) => n.a >= minAmp && n.d >= minDur).sort((x, y) => x.s - y.s);
  // Un armónico nace y muere con su nota grave y suena más flojo. Una melodía que dobla al bajo
  // una o dos octavas por encima no cumple las tres cosas a la vez, así que se conserva.
  const ghost = (n, q) => q !== n && q.m < n.m && HARMONICS.includes(n.m - q.m)
    && Math.abs(n.s - q.s) < 0.04 && overlap(n, q) >= 0.8 * n.d
    && n.a < (n.m - q.m === 12 ? octRatio : harmRatio) * q.a;
  return ns.filter((n) => !ns.some((q) => ghost(n, q)));
}

/**
 * Línea melódica: en cada instante elige una de las notas que suenan (o ninguna) con un
 * Viterbi que premia la confianza, un poco lo agudo (la melodía suele ir arriba) y la continuidad.
 * @param mode 'mix' canción con voz e instrumentos · 'solo' una voz o un instrumento
 */
export function extractMelody(notes, { mode = 'mix', lo = 48, hi = 92, fps = 50, beta, silence, jump = 0.3, change = 0.08 } = {}) {
  const cand = notes.filter((n) => n.m >= lo && n.m <= hi);
  if (!cand.length) return [];
  const end = Math.max(...cand.map((n) => n.s + n.d));
  const F = Math.ceil(end * fps) + 1;
  const active = Array.from({ length: F }, () => []);
  cand.forEach((n, id) => {
    for (let f = Math.floor(n.s * fps); f < Math.min(F, Math.ceil((n.s + n.d) * fps)); f++) active[f][active[f].length] = id;
  });
  beta ??= mode === 'mix' ? 0.1 : 0.02; // preferencia por lo agudo
  const silenceEm = silence ?? (mode === 'mix' ? 0.38 : 0.25);
  const em = (id) => cand[id].a + beta * Math.max(-1.5, Math.min(1.5, (cand[id].m - 66) / 12));
  const trans = (a, b) => {
    if (a === b) return 0;
    if (a < 0 || b < 0) return -0.06;
    return -change - jump * Math.min(12, Math.abs(cand[a].m - cand[b].m)) / 12;
  };
  // Viterbi con estados variables por fotograma (-1 = silencio)
  let prevStates = [-1], prevScore = [0];
  const back = new Array(F);
  for (let f = 0; f < F; f++) {
    const states = [-1, ...active[f]];
    const score = new Array(states.length), bp = new Array(states.length);
    states.forEach((s, i) => {
      const e = s < 0 ? silenceEm : em(s);
      let best = -Infinity, arg = 0;
      prevStates.forEach((p, j) => {
        const v = prevScore[j] + trans(p, s);
        if (v > best) { best = v; arg = j; }
      });
      score[i] = best + e;
      bp[i] = arg;
    });
    back[f] = { states, bp };
    prevStates = states; prevScore = score;
  }
  let i = prevScore.indexOf(Math.max(...prevScore));
  const path = new Array(F);
  for (let f = F - 1; f >= 0; f--) { path[f] = back[f].states[i]; i = back[f].bp[i]; }
  // tramos seguidos de la misma nota
  const segs = [];
  for (let f = 0; f < F; f++) {
    const id = path[f];
    if (id < 0) continue;
    const last = segs[segs.length - 1];
    if (last && last.id === id && last.f1 === f) last.f1 = f + 1;
    else segs[segs.length] = { id, f0: f, f1: f + 1 };
  }
  const out = [];
  for (const sg of segs) {
    const n = cand[sg.id];
    // el tramo empieza donde empieza la nota si la eligió desde el principio
    const s = Math.max(n.s, sg.f0 / fps), e = Math.min(n.s + n.d, sg.f1 / fps);
    if (e - s < 0.07) continue;
    const prev = out[out.length - 1];
    // la misma nota retomada sin ataque nuevo se une
    if (prev && prev.id === sg.id) { prev.d = e - prev.s; continue; }
    out[out.length] = { s, d: e - s, m: n.m, a: n.a, id: sg.id };
  }
  return out.map(({ id, ...n }) => n);
}

// ---------------------------------------------------------------- tempo y compás
function onsetEnvelope(notes, dur, rate = 100, sigma = 0.025) {
  const N = Math.ceil(dur * rate) + 8;
  const e = new Float32Array(N);
  const w = Math.ceil(sigma * rate * 3);
  for (const n of notes) {
    const c = n.s * rate;
    for (let k = Math.max(0, Math.floor(c) - w); k <= Math.min(N - 1, Math.ceil(c) + w); k++) {
      e[k] += (n.a || 0.5) * Math.exp(-0.5 * ((k - c) / (sigma * rate)) ** 2);
    }
  }
  return e;
}
const at = (e, x) => { const i = Math.floor(x); if (i < 0 || i + 1 >= e.length) return 0; const f = x - i; return e[i] * (1 - f) + e[i + 1] * f; };

/**
 * Tempo constante y posición de los pulsos. Devuelve { bpm, phase } con phase = segundo del primer pulso.
 * Prefiere tempos cercanos a 100 pulsos por minuto y, para una niña, no más de 140.
 */
export function estimateBeat(notes, { minBpm = 55, maxBpm = 140, rate = 100 } = {}) {
  if (notes.length < 3) return { bpm: 90, phase: notes[0]?.s || 0, confidence: 0 };
  const dur = Math.max(...notes.map((n) => n.s + n.d));
  const e = onsetEnvelope(notes, dur, rate);
  const prior = (bpm) => Math.exp(-0.5 * (Math.log2(bpm / 100) / 0.55) ** 2);
  const fit = (bpm) => {
    const P = (60 / bpm) * rate;
    let best = -1, bestPh = 0;
    for (let ph = 0; ph < P; ph += 1) {
      let s = 0, c = 0;
      for (let x = ph; x < e.length; x += P) { s += at(e, x) + 0.5 * at(e, x + P / 2); c++; }
      s /= Math.max(1, c);
      if (s > best) { best = s; bestPh = ph; }
    }
    return { score: best, phase: bestPh / rate };
  };
  let top = null;
  for (let bpm = minBpm; bpm <= maxBpm; bpm += 1) {
    const r = fit(bpm);
    const v = r.score * prior(bpm);
    if (!top || v > top.v) top = { bpm, v, ...r };
  }
  // afinado fino
  let fine = top;
  for (let bpm = top.bpm - 1; bpm <= top.bpm + 1; bpm += 0.05) {
    const r = fit(bpm);
    const v = r.score * prior(bpm);
    if (v > fine.v) fine = { bpm, v, ...r };
  }
  const mean = e.reduce((a, b) => a + b, 0) / e.length;
  return { bpm: Math.round(fine.bpm * 10) / 10, phase: fine.phase, confidence: mean ? fine.score / (1.5 * mean) : 0 };
}

/** Qué pulso abre el compás: donde caen los bajos y las notas largas de la melodía. */
export function barPhase(all, melody, { bpm, phase, meter = 4 }) {
  const P = 60 / bpm;
  const beatOf = (s) => Math.round((s - phase) / P);
  const w = new Array(meter).fill(0);
  // Sin bajo (una voz o un instrumento solo) no hay pista fiable: el compás empieza en la primera nota.
  const bass = all.filter((n) => n.m < 55).length;
  if (bass < 4 && melody.length) return ((beatOf(melody[0].s) % meter) + meter) % meter;
  for (const n of all) {
    const b = beatOf(n.s);
    if (Math.abs((n.s - phase) / P - b) > 0.2) continue;
    w[((b % meter) + meter) % meter] += (n.m < 55 ? 1 : 0.15) * (n.a || 0.5);
  }
  for (const n of melody) {
    const b = beatOf(n.s);
    if (Math.abs((n.s - phase) / P - b) > 0.2) continue;
    w[((b % meter) + meter) % meter] += 0.5 * Math.min(2, n.d / P);
  }
  return w.indexOf(Math.max(...w));
}

/**
 * Melodía en segundos → notas en tiempos sobre una cuadrícula de corcheas, empezando en un compás.
 * Los huecos de menos de un tiempo alargan la nota anterior; los mayores son silencios.
 * @returns [{ midi|null, d }] como el editor
 */
export function quantize(melody, { bpm, phase, bar = 0, meter = 4, maxBars = 32 }) {
  if (!melody.length) return [];
  const P = 60 / bpm;
  const firstBeat = phase + bar * P;
  const pos = (s) => (s - firstBeat) / P;
  const startBar = Math.floor((pos(melody[0].s) + 0.25) / meter);
  const origin = startBar * meter;
  const q = (x) => Math.round(x * 2) / 2;
  // inicio y final en cuadrícula; si dos notas caen en la misma corchea, queda la más larga
  let ev = melody.map((n) => ({ b: q(pos(n.s)) - origin, e: q(pos(n.s + n.d)) - origin, m: n.m, w: n.d }));
  ev = ev.filter((x) => x.b >= 0);
  const byStart = new Map();
  for (const x of ev) { const o = byStart.get(x.b); if (!o || x.w > o.w) byStart.set(x.b, x); }
  ev = [...byStart.values()].sort((a, b) => a.b - b.b);
  const limit = maxBars * meter;
  const out = [];
  let t = 0;
  ev.forEach((x, i) => {
    if (x.b >= limit) return;
    const next = i + 1 < ev.length ? Math.min(ev[i + 1].b, limit) : Math.min(limit, Math.max(x.e, x.b + 0.5));
    if (x.b > t) {
      const gap = x.b - t;
      if (gap < 1 && out.length && out[out.length - 1].midi !== null) out[out.length - 1].d += gap;
      else out[out.length] = { midi: null, d: gap };
    }
    let end = Math.max(x.e, x.b + 0.5);
    if (next - end < 1) end = next; // legato: sin silencios minúsculos
    end = Math.min(end, next);
    out[out.length] = { midi: x.m, d: end - x.b };
    t = end;
  });
  // sin silencios al final: la partitura ya completa el último compás
  while (out.length && out[out.length - 1].midi === null) out.length -= 1;
  return out;
}

// ---------------------------------------------------------------- tonalidad fácil para el violín
/** Tonalidades del editor con su tónica y modo, y lo fácil que es cada una en primera posición. */
export const EASY_KEYS = [
  { k: 'D', pc: 2, minor: false, cost: 0 }, { k: 'G', pc: 7, minor: false, cost: 0 },
  { k: 'A', pc: 9, minor: false, cost: 0.05 }, { k: 'C', pc: 0, minor: false, cost: 0.1 },
  { k: 'F', pc: 5, minor: false, cost: 0.4 }, { k: 'Bb', pc: 10, minor: false, cost: 0.6 },
  { k: 'Em', pc: 4, minor: true, cost: 0 }, { k: 'Am', pc: 9, minor: true, cost: 0.05 },
  { k: 'Dm', pc: 2, minor: true, cost: 0.15 },
];
const PC = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
export const keyLabel = (pc, minor) => `${PC[((pc % 12) + 12) % 12]} ${minor ? 'menor' : 'mayor'}`;

/**
 * Sube o baja la melodía a la tonalidad fácil más cercana y a la octava donde más notas caben
 * entre Sol3 (55) y Si5 (83). Las que aún se salen se pasan de octava una a una.
 */
export function fitViolin(notes, opts = {}) {
  return fitMelody(notes, { lo: 55, hi: 83, center: 69, keys: EASY_KEYS, ...opts });
}

// Saxofón alto: lo escrito suena 9 semitonos más grave. Tonos fáciles escritos (Do, Sol, Fa, Re, Si♭
// y sus menores) pasados a notas reales; registro cómodo escrito Do4–Re6 (real 51–77).
const ALTO_T = 9;
const SAX_WRITTEN = [
  { k: 'C', cost: 0 }, { k: 'G', cost: 0.05 }, { k: 'F', cost: 0.1 }, { k: 'D', cost: 0.3 }, { k: 'Bb', cost: 0.4 },
  { k: 'Am', cost: 0 }, { k: 'Em', cost: 0.1 }, { k: 'Dm', cost: 0.1 },
];
const KEY_PC = { C: 0, G: 7, F: 5, D: 2, Bb: 10, Am: 9, Em: 4, Dm: 2 };
const CONCERT_NAME = { 3: 'Eb', 10: 'Bb', 8: 'Ab', 5: 'F', 1: 'Db', '0m': 'Cm', '7m': 'Gm', '5m': 'Fm' };
export const SAX_KEYS = SAX_WRITTEN.map(({ k, cost }) => {
  const minor = k.endsWith('m');
  const pc = (KEY_PC[k] - ALTO_T + 12) % 12;
  return { k: CONCERT_NAME[minor ? `${pc}m` : pc], written: k, pc, minor, cost };
});

/** Melodía en notas reales, en un tono que en el saxo alto se lee fácil y dentro de su registro. */
export function fitSax(notes, opts = {}) {
  const r = fitMelody(notes, { lo: 51, hi: 77, center: 63, keys: SAX_KEYS, ...opts });
  const k = SAX_KEYS.find((x) => x.k === r.key);
  return { ...r, written: k?.written || null };
}

/** Lo común: tonalidad fácil más cercana (de `keys`) y la octava donde más notas caben entre lo y hi. */
export function fitMelody(notes, { lo, hi, center, keys, keep = false }) {
  const sung = notes.filter((n) => n.midi !== null);
  if (!sung.length) return { notes, key: keys[0].k, shift: 0, from: null };
  const kn = [];
  let acc = 0;
  for (const n of notes) { if (n.midi !== null) kn[kn.length] = { t: acc, d: n.d, midi: n.midi }; acc += n.d; }
  const key = detectKey(kn);
  let pick = null;
  for (const c of keys) {
    if (c.minor !== key.minor) continue;
    let sh = ((c.pc - key.tonic) % 12 + 12) % 12;
    if (sh > 6) sh -= 12;
    if (keep && sh !== 0) continue;
    const cost = c.cost + 0.02 * Math.abs(sh);
    if (!pick || cost < pick.cost) pick = { ...c, sh, cost };
  }
  if (!pick) pick = { ...keys.find((c) => c.minor === key.minor), sh: 0 }; // tono original sin equivalente en el editor
  let bestOct = 0, bestScore = -Infinity;
  for (let o = -3; o <= 3; o++) {
    const ms = sung.map((n) => n.midi + pick.sh + 12 * o);
    const inside = ms.filter((m) => m >= lo && m <= hi).length;
    const med = ms.slice().sort((a, b) => a - b)[Math.floor(ms.length / 2)];
    const score = inside - Math.abs(med - center) / 24;
    if (score > bestScore) { bestScore = score; bestOct = o; }
  }
  const shift = pick.sh + 12 * bestOct;
  let folded = 0;
  const out = notes.map((n) => {
    if (n.midi === null) return { ...n };
    let m = n.midi + shift;
    while (m < lo) { m += 12; folded++; }
    while (m > hi) { m -= 12; folded++; }
    return { midi: m, d: n.d };
  });
  return { notes: out, key: pick.k, shift, folded, from: keyLabel(key.tonic, key.minor), to: keyLabel(keys.find((c) => c.k === pick.k)?.pc ?? key.tonic, key.minor) };
}

/**
 * Todo el proceso. raw: notas del modelo en segundos.
 * @returns { notes, bpm, meter, key, shift, from, to, stats }
 */
export function transcribe(raw, { mode = 'mix', meter = 4, keepKey = false, tune = {}, inst = 'violin' } = {}) {
  const clean = cleanNotes(raw, tune);
  const melody = extractMelody(clean, { mode, ...tune });
  if (melody.length < 4) return { notes: [], bpm: 90, meter, key: 'D', shift: 0, stats: { raw: raw.length, clean: clean.length, melody: melody.length } };
  const beat = estimateBeat(mode === 'mix' ? clean : melody);
  const { bpm, phase } = beat;
  const bar = barPhase(clean, melody, { bpm, phase, meter });
  const q = quantize(melody, { bpm, phase, bar, meter });
  const fit = inst === 'saxo' ? fitSax(q, { keep: keepKey }) : fitViolin(q, { keep: keepKey });
  return {
    notes: fit.notes, bpm: Math.round(bpm), meter, key: fit.key, shift: fit.shift, from: fit.from, to: fit.to, written: fit.written || null,
    stats: { raw: raw.length, clean: clean.length, melody: melody.length, notes: fit.notes.filter((n) => n.midi !== null).length, folded: fit.folded, beatConfidence: Math.round(beat.confidence * 100) / 100 },
  };
}

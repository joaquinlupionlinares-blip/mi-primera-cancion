// Teoría musical mínima: notas, acordes y nombres en español.

export const NOTE_NAMES = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
export const hzToMidi = (f) => 69 + 12 * Math.log2(f / 440);
export const noteName = (m) => NOTE_NAMES[((Math.round(m) % 12) + 12) % 12];

const QUALITIES = {
  '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10],
  sus4: [0, 5, 7], sus2: [0, 2, 7], add9: [0, 4, 7, 14], '6': [0, 4, 7, 9], m6: [0, 3, 7, 9],
};

/** Convierte "Bm7/A" en { root, quality, intervals, bass, name } (clases de nota 0-11). */
export function parseChord(sym) {
  const m = /^([A-G])([#b]?)([a-z0-9]*)(?:\/([A-G])([#b]?))?$/.exec(sym);
  if (!m) throw new Error('Acorde no válido: ' + sym);
  const acc = (a) => (a === '#' ? 1 : a === 'b' ? -1 : 0);
  const root = (PC[m[1]] + acc(m[2]) + 12) % 12;
  const quality = m[3] || '';
  const intervals = QUALITIES[quality];
  if (!intervals) throw new Error('Tipo de acorde no soportado: ' + sym);
  const bass = m[4] ? (PC[m[4]] + acc(m[5]) + 12) % 12 : root;
  return { sym, root, quality, intervals, bass, pcs: intervals.map((i) => (root + i) % 12) };
}

/** Nombre del acorde en español: "Si menor", "Re", "La 7". */
export function chordNameEs(sym) {
  const c = parseChord(sym);
  const q = { '': '', m: ' menor', '7': ' 7', maj7: ' maj7', m7: ' menor 7', sus4: ' sus4', sus2: ' sus2', add9: ' add9', '6': ' 6', m6: ' menor 6' }[c.quality];
  return NOTE_NAMES[c.root] + q;
}

/** Nota más cercana a `near` (midi) con clase `pc`. */
export function nearestWithPc(pc, near) {
  const base = near - (((near - pc) % 12) + 12) % 12;
  return near - base > 6 ? base + 12 : base;
}

/** Voces de un acorde en un registro [lo, hi], en orden ascendente. */
export function voicing(sym, lo, hi) {
  const c = parseChord(sym);
  const out = [];
  for (let m = lo; m <= hi; m++) if (c.pcs.includes(m % 12)) out.push(m);
  return out;
}

/** Voicing cerrado de 3-4 notas cerca de `center`, con buena conducción de voces. */
export function closeVoicing(sym, center, count = 3) {
  const c = parseChord(sym);
  const pcs = c.pcs.slice(0, Math.max(count, 3));
  const notes = pcs.map((pc) => nearestWithPc(pc, center));
  notes.sort((a, b) => a - b);
  return notes.slice(0, count);
}

export function bassNote(sym, lo = 36) {
  const c = parseChord(sym);
  let m = lo + (((c.bass - lo) % 12) + 12) % 12;
  return m;
}

/** Escala mayor o menor natural (clases de nota). */
export function scalePcs(tonic, minor = false) {
  const steps = minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11];
  return steps.map((s) => (tonic + s) % 12);
}

/** Generador pseudoaleatorio determinista (mismo resultado en directo y exportando). */
export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

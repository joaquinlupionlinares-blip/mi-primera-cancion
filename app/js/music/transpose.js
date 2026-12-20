// Transportar canciones y escribirlas para el saxofón alto.
// El saxofón alto es un instrumento transpositor en Mi♭: lo escrito suena una sexta mayor
// (9 semitonos) más grave. Las canciones se guardan en notas reales (las que suenan); para el
// saxo se elige un tono que se lea fácil (pocas alteraciones) y que caiga en su registro, se
// reproduce en ese tono y se dibuja la partitura 9 semitonos por encima.
import { tokenize, keySignature, parseAbc } from './abc.js';

export const ALTO_SAX = 9; // escrito = real + 9
/** Registro escrito del saxo alto: Si♭3 a Fa6; cómodo para empezar, Re4 a Do6. */
export const SAX_RANGE = { lo: 58, hi: 89, easyLo: 62, easyHi: 84 };

const LETTERS = 'CDEFGAB';
const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const MAJOR = { 0: 'C', 7: 'G', 2: 'D', 9: 'A', 4: 'E', 11: 'B', 6: 'F#', 1: 'Db', 5: 'F', 10: 'Bb', 3: 'Eb', 8: 'Ab' };
const MINOR = { 9: 'Am', 4: 'Em', 11: 'Bm', 6: 'F#m', 1: 'C#m', 8: 'G#m', 2: 'Dm', 7: 'Gm', 0: 'Cm', 5: 'Fm', 10: 'Bbm', 3: 'Ebm' };
const SHARP = [['C', 0], ['C', 1], ['D', 0], ['D', 1], ['E', 0], ['F', 0], ['F', 1], ['G', 0], ['G', 1], ['A', 0], ['A', 1], ['B', 0]];
const FLAT = [['C', 0], ['D', -1], ['D', 0], ['E', -1], ['E', 0], ['F', 0], ['G', -1], ['G', 0], ['A', -1], ['A', 0], ['B', -1], ['B', 0]];
const mod = (a, n) => ((a % n) + n) % n;

/** Tonalidad ABC transportada `semis` semitonos: 'D' + 1 → 'Eb'; 'Em' + 9 → 'C#m'. */
export function keyAfter(key, semis) {
  const ks = keySignature(key);
  const pc = mod(ks.tonicPc + semis, 12);
  return ks.minor ? MINOR[pc] : MAJOR[pc];
}

/** Letra y alteración para una nota real, siguiendo el desplazamiento de letras del cambio de tono. */
function spell(letter, steps, targetPc, fifths) {
  // una nota de la tonalidad se escribe como en su escala (aunque el original la escribiera
  // con el enarmónico, p. ej. Do♯ en Re♭: pasada a Do es Do, no Si♯)
  const n = Math.abs(fifths || 0), sign = (fifths || 0) < 0 ? -1 : 1;
  const order = sign < 0 ? 'BEADGCF' : 'FCGDAEB';
  for (const L of LETTERS) {
    const a = order.indexOf(L) > -1 && order.indexOf(L) < n ? sign : 0;
    if (mod(LETTER_PC[L] + a, 12) === targetPc) return [L, a];
  }
  let L = LETTERS[mod(LETTERS.indexOf(letter) + steps, 7)];
  let acc = mod(targetPc - LETTER_PC[L] + 6, 12) - 6;
  // sin dobles alteraciones ni Si♯, Mi♯, Do♭, Fa♭
  if (Math.abs(acc) > 1 || (acc === 1 && (L === 'B' || L === 'E')) || (acc === -1 && (L === 'C' || L === 'F'))) [L, acc] = (fifths < 0 ? FLAT : SHARP)[targetPc];
  return [L, acc];
}

function noteText(L, octave) {
  let s = octave >= 5 ? L.toLowerCase() : L;
  if (octave > 5) s += "'".repeat(octave - 5);
  if (octave < 4) s += ','.repeat(4 - octave);
  return s;
}

/** Acorde transportado: 'D/F#' + 1 → 'Eb/G'. */
export function transposeChord(sym, semis, steps, fifths) {
  const m = /^([A-G])([#b]?)([a-z0-9]*)(?:\/([A-G])([#b]?))?$/.exec(sym);
  if (!m) return sym;
  const pc = (l, a) => mod(LETTER_PC[l] + (a === '#' ? 1 : a === 'b' ? -1 : 0) + semis, 12);
  const out = (l, a) => { const [L, acc] = spell(l, steps, pc(l, a), fifths); return L + (acc === 1 ? '#' : acc === -1 ? 'b' : ''); };
  return out(m[1], m[2]) + m[3] + (m[4] ? '/' + out(m[4], m[5]) : '');
}

/**
 * La pieza transportada `semis` semitonos (puede ser más de una octava): nueva armadura,
 * notas con sus alteraciones y acordes. Devuelve una copia; el original no cambia.
 */
export function transposePiece(piece, semis) {
  if (!semis) return { ...piece };
  const key = keyAfter(piece.key, semis);
  const ks = keySignature(key);
  const steps = mod(LETTERS.indexOf(key[0]) - LETTERS.indexOf(piece.key[0]), 7);
  const parsed = parseAbc(piece);
  let body = '';
  let barAcc = {};
  for (const t of parsed.toks) {
    if (t.type === 'bar') { barAcc = {}; body += t.raw; continue; }
    if (t.type === 'chord') { body += `"${transposeChord(t.sym, semis, steps, ks.fifths)}"`; continue; }
    if (t.type !== 'note' || t.rest) { body += t.raw; continue; }
    const target = t.note.midi + semis;
    const [L, acc] = spell(t.letter, steps, mod(target, 12), ks.fifths);
    const octave = Math.round((target - acc - LETTER_PC[L]) / 12) - 1;
    const slot = L + octave;
    const effective = barAcc[slot] ?? ks.acc[L] ?? 0;
    let mark = '';
    if (effective !== acc) { mark = acc === 1 ? '^' : acc === -1 ? '_' : '='; barAcc[slot] = acc; }
    const len = t.raw.replace(/^[\^_=]?[A-Ga-g][,']*/, '');
    body += mark + noteText(L, octave) + len;
  }
  return { ...piece, key, abc: body };
}

/**
 * Cuánto subir o bajar una pieza (en notas reales) para tocarla con el saxo alto:
 * tono escrito con pocas alteraciones, notas dentro del registro y cerca del original.
 * Devuelve { shift, written: tonalidad escrita, concert: tonalidad real, out: notas fuera del registro }.
 */
export function saxPlan(piece, T = ALTO_SAX) {
  const parsed = parseAbc(piece);
  const notes = parsed.order.filter((n) => !n.rest).map((n) => n.midi);
  let best = null;
  for (let s0 = -6; s0 <= 5; s0++) {
    const written = keyAfter(piece.key, s0 + T);
    const acc = Math.abs(keySignature(written).fifths);
    for (let k = -2; k <= 1; k++) {
      const s = s0 + 12 * k;
      const w = notes.map((m) => m + s + T);
      const out = w.filter((m) => m < SAX_RANGE.lo || m > SAX_RANGE.hi).length;
      const hard = w.filter((m) => m < SAX_RANGE.easyLo || m > SAX_RANGE.easyHi).length;
      const mid = w.reduce((a, m) => a + m, 0) / w.length;
      const cost = acc + out * 4 + hard * 0.35 + Math.abs(s0) * 0.08 + Math.abs(mid - 72) * 0.02;
      if (!best || cost < best.cost) best = { cost, shift: s, written, concert: keyAfter(piece.key, s), out };
    }
  }
  return best;
}

/**
 * Las dos versiones de una pieza para el saxo alto:
 * play (notas reales, para la base, la guía y escuchar) y show (notas escritas, para la partitura).
 */
export function forSax(piece, T = ALTO_SAX) {
  const plan = saxPlan(piece, T);
  const play = transposePiece(piece, plan.shift);
  const show = transposePiece(play, T);
  return { play, show, plan };
}

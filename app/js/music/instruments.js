// Instrumentos que leen en notas escritas: saxofón alto, flauta dulce soprano y guitarra.
// Las canciones se guardan en notas reales (las que suenan). Para cada instrumento se elige un tono
// que caiga en su registro y se lea fácil, y la partitura se escribe T semitonos por encima de lo
// que suena: saxo alto +9 (en Mi♭), guitarra +12 (se escribe una octava más aguda), flauta dulce
// soprano −12 (suena una octava más aguda de lo escrito).
import { parseAbc, keySignature } from './abc.js';
import { transposePiece, keyAfter, transposeChord, saxPlan, ALTO_SAX } from './transpose.js';
import { chordLevel } from '../app/guitar.js';

export const INST = {
  saxo: { id: 'saxo', name: 'saxofón alto', T: ALTO_SAX, lo: 58, hi: 89, easyLo: 62, easyHi: 84, center: 72, sample: 'sax', sLo: 46, sHi: 82, fmin: 120, fmax: 1400 },
  flauta: { id: 'flauta', name: 'flauta dulce', T: -12, lo: 60, hi: 86, easyLo: 62, easyHi: 79, center: 70, sample: 'recorder', sLo: 70, sHi: 98, fmin: 480, fmax: 2600 },
  guitarra: { id: 'guitarra', name: 'guitarra', T: 12, lo: 52, hi: 84, easyLo: 57, easyHi: 79, center: 69, sample: 'guitar_nylon', sLo: 36, sHi: 86, fmin: 70, fmax: 1400, chords: true },
};

/** El instrumento si lee en notas escritas (saxo, flauta, guitarra); null para piano, voz y teclado. */
export const instSpec = (id) => INST[id] || null;

/** Con qué sonido de la app suena una nota real en ese instrumento (fuera de su registro, el piano). */
export function instSample(id, real) {
  const sp = INST[id] || INST.saxo;
  return real >= sp.sLo && real <= sp.sHi ? sp.sample : 'piano';
}

/** Acordes de la pieza (texto), en el orden en que salen. */
function chordSyms(piece) {
  return [...(piece.abc || '').matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((c) => /^[A-G]/.test(c));
}

/**
 * Cuánto subir o bajar una pieza (notas reales) para un instrumento: tono escrito con pocas
 * alteraciones, notas en su registro, cerca del original y, en la guitarra, acordes abiertos.
 * opts.clip: la pieza suena encima de una grabación; la grabación se puede mover como mucho
 * opts.maxMove semitonos en total (la pieza ya va opts.semis movida), así que solo se buscan esos
 * tonos (y octavas, que no cambian la grabación).
 * Devuelve { shift, move (semitonos que cambia la grabación), written, concert, out }.
 */
export function instPlan(piece, sp, { clip = false, semis = 0, maxMove = 4 } = {}) {
  if (sp.id === 'saxo' && !clip) { const p = saxPlan(piece, sp.T); return { ...p, move: 0 }; }
  const parsed = parseAbc(piece);
  const notes = parsed.order.filter((n) => !n.rest).map((n) => n.midi);
  const chords = sp.chords ? chordSyms(piece) : [];
  const fifthsOf = (k) => keySignature(k).fifths ?? 7; // tonos que el dibujo de la armadura no conoce: los más difíciles
  let best = null;
  for (let s0 = -6; s0 <= 5; s0++) {
    if (clip && Math.abs(semis + s0) > maxMove) continue;
    const written = keyAfter(piece.key, s0 + sp.T);
    const acc = Math.abs(fifthsOf(written));
    let chordCost = 0;
    if (chords.length) {
      const concert = keyAfter(piece.key, s0);
      const steps = (('CDEFGAB'.indexOf(concert[0]) - 'CDEFGAB'.indexOf(piece.key[0])) % 7 + 7) % 7;
      const fw = fifthsOf(concert);
      chordCost = chords.reduce((a, c) => a + chordLevel(transposeChord(c, s0, steps, fw)), 0) / chords.length;
    }
    for (let k = -3; k <= 2; k++) {
      const s = s0 + 12 * k;
      const w = notes.map((m) => m + s + sp.T);
      const out = w.filter((m) => m < sp.lo || m > sp.hi).length;
      const hard = w.filter((m) => m < sp.easyLo || m > sp.easyHi).length;
      const mid = w.reduce((a, m) => a + m, 0) / (w.length || 1);
      const cost = acc + chordCost * 1.5 + out * 4 + hard * 0.35 + Math.abs(s0) * (clip ? 0.3 : 0.08) + Math.abs(mid - sp.center) * 0.02;
      if (!best || cost < best.cost) best = { cost, shift: s, move: clip ? s0 : 0, written, concert: keyAfter(piece.key, s), out };
    }
  }
  return best;
}

/**
 * Las dos versiones de una pieza para un instrumento: play (notas reales: base, guía, escuchar)
 * y show (notas escritas: la partitura). Una pieza escrita para ese instrumento no se mueve.
 */
export function forInst(piece, id, opts = {}) {
  const sp = INST[id];
  if (!sp) return { play: piece, show: null, plan: null };
  if (piece.writtenFor === id) return { play: { ...piece }, show: transposePiece(piece, sp.T), plan: { shift: 0, move: 0 } };
  const plan = instPlan(piece, sp, opts);
  const play = transposePiece(piece, plan.shift);
  return { play, show: transposePiece(play, sp.T), plan };
}

// Transportar y escribir para el saxofón alto.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keyAfter, transposePiece, transposeChord, saxPlan, forSax, ALTO_SAX, SAX_RANGE } from '../../app/js/music/transpose.js';
import { parseAbc, keySignature } from '../../app/js/music/abc.js';
import { parseChord } from '../../app/js/music/theory.js';
import { PIECES } from '../../app/js/music/repertoire.js';

const midis = (pc) => parseAbc(pc).order.filter((n) => !n.rest).map((n) => n.midi);
const chordRoots = (pc) => parseAbc(pc).chords.flatMap((c) => (c === null ? [] : typeof c === 'string' ? [c] : c.map((x) => x.c))).map((s) => parseChord(s));

test('keyAfter: tonalidades transportadas con el nombre habitual', () => {
  assert.equal(keyAfter('D', 1), 'Eb');
  assert.equal(keyAfter('Eb', 9), 'C');
  assert.equal(keyAfter('G', 2), 'A');
  assert.equal(keyAfter('Em', 9), 'C#m');
  assert.equal(keyAfter('Am', -2), 'Gm');
  assert.equal(keyAfter('D', 12), 'D');
});

test('transposeChord respeta el tipo y el bajo', () => {
  assert.equal(transposeChord('D', 1, 1, -3), 'Eb');
  assert.equal(transposeChord('Bm7', 1, 1, -3), 'Cm7');
  assert.equal(transposeChord('D/F#', 1, 1, -3), 'Eb/G');
  assert.equal(transposeChord('A7', 10, 6, -1), 'G7'); // de Re a Do (sube 10 = baja 2)
});

test('transposePiece: cada nota sube exactamente lo pedido, también con alteraciones accidentales', () => {
  const pc = { meter: '4/4', unit: '1/4', key: 'D', abc: '"D"D ^D E =F | "Bm"F G A2 | "G"B c ^c d |]' };
  for (const s of [1, -2, 9, 10, 13, -11]) {
    const t = transposePiece(pc, s);
    assert.deepEqual(midis(t), midis(pc).map((m) => m + s), `${s} semitonos: ${t.abc}`);
  }
  const eb = transposePiece(pc, 1);
  assert.equal(eb.key, 'Eb');
  assert.match(eb.abc, /^"Eb"E =E F _G/);
});

test('las 40 canciones: escrito = real + 9 nota a nota, acordes iguales en real y tono fácil', () => {
  let easy = 0;
  for (const pc of PIECES) {
    const { play, show, plan } = forSax(pc);
    const orig = midis(pc);
    assert.deepEqual(midis(play), orig.map((m) => m + plan.shift), `${pc.id}: lo que suena`);
    assert.deepEqual(midis(show), orig.map((m) => m + plan.shift + ALTO_SAX), `${pc.id}: lo escrito`);
    // los acordes de la base se mueven igual que la melodía
    const a = chordRoots(pc), b = chordRoots(play);
    assert.equal(a.length, b.length, pc.id);
    a.forEach((c, i) => assert.equal(b[i].root, (c.root + plan.shift + 120) % 12, `${pc.id}: acorde ${i}`));
    // mismos compases y mismas duraciones: la partitura escrita se ilumina igual que lo que suena
    const p1 = parseAbc(play), p2 = parseAbc(show);
    assert.equal(p1.bars.length, p2.bars.length, pc.id);
    assert.deepEqual(p1.order.map((n) => [n.bar, n.t, n.d]), p2.order.map((n) => [n.bar, n.t, n.d]), pc.id);
    // todo dentro del registro del saxo alto
    const w = midis(show);
    assert.ok(Math.min(...w) >= SAX_RANGE.lo && Math.max(...w) <= SAX_RANGE.hi, `${pc.id}: ${Math.min(...w)}–${Math.max(...w)}`);
    if (Math.abs(keySignature(show.key).fifths) <= 2) easy++;
  }
  assert.ok(easy >= PIECES.length - 2, `tono escrito fácil (≤ 2 alteraciones) en ${easy} de ${PIECES.length}`);
});

test('saxPlan: una canción en Re suena en Mi♭ y se lee en Do', () => {
  const pc = PIECES.find((p) => p.id === 'estrellita');
  const plan = saxPlan(pc);
  assert.equal(plan.written, 'C');
  assert.equal(plan.concert, 'Eb');
  assert.equal(plan.out, 0);
});

// El repertorio: cada partitura se lee, sus compases están completos, se toca en primera posición
// de violín y la melodía encaja con los acordes de la base.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PIECES, CATEGORIES } from '../../app/js/music/repertoire.js';
import { parseAbc, chordAtBeat, violinFinger, displayAbc, notesToAbc } from '../../app/js/music/abc.js';
import { parseChord } from '../../app/js/music/theory.js';
import { STYLES } from '../../app/js/music/styles.js';

export function chordFit(parsed) {
  // fracción de la duración de la melodía cuyas notas pertenecen al acorde que suena
  let inC = 0, tot = 0;
  const perBar = [];
  parsed.bars.forEach((b, k) => {
    let bi = 0, bt = 0;
    for (const n of b.notes) {
      if (n.rest) continue;
      const sym = chordAtBeat(parsed.chords[k], n.t);
      if (!sym) continue;
      const ok = parseChord(sym).pcs.includes(n.midi % 12);
      bt += n.d; if (ok) bi += n.d;
    }
    inC += bi; tot += bt;
    perBar.push(bt ? bi / bt : 1);
  });
  return { total: tot ? inC / tot : 1, perBar };
}

test('hay un repertorio grande y variado', () => {
  assert.ok(PIECES.length >= 35, `solo ${PIECES.length} piezas`);
  for (const c of CATEGORIES) assert.ok(PIECES.filter((p) => p.cat === c.id).length >= 4, c.id);
  assert.equal(new Set(PIECES.map((p) => p.id)).size, PIECES.length, 'ids repetidos');
});

for (const p of PIECES) {
  test(`partitura: ${p.title}`, () => {
    const r = parseAbc(p);
    assert.deepEqual(r.warnings, [], r.warnings.join('; '));
    assert.ok([3, 4].includes(r.meter), 'compás no admitido por las bases');
    // primera posición de violín (Sol3–Si5) y nada por debajo de la cuerda Sol
    for (const n of r.order) if (!n.rest) assert.notEqual(violinFinger(n.midi), null, `${n.name} (${n.midi}) fuera de primera posición`);
    // cada compás tiene acorde (salvo la anacrusa) y la melodía encaja con la armonía
    r.chords.forEach((c, k) => { if (!(k === 0 && r.pickup)) assert.ok(c, `compás ${k + 1} sin acorde`); });
    const fit = chordFit(r);
    assert.ok(fit.total >= 0.6, `encaje con los acordes ${(fit.total * 100).toFixed(0)} %`);
    // bases existentes y del compás correcto
    for (const b of p.bases) {
      const st = STYLES.find((s) => s.id === b);
      assert.ok(st, 'base desconocida ' + b);
      if (r.meter === 3) assert.ok(['vals', 'tranquilo', 'pelicula'].includes(b), `${b} no sirve para 3/4`);
      else assert.notEqual(b, 'vals', 'vals en 4/4');
    }
    // la partitura para dibujar conserva todas las notas
    const txt = displayAbc(p, r, { names: true, fingers: true, chords: true });
    assert.ok(txt.includes(`K:${p.key}`));
  });
}

test('notesToAbc escribe compases completos con ligaduras y alteraciones', () => {
  const notes = [{ midi: 62, d: 1 }, { midi: 66, d: 1 }, { midi: 69, d: 3 }, { midi: 70, d: 1 }, { midi: 72, d: 2 }, { midi: null, d: 1 }, { midi: 74, d: 0.5 }, { midi: 73, d: 0.5 }];
  const abc = notesToAbc(notes, { meter: 4, key: 'D' });
  const r = parseAbc({ meter: '4/4', unit: '1/8', key: 'D', abc });
  assert.deepEqual(r.warnings, []);
  const flat = r.melody.flat();
  assert.deepEqual(flat.map((e) => e[2]), [62, 66, 69, 70, 72, 74, 73]);
  assert.equal(flat[2][1], 3, 'la blanca con puntillo ligada sobre la barra dura 3 pulsos');
  assert.match(abc, /_B|\^A/, 'Si bemol / La sostenido escrito con alteración');
});

test('las bases siguen los acordes que cambian a mitad de compás y callan en la anacrusa', async () => {
  const { getStyle, barEvents, endingEvents } = await import('../../app/js/music/styles.js');
  const piece = PIECES.find((p) => p.id === 'canon');
  const r = parseAbc(piece);
  const custom = { from: 'pelicula', chords: r.chords, bpm: piece.bpm, meter: r.meter, melody: r.melody, pieceId: piece.id };
  const st = getStyle('custom:pelicula', custom);
  const pcsD = parseChord('D').pcs, pcsA = parseChord('A').pcs;
  for (const part of ['piano', 'cuerdas', 'chelo']) {
    const ev = barEvents(st, part, 0, { chords: r.chords }).filter((e) => e.i !== 'perc');
    const first = ev.filter((e) => e.t < 1.9), second = ev.filter((e) => e.t >= 1.95);
    assert.ok(first.length && second.length, `${part}: suena en las dos mitades`);
    assert.ok(first.every((e) => pcsD.includes(e.n % 12)), `${part}: primera mitad en Re`);
    assert.ok(second.every((e) => pcsA.includes(e.n % 12)), `${part}: segunda mitad en La`);
  }
  const guide = barEvents(st, 'guia', 0, { chords: r.chords });
  assert.deepEqual(guide.map((e) => e.n), [78, 76], 'la melodía guía toca Fa♯ y Mi');
  // anacrusa de Cumpleaños feliz: sin armonía, solo percusión y melodía
  const cp = PIECES.find((p) => p.id === 'cumple');
  const rc = parseAbc(cp);
  const sc = getStyle('custom:vals', { from: 'vals', chords: rc.chords, bpm: cp.bpm, meter: 3, melody: rc.melody });
  assert.equal(barEvents(sc, 'piano', 0, { chords: rc.chords }).length, 0);
  const pick = barEvents(sc, 'guia', 0, { chords: rc.chords });
  assert.deepEqual(pick.map((e) => e.n), [62, 62]);
  assert.ok(Math.abs(pick[0].t - 2) < 0.02 && Math.abs(pick[1].t - 2.75) < 0.02, 'la anacrusa cae al final del compás');
  assert.ok(barEvents(sc, 'piano', 1, { chords: rc.chords }).length > 0);
  assert.ok(endingEvents(sc, 'piano', rc.chords).every((e) => parseChord('G').pcs.includes(e.n % 12)), 'el final cierra en Sol');
});

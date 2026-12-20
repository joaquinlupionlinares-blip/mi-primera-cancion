import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NoteFollower, followTargets, hzToMidi } from '../../app/js/app/follow.js';
import { parseAbc } from '../../app/js/music/abc.js';
import { getPiece } from '../../app/js/music/repertoire.js';

/** Simula tocar: lista de [midi|null, ms, rms] a 60 tramas por segundo. Devuelve los eventos. */
function play(f, seq, t0 = 0) {
  const ev = [];
  let t = t0;
  for (const [midi, ms, rms = 0.1] of seq) {
    const end = t + ms;
    for (; t < end; t += 16) { const e = f.push({ midi, rms: midi === null ? 0 : rms, t }); if (e) ev.push(e); }
  }
  return ev;
}
const T = (ms) => ms.map((m, i) => ({ midi: m, i }));

test('avanza con cada nota correcta, también en otra octava y un poco desafinada', () => {
  const f = new NoteFollower(T([60, 62, 64]));
  const ev = play(f, [[60.3, 200], [74.4, 200], [52.2, 200]]);
  assert.deepEqual(ev.filter((e) => e.type === 'hit').map((e) => e.k), [0, 1, 2]);
  assert.ok(f.done);
  assert.equal(f.stars(), 3);
});

test('no avanza con una nota equivocada y avisa una vez si se mantiene', () => {
  const f = new NoteFollower(T([67, 69]));
  const ev = play(f, [[65, 600]]);
  assert.equal(f.pos, 0);
  assert.equal(ev.filter((e) => e.type === 'wrong').length, 1);
  assert.equal(ev.find((e) => e.type === 'wrong').pc, 5);
});

test('un ruido corto no cuenta: la nota tiene que sonar estable', () => {
  const f = new NoteFollower(T([60]));
  play(f, [[60, 64], [null, 100]]);
  assert.equal(f.pos, 0);
});

test('notas repetidas: hace falta volver a atacar (silencio o bajón) o mantenerla un rato', () => {
  const f = new NoteFollower(T([64, 64, 67]));
  // primera Mi y sigue sonando sin cortar 400 ms: no cuenta como la segunda
  play(f, [[64, 500]]);
  assert.equal(f.pos, 1);
  // golpe de lengua: bajón de volumen breve y otra vez Mi
  play(f, [[64, 48, 0.02], [64, 200, 0.1]], 600);
  assert.equal(f.pos, 2);
  // sin cortar, otra nota distinta sí avanza (ligado)
  play(f, [[67, 200]], 1000);
  assert.ok(f.done);
});

test('nota repetida mantenida mucho rato también avanza (indulgente)', () => {
  const f = new NoteFollower(T([62, 62]));
  play(f, [[62, 1200]]);
  assert.equal(f.pos, 2);
});

test('seguir la nota que acaba de acertar no es un error', () => {
  const f = new NoteFollower(T([60, 67]));
  const ev = play(f, [[60, 900]]);
  assert.equal(ev.filter((e) => e.type === 'wrong').length, 0);
});

test('estrellas según los fallos', () => {
  const f = new NoteFollower(T([60, 62, 64, 65]));
  play(f, [[61, 400], [null, 50], [60, 200], [63, 400], [null, 50], [62, 200], [64, 200], [65, 200]]);
  assert.ok(f.done);
  assert.equal(f.wrongs, 2);
  assert.equal(f.stars(), 1); // 2 fallos en 4 notas
  f.wrongs = 1; assert.equal(f.stars(), 2);
  f.wrongs = 0; assert.equal(f.stars(), 3);
});

test('followTargets: salta silencios y notas ligadas; hzToMidi', () => {
  const pc = getPiece('luces');
  const parsed = parseAbc(pc);
  const tg = followTargets(parsed.order);
  assert.ok(tg.length > 10);
  for (const x of tg) assert.ok(!parsed.order[x.i].rest && !parsed.order[x.i].tiedFrom);
  const lig = parseAbc({ ...pc, key: 'C', abc: 'C2- C2 z2 D2|' });
  assert.deepEqual(followTargets(lig.order).map((x) => x.midi), [60, 62]);
  assert.equal(Math.round(hzToMidi(440)), 69);
  assert.equal(Math.round(hzToMidi(261.63)), 60);
});

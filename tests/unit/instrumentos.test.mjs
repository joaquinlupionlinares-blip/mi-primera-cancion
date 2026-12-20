// Flauta dulce y guitarra: tono, registro, digitaciones, tablatura y acordes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { INST, instSpec, instSample, instPlan, forInst } from '../../app/js/music/instruments.js';
import { recorderFingering, recorderExtras, recorderSvg, RECORDER_RANGE } from '../../app/js/app/recorderfinger.js';
import { tabPos, posText, chordShape, chordSvg, noteSvg, OPEN, GUITAR_RANGE } from '../../app/js/app/guitar.js';
import { fitFlute, fitGuitar, fitFor, fitSax, fitViolin } from '../../app/js/music/transcribe.js';
import { forSax, transposeChord } from '../../app/js/music/transpose.js';
import { parseAbc, keySignature, notesToAbc } from '../../app/js/music/abc.js';
import { PIECES } from '../../app/js/music/repertoire.js';

const midis = (pc) => parseAbc(pc).order.filter((n) => !n.rest).map((n) => n.midi);
const chordsOf = (pc) => parseAbc(pc).chords.flatMap((c) => (c === null ? [] : typeof c === 'string' ? [c] : c.map((x) => x.c)));
const EASY_FLUTE = ['C', 'F', 'G', 'D', 'Am', 'Dm', 'Em'];
const EASY_GUITAR = ['C', 'G', 'D', 'A', 'E', 'Am', 'Em', 'Dm'];

test('instSpec e instSample: saxo, flauta y guitarra; fuera de su sonido, el piano', () => {
  assert.equal(instSpec('piano'), null);
  assert.equal(instSpec('flauta').T, -12);
  assert.equal(instSpec('guitarra').T, 12);
  assert.equal(instSample('flauta', 84), 'recorder');
  assert.equal(instSample('flauta', 60), 'piano');
  assert.equal(instSample('guitarra', 52), 'guitar_nylon');
  assert.equal(instSample('saxo', 60), 'sax');
});

test('flauta: las 40 canciones caben en la flauta (Do4–Re6 escritos), en tonos fáciles y con digitación para cada nota', () => {
  for (const pc of PIECES) {
    const { play, show } = forInst(pc, 'flauta');
    const w = midis(show), r = midis(play);
    assert.ok(EASY_FLUTE.includes(show.key), `${pc.title}: ${show.key}`);
    w.forEach((m, i) => {
      assert.equal(m, r[i] - 12, `${pc.title}: escrita = real − 12`);
      assert.ok(m >= RECORDER_RANGE.lo && m <= RECORDER_RANGE.hi, `${pc.title}: ${m} fuera de la flauta`);
      assert.ok(recorderFingering(m), `${pc.title}: sin digitación para ${m}`);
    });
  }
});

test('guitarra: las 40 canciones caben (Mi3–Do6 escritos), tonos fáciles, tablatura para cada nota y acordes casi siempre abiertos', () => {
  let chords = 0, barre = 0;
  for (const pc of PIECES) {
    const { play, show } = forInst(pc, 'guitarra');
    const w = midis(show), r = midis(play);
    assert.ok(EASY_GUITAR.includes(show.key), `${pc.title}: ${show.key}`);
    w.forEach((m, i) => {
      assert.equal(m, r[i] + 12, `${pc.title}: escrita = real + 12`);
      assert.ok(m >= GUITAR_RANGE.lo && m <= GUITAR_RANGE.hi, `${pc.title}: ${m} fuera de la guitarra`);
      const p = tabPos(m);
      assert.ok(p && p.fret >= 0 && p.fret <= 12, `${pc.title}: ${m}`);
      assert.equal(OPEN[p.string - 1] + p.fret, m);
    });
    for (const c of chordsOf(show)) {
      const sh = chordShape(c);
      assert.ok(sh, `${pc.title}: sin dibujo para ${c}`);
      chords++;
      if (sh.level === 2) barre++;
    }
  }
  assert.ok(chords > 300);
  assert.ok(barre / chords < 0.02, `con cejilla: ${barre}/${chords}`);
});

test('saxo: elegir el instrumento no cambia la versión de siempre del saxo', () => {
  for (const pc of PIECES.slice(0, 12)) {
    const a = forInst(pc, 'saxo'), b = forSax(pc);
    assert.equal(a.show.abc, b.show.abc, pc.title);
    assert.equal(a.play.abc, b.play.abc, pc.title);
  }
});

test('una pieza escrita para la flauta no se mueve; con la grabación debajo, la canción se mueve como mucho 4 semitonos', () => {
  const pc = PIECES.find((p) => p.key === 'D');
  const mine = { ...pc, writtenFor: 'flauta' };
  const v = forInst(mine, 'flauta');
  assert.equal(v.play.abc, mine.abc);
  assert.equal(v.plan.move, 0);
  for (const p of PIECES) {
    for (const semis of [-3, 0, 2]) {
      const plan = instPlan(p, INST.guitarra, { clip: true, semis });
      assert.ok(Math.abs(semis + plan.move) <= 4, `${p.title}: ${semis}+${plan.move}`);
      assert.equal(((plan.shift - plan.move) % 12 + 12) % 12, 0, 'la partitura se mueve lo mismo que la grabación (o en octavas)');
    }
  }
});

test('flauta: digitación barroca y alemana (solo cambian Fa y Fa♯), avisos de pulgar y agujeros dobles', () => {
  for (let m = 60; m <= 86; m++) assert.ok(recorderFingering(m), `sin digitación ${m}`);
  assert.equal(recorderFingering(59), null);
  assert.equal(recorderFingering(87), null);
  const fb = recorderFingering(65), fa = recorderFingering(65, 'alemana');
  assert.deepEqual(fb.holes.join(''), 'ccccocc');
  assert.deepEqual(fa.holes.join(''), 'ccccooo');
  for (const m of [60, 62, 64, 67, 69, 71, 72, 74]) assert.deepEqual(recorderFingering(m, 'alemana').holes, recorderFingering(m).holes);
  assert.deepEqual(recorderFingering(60).holes.join(''), 'ccccccc');
  assert.deepEqual(recorderExtras(recorderFingering(76)), ['pulgar a medias (pellizco)']);
  assert.ok(recorderExtras(recorderFingering(61)).includes('tapa solo uno de los dos agujeritos'));
  assert.ok(recorderExtras(recorderFingering(73)).includes('pulgar destapado'));
  assert.match(recorderSvg(recorderFingering(69)), /aria-label="Pulgar tapado\. Tapados: 1, 2\."/);
});

test('guitarra: tablatura en la posición más baja y acordes con su dibujo', () => {
  assert.deepEqual(tabPos(52), { string: 6, fret: 0 });
  assert.deepEqual(tabPos(60), { string: 5, fret: 3 });
  assert.deepEqual(tabPos(72), { string: 2, fret: 1 });
  assert.deepEqual(tabPos(81), { string: 1, fret: 5 });
  assert.equal(tabPos(51), null);
  assert.equal(posText(tabPos(67)), '3ª cuerda (Sol) · al aire');
  assert.deepEqual(chordShape('C').frets, [-1, 3, 2, 0, 1, 0]);
  assert.deepEqual(chordShape('G').frets, [3, 2, 0, 0, 0, 3]);
  assert.equal(chordShape('F#m').barre, 2);
  assert.equal(chordShape('Bb').barre, 1);
  assert.equal(chordShape('Em').level, 0);
  assert.ok(chordShape('D/F#'));
  assert.match(chordSvg(chordShape('C')), /class="gtr-chord"/);
  assert.ok(!noteSvg(tabPos(72)).includes('×'), 'la nota sola no tacha las otras cuerdas');
});

test('sacar la partitura: el ajuste de cada instrumento deja las notas escritas en su registro cómodo', () => {
  const mel = [62, 64, 66, 67, 69, 71, 73, 74, 69, 66, 62].map((m) => ({ midi: m, d: 1 })); // Re mayor
  const fl = fitFlute(mel), gt = fitGuitar(mel);
  assert.ok(['C', 'G', 'F', 'D'].includes(fl.written));
  fl.notes.forEach((n) => assert.ok(n.midi - 12 >= 62 && n.midi - 12 <= 81, `flauta: ${n.midi}`));
  assert.equal(gt.written, 'D'); // Re ya es fácil en la guitarra: no se mueve
  gt.notes.forEach((n) => assert.ok(n.midi + 12 >= 57 && n.midi + 12 <= 79, `guitarra: ${n.midi}`));
  assert.equal(fitFor('flauta'), fitFlute);
  assert.equal(fitFor('guitarra'), fitGuitar);
  assert.equal(fitFor('saxo'), fitSax);
  assert.equal(fitFor('piano'), fitViolin);
});

test('armaduras por el nombre de la tonalidad (Re♭ con bemoles, Sol♭ con 6 bemoles) y notas bien nombradas al pasar a cada instrumento', () => {
  const F = { C: 0, G: 1, F: -1, Db: -5, Gb: -6, 'F#': 6, 'C#': 7, Ab: -4, Eb: -3, Bbm: -5, Ebm: -6, 'G#m': 5, Abm: -7, Am: 0, Dm: -1 };
  for (const [k, n] of Object.entries(F)) assert.equal(keySignature(k).fifths, n, k);
  assert.deepEqual(keySignature('Db').acc, { B: -1, E: -1, A: -1, D: -1, G: -1 });
  // una canción sacada en Re♭: se escribe con bemoles y al pasarla a Do no salen «Si♯» ni «Mi♯»
  const notes = [61, 63, 65, 66, 68, 70, 72, 73, 62, 60].map((m) => ({ midi: m, d: 1 }));
  const pc = { id: 'x', title: 'x', key: 'Db', meter: '4/4', unit: '1/8', bpm: 100, notes, abc: notesToAbc(notes, { meter: 4, key: 'Db' }) };
  assert.deepEqual(parseAbc(pc).order.filter((n) => !n.rest).map((n) => n.midi), notes.map((n) => n.midi));
  assert.ok(!/\^/.test(pc.abc), pc.abc);
  for (const id of ['saxo', 'flauta', 'guitarra']) {
    const v = forInst(pc, id, id === 'saxo' ? {} : { clip: true, semis: 0 });
    const names = parseAbc(v.show).order.filter((n) => !n.rest).map((n) => n.name);
    assert.ok(!names.some((x) => /^(Si|Mi)♯|^(Do|Fa)♭/.test(x)), `${id}: ${names.join(' ')}`);
  }
});

test('acordes escritos con el enarmónico (Do♯ en una canción en Re♭) se nombran como en el tono nuevo: Do, no Si♯', () => {
  assert.equal(transposeChord('C#', -1, 6, 0), 'C');
  assert.equal(transposeChord('F#', -1, 6, 0), 'F');
  assert.equal(transposeChord('Ebm', -1, 6, 0), 'Dm');
  assert.equal(transposeChord('D/F#', 1, 1, -3), 'Eb/G');
  assert.equal(transposeChord('E7', 0, 0, 0), 'E7');
  const notes = [61, 65, 68, 73].map((m) => ({ midi: m, d: 1 }));
  const abc = '"C#"^C2 F2 ^G2 ^c2 |]'; // como escribía antes la app una canción en Re♭
  const v = forInst({ id: 'y', title: 'y', key: 'Db', meter: '4/4', unit: '1/8', bpm: 90, notes, abc, from: { clip: { start: 0, dur: 9 }, beats: [0, 1] } }, 'guitarra', { clip: true, semis: 0 });
  assert.equal(v.show.key, 'C');
  assert.deepEqual(parseAbc(v.show).order.filter((n) => !n.rest).map((n) => n.name), ['Do', 'Mi', 'Sol', 'Do']);
  assert.ok(/"C"/.test(v.show.abc), v.show.abc);
});

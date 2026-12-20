// «Sacar la partitura»: limpieza, línea melódica, tempo, cuadrícula y tonalidad fácil.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanNotes, extractMelody, estimateBeat, quantize, fitViolin, fitSax, transcribe } from '../../app/js/music/transcribe.js';
import { getPiece } from '../../app/js/music/repertoire.js';
import { parseAbc, notesToAbc } from '../../app/js/music/abc.js';

const N = (s, d, m, a = 0.7) => ({ s, d, m, a });

test('cleanNotes quita armónicos fantasma pero no la melodía que dobla al bajo', () => {
  const raw = [N(0, 0.5, 67, 0.8), N(0, 0.5, 95, 0.3), N(1, 0.5, 74, 0.8), N(1.2, 0.4, 86, 0.7)];
  const out = cleanNotes(raw).map((n) => n.m);
  assert.deepEqual(out, [67, 74, 86]); // 95 nace y muere con 67 y es más flojo; 86 empieza después de 74
});

test('extractMelody sigue la voz de arriba sobre unos acordes', () => {
  const mel = [72, 74, 76, 77, 79, 77, 76, 74];
  const raw = [];
  mel.forEach((m, i) => { raw[raw.length] = N(i * 0.5, 0.45, m, 0.75); });
  for (let b = 0; b < 4; b++) for (const m of [48, 55, 60, 64]) raw[raw.length] = N(b, 0.95, m, 0.6);
  const got = extractMelody(cleanNotes(raw), { mode: 'mix' }).map((n) => n.m);
  assert.deepEqual(got, mel);
});

test('estimateBeat encuentra 100 pulsos por minuto con golpes algo imprecisos', () => {
  const ns = [];
  for (let i = 0; i < 40; i++) ns[ns.length] = N(0.3 + i * 0.6 + (i % 3 === 0 ? 0.01 : -0.008), 0.3, i % 4 === 0 ? 40 : 64, i % 4 === 0 ? 0.9 : 0.5);
  const b = estimateBeat(ns);
  assert.ok(Math.abs(b.bpm - 100) <= 1, `bpm ${b.bpm}`);
  assert.ok(Math.abs(((b.phase - 0.3) / 0.6) - Math.round((b.phase - 0.3) / 0.6)) < 0.1, `fase ${b.phase}`);
});

test('quantize: corcheas en su sitio, huecos cortos alargan, huecos largos son silencio, sin silencio al final', () => {
  const P = 0.6; // 100 bpm
  const mel = [N(0, 0.55, 67), N(P, 0.25, 69), N(1.5 * P, 0.28, 71), N(2 * P, 0.5, 72), N(5 * P, 1.1, 74)];
  const q = quantize(mel, { bpm: 100, phase: 0, bar: 0, meter: 4 });
  assert.deepEqual(q, [{ midi: 67, d: 1 }, { midi: 69, d: 0.5 }, { midi: 71, d: 0.5 }, { midi: 72, d: 1 }, { midi: null, d: 2 }, { midi: 74, d: 2 }]);
});

test('fitViolin pasa Mi♭ mayor a Re mayor y deja todas las notas en primera posición', () => {
  const eb = [63, 65, 67, 68, 70, 72, 74, 75, 70, 67, 63].map((m) => ({ midi: m + 12, d: 1 }));
  const f = fitViolin(eb);
  assert.equal(f.key, 'D');
  assert.equal(((f.shift % 12) + 12) % 12, 11); // un semitono abajo
  for (const n of f.notes) assert.ok(n.midi >= 55 && n.midi <= 83);
  assert.match(f.from, /Mi♭ mayor/);
});

test('transcribe de punta a punta: melodía conocida con armónicos y acompañamiento', () => {
  const pc = getPiece('oda');
  const r = parseAbc(pc);
  const beat = 60 / pc.bpm;
  const raw = [];
  r.melody.forEach((evs, bar) => evs.forEach(([t, d, m]) => {
    const s = 0.2 + (bar * 4 + t) * beat;
    raw[raw.length] = N(s + 0.01, d * beat * 0.9, m + 3, 0.8); // en Fa mayor (3 semitonos arriba)
    raw[raw.length] = N(s + 0.01, d * beat * 0.9, m + 3 + 28, 0.35); // armónico fantasma
  }));
  for (let b = 0; b < r.melody.length * 4; b++) raw[raw.length] = N(0.2 + b * beat, beat * 0.8, b % 4 === 0 ? 41 : 53, 0.55);
  const res = transcribe(raw, { mode: 'mix' });
  assert.equal(res.bpm, pc.bpm);
  const notes = res.notes.filter((n) => n.midi !== null);
  const truth = r.bars.flatMap((b) => b.notes).filter((n) => !n.rest && !n.tiedFrom);
  assert.ok(notes.length >= truth.length - 2 && notes.length <= truth.length + 2, `${notes.length} vs ${truth.length}`);
  // mismas notas que la original (salvo transposición)
  const shift = notes[0].midi - truth[0].midi;
  const same = notes.filter((n, i) => truth[i] && n.midi - truth[i].midi === shift).length;
  assert.ok(same / truth.length > 0.9, `iguales ${same}/${truth.length}`);
  assert.ok(['D', 'G', 'C', 'A'].includes(res.key));
  // y se puede escribir como partitura
  const abc = notesToAbc(res.notes, { meter: 4, key: res.key });
  const p2 = parseAbc({ meter: '4/4', unit: '1/8', key: res.key, abc });
  assert.equal(p2.warnings.length, 0);
});

test('transcribe sin melodía clara devuelve vacío, no se inventa notas', () => {
  const res = transcribe([N(0, 0.2, 60, 0.3), N(3, 0.1, 64, 0.25)]);
  assert.equal(res.notes.length, 0);
});

test('fitSax: una melodía en Re mayor pasa a Mi♭ (Do en el saxo alto) dentro de su registro', () => {
  const d = [62, 64, 66, 67, 69, 71, 73, 74, 69, 66, 62].map((m) => ({ midi: m + 12, d: 1 }));
  const f = fitSax(d);
  assert.equal(f.key, 'Eb');
  assert.equal(f.written, 'C');
  assert.equal(((f.shift % 12) + 12) % 12, 1); // un semitono arriba
  for (const n of f.notes) assert.ok(n.midi + 9 >= 60 && n.midi + 9 <= 86, `escrita ${n.midi + 9}`);
  assert.match(f.from, /Re mayor/);
  assert.match(f.to, /Mi♭ mayor/);
});

test('transcribe con inst saxo devuelve notas reales en tono de saxo alto', () => {
  const pc = getPiece('oda');
  const r = parseAbc(pc);
  const beat = 60 / pc.bpm;
  const raw = [];
  r.melody.forEach((evs, bar) => evs.forEach(([t, d, m]) => { raw[raw.length] = N(0.2 + (bar * 4 + t) * beat, d * beat * 0.9, m, 0.8); }));
  const res = transcribe(raw, { mode: 'solo', inst: 'saxo' });
  assert.ok(['C', 'G', 'F'].includes(res.written), res.written);
  for (const n of res.notes) if (n.midi !== null) assert.ok(n.midi >= 51 && n.midi <= 77);
});

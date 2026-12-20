// Tocar encima de la grabación: reloj de golpes reales, partitura sin simplificar, tono cerca del original y trozo de audio.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { beatClock, quantizeOnBeats, transcribeSong, fitSax, simplifyNotes } from '../../app/js/music/transcribe.js';
import { clipRange } from '../../app/js/app/homeserver.js';
import { notesToAbc, parseAbc } from '../../app/js/music/abc.js';

const N = (s, d, m, a = 0.8) => ({ s, d, m, a });
const grid = (n, ibi, t0 = 0) => Array.from({ length: n }, (_, k) => +(t0 + k * ibi).toFixed(4));

test('beatClock: segundos ↔ pulsos siguiendo golpes que se aceleran, y fuera de ellos al ritmo del borde', () => {
  const beats = [1, 1.6, 2.2, 2.7, 3.2]; // 100 bpm y luego 120 bpm
  const c = beatClock(beats);
  assert.equal(c.toBeat(1.6), 1);
  assert.ok(Math.abs(c.toBeat(2.95) - 3.5) < 1e-9);
  assert.ok(Math.abs(c.toTime(3.5) - 2.95) < 1e-9);
  assert.ok(Math.abs(c.toBeat(0.4) + 1) < 1e-9); // antes del primero: 0,6 s por pulso
  assert.ok(Math.abs(c.toTime(5) - 3.7) < 1e-9); // después del último: 0,5 s por pulso
  for (const t of [0.2, 1.3, 2.45, 3.1, 4]) assert.ok(Math.abs(c.toTime(c.toBeat(t)) - t) < 1e-9);
});

test('quantizeOnBeats: semicorcheas reales sin quitar notas, la nota que más suena y repetidas con su ataque', () => {
  const ibi = 60 / 112; // como «Dichavate»
  const beats = grid(16, ibi, 0.3);
  const s16 = ibi / 4;
  // compás 1: Do Do Re Mi en semicorcheas (repite Do), luego una negra Sol; con un pellizco corto de Fa dentro de la negra
  const mel = [N(0.3, s16 * 0.9, 60), N(0.3 + s16, s16 * 0.9, 60), N(0.3 + 2 * s16, s16 * 0.9, 62), N(0.3 + 3 * s16, s16 * 0.9, 64),
    N(0.3 + ibi, ibi * 0.45, 67), N(0.3 + ibi * 1.45, 0.04, 65), N(0.3 + ibi * 1.5, ibi * 0.45, 67)];
  const q = quantizeOnBeats(mel, beats);
  assert.equal(q.origin, 0);
  assert.deepEqual(q.notes.map((n) => [n.midi, n.d]), [[60, 0.25], [60, 0.25], [62, 0.25], [64, 0.25], [67, 0.5], [67, 0.5]]);
  assert.ok(Math.abs(q.beatTimes[0] - 0.3) < 1e-3 && Math.abs(q.beatTimes[4] - (0.3 + 4 * ibi)) < 1e-3);
  assert.equal(q.beatTimes.length, 5); // un compás entero
});

test('quantizeOnBeats: el compás empieza en la primera nota aunque llegue un poco tarde, y un hueco de una casilla no es silencio', () => {
  const beats = grid(12, 0.5, 0);
  const mel = [N(1.06, 0.36, 67), N(1.5, 0.36, 69), N(2.0, 0.45, 71)]; // tras el 69 queda un hueco de una casilla
  const q = quantizeOnBeats(mel, beats);
  assert.equal(q.origin, 2);
  assert.deepEqual(q.notes.map((n) => n.midi), [67, 69, 71]);
  assert.equal(q.notes.reduce((a, n) => a + n.d, 0), 3);
  // un hueco de dos casillas sí es silencio (corchea)
  const q2 = quantizeOnBeats([N(1.06, 0.36, 67), N(1.5, 0.2, 69), N(2.0, 0.45, 71)], beats);
  assert.deepEqual(q2.notes.map((n) => n.midi), [67, 69, null, 71]);
});

test('fitSax con maxShift: nunca mueve más de lo permitido y, si da igual, no mueve', () => {
  const mel = [61, 63, 65, 66, 68, 70, 72, 73].map((m) => ({ midi: m, d: 1 })); // Do♯ mayor
  const free = fitSax(mel);
  const near = fitSax(mel, { maxShift: 3, shiftCost: 0.2 });
  assert.ok(Math.abs(near.keyShift) <= 3);
  assert.equal(near.keyShift, 0); // Do♯ real = Si♭ escrito: tan fácil como moverla, así que se queda
  assert.equal(near.written, 'Bb');
  assert.ok(Math.abs(free.keyShift) <= 6);
});

test('transcribeSong: canción a 112 bpm con sílabas rápidas → partitura a su ritmo, con sus golpes y escribible', () => {
  const ibi = 60 / 112, s16 = ibi / 4;
  const beats = grid(40, ibi, -1);
  const scale = [62, 64, 66, 67, 69, 71, 73, 74]; // Re mayor
  const raw = [];
  for (let k = 0; k < 64; k++) raw[raw.length] = N(1 + k * s16 * 2, s16 * 1.8, scale[(k * 3) % 8]);
  const r = transcribeSong(raw, beats, { inst: 'saxo' });
  assert.equal(r.bpm, 112);
  assert.ok(r.notes.filter((n) => n.midi !== null).length >= 60, 'no simplifica: casi todas las sílabas');
  assert.ok(Math.abs(r.keyShift) <= 3);
  const total = r.notes.reduce((a, n) => a + n.d, 0);
  assert.equal(r.beatTimes.length, Math.ceil(total / 4) * 4 + 1);
  for (let k = 1; k < r.beatTimes.length; k++) assert.ok(Math.abs(r.beatTimes[k] - r.beatTimes[k - 1] - ibi) < 2e-3);
  const piece = { title: 't', meter: '4/4', unit: '1/8', key: r.key, bpm: r.bpm, abc: notesToAbc(r.notes, { meter: 4, key: r.key }) };
  parseAbc(piece); // se puede escribir y leer con semicorcheas
});

test('transcribeSong sin golpes o sin melodía devuelve vacío', () => {
  assert.equal(transcribeSong([N(0, 0.3, 60)], grid(10, 0.5)).notes.length, 0);
  assert.equal(transcribeSong([N(0, 0.3, 60), N(1, 0.3, 62), N(2, 0.3, 64), N(3, 0.3, 65)], [0, 0.5]).notes.length, 0);
});

test('clipRange: un compás antes de la primera nota (sin bajar de 0) hasta un segundo después del final', () => {
  assert.deepEqual(clipRange(grid(9, 0.5, 30)), { start: 28, dur: 7 });
  assert.deepEqual(clipRange(grid(9, 0.5, 1)), { start: 0, dur: 6 });
});

// ---------------------------------------------------------------- versión fácil
const at = (ns) => { let p = 0; const a = []; for (const n of ns) { if (n.midi !== null) a[a.length] = p; p += n.d; } return a; };
const len = (ns) => ns.reduce((a, n) => a + n.d, 0);

test('simplifyNotes: sin semicorcheas, misma duración total y todas las notas que caen en el golpe', () => {
  // compás 1: semicorcheas La La Si La | corchea Do, corchea Re | negra Mi | dos semicorcheas Fa Sol y corchea La
  // compás 2: Re en el golpe 1 (negra), La repetida a contratiempo (corchea + corchea), La de nuevo en el golpe 3, silencio
  const q = 0.25;
  const full = [
    { midi: 69, d: q }, { midi: 69, d: q }, { midi: 71, d: q }, { midi: 69, d: q },
    { midi: 72, d: 0.5 }, { midi: 74, d: 0.5 }, { midi: 76, d: 1 }, { midi: 77, d: q }, { midi: 79, d: q }, { midi: 81, d: 0.5 },
    { midi: 74, d: 1 }, { midi: 69, d: 0.5 }, { midi: 69, d: 0.5 }, { midi: 69, d: 1 }, { midi: null, d: 1 },
  ];
  const easy = simplifyNotes(full);
  assert.equal(len(easy), len(full), 'la misma duración: sigue cuadrando con la grabación');
  assert.ok(easy.every((n) => Math.abs(n.d * 2 - Math.round(n.d * 2)) < 1e-9 && n.d >= 0.5), 'nada más corto que una corchea');
  const a = at(easy);
  assert.ok(a.every((p) => Math.abs(p * 2 - Math.round(p * 2)) < 1e-9), 'cada nota empieza en una corchea');
  for (const p of at(full).filter((x) => Number.isInteger(x))) assert.ok(a.includes(p), `la nota del golpe ${p} sigue`);
  assert.ok(easy.filter((n) => n.midi !== null).length < full.filter((n) => n.midi !== null).length, 'menos notas');
  // la La repetida a contratiempo (pulso 5,5) se junta con la anterior; la del golpe 6 se vuelve a tocar
  assert.ok(!a.includes(5.5) && a.includes(6), JSON.stringify(a));
  assert.deepEqual(easy.slice(0, 2), [{ midi: 69, d: 0.5 }, { midi: 71, d: 0.5 }], 'en cada corchea, la nota que más suena');
});

test('simplifyNotes: una partitura que ya va en corcheas no cambia; y la versión fácil se escribe en ABC con los mismos compases', () => {
  const ok = [{ midi: 67, d: 0.5 }, { midi: 69, d: 0.5 }, { midi: 71, d: 1 }, { midi: null, d: 1 }, { midi: 72, d: 1 }, { midi: 74, d: 2 }, { midi: 72, d: 2 }];
  assert.deepEqual(simplifyNotes(ok), ok);
  const busy = Array.from({ length: 32 }, (_, k) => ({ midi: 60 + (k % 5), d: 0.25 }));
  const easy = simplifyNotes(busy);
  assert.equal(easy.length, 16);
  const pa = parseAbc({ abc: notesToAbc(busy, { meter: 4, key: 'C' }), meter: '4/4', unit: '1/8', key: 'C' });
  const pb = parseAbc({ abc: notesToAbc(easy, { meter: 4, key: 'C' }), meter: '4/4', unit: '1/8', key: 'C' });
  assert.equal(pb.bars.length, pa.bars.length, 'los mismos compases');
});

test('simplifyNotes: si la canción acaba a mitad de corchea, la última nota no queda en semicorchea', () => {
  const full = [{ midi: 60, d: 0.25 }, { midi: 62, d: 0.25 }, { midi: 64, d: 1 }, { midi: 65, d: 0.25 }, { midi: 67, d: 0.25 }, { midi: 69, d: 0.25 }];
  const easy = simplifyNotes(full);
  assert.equal(easy.reduce((a, n) => a + n.d, 0), 2.25);
  assert.ok(easy.every((n) => n.d >= 0.5), JSON.stringify(easy));
});

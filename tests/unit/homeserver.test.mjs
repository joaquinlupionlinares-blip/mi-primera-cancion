// «El ordenador de casa»: emparejar, recortar notas y elegir el trozo con más canto.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decodePair, sliceNotes, bestWindow, sungIn } from '../../app/js/app/homeserver.js';

const code = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const KEY = 'aB3_xY-9'.repeat(5);

test('decodePair acepta el enlace del QR y el código suelto', () => {
  const c = code({ u: 'https://casa.ejemplo.ts.net:10000/', k: KEY });
  assert.deepEqual(decodePair(`https://x.github.io/mi-primera-cancion/#emparejar=${c}`), { u: 'https://casa.ejemplo.ts.net:10000', k: KEY, code: c });
  assert.deepEqual(decodePair(c), { u: 'https://casa.ejemplo.ts.net:10000', k: KEY, code: c });
  assert.equal(decodePair(code({ u: 'http://127.0.0.1:8795', k: KEY })).u, 'http://127.0.0.1:8795');
});

test('decodePair rechaza http remoto, claves raras y basura', () => {
  assert.equal(decodePair(code({ u: 'http://casa.ejemplo.net', k: KEY })), null);
  assert.equal(decodePair(code({ u: 'javascript:alert(1)', k: KEY })), null);
  assert.equal(decodePair(code({ u: 'https://user:pw@casa.ejemplo.net', k: KEY })), null);
  assert.equal(decodePair(code({ u: 'https://casa.ejemplo.net', k: 'corta' })), null);
  assert.equal(decodePair(code({ u: 'https://casa.ejemplo.net', k: '<script>'.repeat(5) })), null);
  assert.equal(decodePair('hola'), null);
  assert.equal(decodePair(''), null);
  assert.equal(decodePair('#emparejar=@@@'), null);
});

test('sliceNotes recorta y cuenta el tiempo desde el principio del trozo', () => {
  const n = [{ s: 1, d: 1, m: 60, a: 0.5 }, { s: 10, d: 4, m: 62, a: 0.5 }, { s: 13, d: 1, m: 64, a: 0.5 }, { s: 20, d: 1, m: 65, a: 0.5 }];
  assert.deepEqual(sliceNotes(n, 10, 5), [{ s: 0, d: 4, m: 62, a: 0.5 }, { s: 3, d: 1, m: 64, a: 0.5 }]);
  assert.deepEqual(sliceNotes(n, 12, 5).map((x) => x.d), [1]);
  assert.equal(sungIn(n, 0, 100), 7);
});

test('bestWindow elige el trozo con más canto', () => {
  // intro sin voz, estrofa floja, estribillo denso entre 60 y 90 s
  const n = [];
  for (let s = 20; s < 50; s += 2) n.push({ s, d: 0.5, m: 64, a: 0.5 });
  for (let s = 60; s < 90; s += 0.5) n.push({ s, d: 0.45, m: 67, a: 0.5 });
  assert.equal(bestWindow(n, 180, 30), 60);
  assert.equal(bestWindow([], 20, 30), 0);
  // a igualdad de canto, empieza donde empieza la voz (no 20 s antes)
  const solo = [];
  for (let s = 40; s < 50; s += 0.6) solo.push({ s: +s.toFixed(2), d: 0.5, m: 67, a: 0.5 });
  assert.equal(bestWindow(solo, 95, 30), 40);
});

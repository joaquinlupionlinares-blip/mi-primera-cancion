// Buscador de canciones del repertorio y de «Mis melodías».
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { norm, searchPieces } from '../../app/js/app/search.js';
import { PIECES } from '../../app/js/music/repertoire.js';

test('norm quita tildes, mayúsculas y signos', () => {
  assert.equal(norm('¡Canción  Ñoña!'), 'cancion nona');
  assert.equal(norm('Estrellita, ¿dónde estás?'), 'estrellita donde estas');
  assert.equal(norm(null), '');
});

test('busca sin tildes ni mayúsculas y pone primero lo que empieza igual', () => {
  const list = [
    { title: 'Canción de cuna', origin: 'Brahms' },
    { title: 'Mi canción', origin: 'Mía' },
    { title: 'El himno', origin: 'Canción popular' },
  ];
  assert.deepEqual(searchPieces(list, 'CANCION').map((p) => p.title), ['Canción de cuna', 'Mi canción', 'El himno']);
  assert.deepEqual(searchPieces(list, 'brahms cuna').map((p) => p.title), ['Canción de cuna']);
  assert.deepEqual(searchPieces(list, 'zzz'), []);
  assert.deepEqual(searchPieces(list, '   '), []);
});

test('encuentra piezas reales del repertorio por título y por origen', () => {
  const t = (q) => searchPieces(PIECES, q).map((p) => p.id);
  assert.ok(t('estrellita').length >= 1);
  assert.ok(searchPieces(PIECES, 'estrellita')[0].title.startsWith('Estrellita'));
  assert.ok(t('frere jacques').length >= 1, 'por el nombre original, sin tilde');
  assert.ok(t('luces de colores').length >= 1);
});

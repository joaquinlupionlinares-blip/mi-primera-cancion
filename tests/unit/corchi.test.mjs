// Corchi: qué entiende de lo que oye el reconocedor, y que cada respuesta tiene su frase grabada.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { entender, gramatica } from '../../app/js/app/corchi.js';

const R = JSON.parse(readFileSync(new URL('../../app/corchi/intenciones.json', import.meta.url), 'utf8'));
const FR = JSON.parse(readFileSync(new URL('../../tools/voz/frases.json', import.meta.url), 'utf8'));
const IDS = new Set(FR.frases.map((f) => f.id));

test('lo que oyó el reconocedor en la tablet (voz de niña imitada) se entiende bien', () => {
  // textos tal cual los devolvió Vosk en la Galaxy Tab A8 (21-12-2026)
  assert.equal(entender('corcho cómo afina saxo', R), 'afinar');
  assert.equal(entender('corcho quiero ensayar', R), 'ensayar');
  assert.equal(entender('corcho dónde están mis canciones', R), 'mias');
  assert.equal(entender('corcho cómo busco una canción', R), 'buscar');
  assert.equal(entender('corcho', R), 'llamada');
  assert.equal(entender('hola mamá que hay de comer', R), null);
});

test('más preguntas: cada una a lo suyo, en el orden que manda', () => {
  const casos = {
    'corcho cómo saco la partitura de una canción': 'sacar',
    'corcho quiero crear una canción': 'crear',
    'corcho quiero tocar una canción': 'canciones',
    'corcho cómo me grabo': 'grabar',
    'corcho es muy difícil': 'facil',
    'corcho qué es el atril': 'atril',
    'corcho vamos al inicio': 'inicio',
    'corcho cómo se toca esta nota': 'digitacion',
    'corcho más despacio': 'lento',
    'corcho repite': 'repetir',
    'corcho calla': 'callar',
    'hola corcho': 'hola',
    'corcho qué puedes hacer': 'ayuda',
    // formas que diría una niña (todas están en el vocabulario del modelo)
    'corcho enséñame a afinar el saxo': 'afinar',
    'corcho quiero practicar': 'ensayar',
    'corcho cómo grabas': 'grabar',
    'corcho explícame': 'ayuda',
    'corcho qué tocas': 'canciones',
    'corcho gracias': 'gracias',
    'corcho cómo lo he hecho': 'comolohice',
    'corcho [unk] [unk]': 'llamada',
    'corcho mamá': 'no_entiendo',
  };
  for (const [t, id] of Object.entries(casos)) assert.equal(entender(t, R), id, t);
});

test('después de contestar, «vamos» vale sin decir su nombre; si no está atenta, no', () => {
  assert.equal(entender('vamos', R, true), 'llevame');
  assert.equal(entender('sí', R, true), 'llevame');
  assert.equal(entender('vamos', R, false), null);
  assert.equal(entender('qué bonito suena', R, true), null); // atenta, pero no ha dicho nada que entienda: callada
});

test('cada intención tiene respuesta grabada (y la de nombre cuando toca)', () => {
  const handled = new Set(['callar', 'repetir', 'llamada', 'hola', 'gracias', 'ayuda', 'no_entiendo', 'comolohice', 'inicio', 'llevame']);
  for (const it of R.intenciones) {
    if (handled.has(it.id)) continue;
    assert.ok(IDS.has('r_' + it.id), 'falta la frase r_' + it.id);
  }
  for (const id of ['corchi_vale', 'corchi_llamada', 'corchi_hola', 'corchi_gracias', 'corchi_ayuda', 'corchi_no_entiendo', 'corchi_nohice', 'corchi_vamos']) assert.ok(IDS.has(id), id);
  // la presentación dice cómo llamarla
  assert.match(FR.frases.find((f) => f.id === 'hola_primera').txt, /Corchi/);
});

test('el reconocedor solo busca palabras de las reglas, y «Corchi» se oye como «corcho»', () => {
  const g = gramatica(R);
  assert.ok(g.includes('corcho') && g.includes('[unk]') && g.includes('afinar'));
  assert.equal(new Set(g).size, g.length);
  assert.ok(!g.includes('corchi')); // no está en el vocabulario del modelo: el reconocedor lo ignoraría
});

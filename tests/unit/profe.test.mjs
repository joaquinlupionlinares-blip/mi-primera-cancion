// La profe: qué consejo da con lo medido, saludo según la hora, y que toda frase que usa la app existe.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { feedbackIds, noteKey, greetingId } from '../../app/js/app/profe.js';
import { NOTE_NAMES } from '../../app/js/music/theory.js';

const FR = JSON.parse(readFileSync(new URL('../../tools/voz/frases.json', import.meta.url), 'utf8'));
const IDS = new Set(FR.frases.map((f) => f.id));
for (const nota of Object.keys(FR.notas.nombres)) for (const t of Object.keys(FR.notas.plantillas)) IDS.add(`${t}_${noteKey(nota)}`);
const notas = (n, extra = {}) => Array.from({ length: n }, (_, k) => ({ name: 'Sol', cents: [], wrongs: 0, ms: 1200, ...extra, ...(extra.at?.[k] || {}) }));

test('afinación: bajita o alta según la mediana de lo medido, con su consejo de cada instrumento', () => {
  const baja = notas(10, { cents: [-30, -25, -22] });
  assert.deepEqual(feedbackIds(baja, { inst: 'saxo' }), ['nota_baja_saxo']);
  const alta = notas(10, { cents: [25, 30, 21] });
  assert.deepEqual(feedbackIds(alta, { inst: 'flauta' }), ['nota_alta_flauta']);
  const bien = notas(10, { cents: [-5, 4, 2] });
  assert.deepEqual(feedbackIds(bien, { inst: 'saxo' }), []);
  // con pocas medidas no se atreve a decir nada
  assert.deepEqual(feedbackIds(notas(3, { cents: [-40, -40] }), { inst: 'saxo' }), []);
});

test('la nota que más ha costado, o «más fácil» si ha ido muy mal y existe', () => {
  const n = notas(8); n[3] = { name: 'Fa♯', cents: [], wrongs: 4, ms: 3000 };
  assert.deepEqual(feedbackIds(n, { stars: 2 }), ['dura_Fas']);
  assert.deepEqual(feedbackIds(n, { stars: 1, hasEasy: true, isEasy: false }), ['fallos_muchos']);
  assert.deepEqual(feedbackIds(n, { stars: 1, hasEasy: true, isEasy: true }), ['dura_Fas']);
});

test('si duda mucho entre notas, le propone practicar ese trozo despacio', () => {
  const n = notas(10); n[2].ms = 6000; n[5].ms = 7000; n[7].ms = 5000;
  assert.deepEqual(feedbackIds(n, { stars: 3 }), ['dudas']);
});

test('saludo según la hora del día', () => {
  const at = (h) => greetingId(new Date(2026, 11, 21, h));
  assert.equal(at(9), 'hola_manana');
  assert.equal(at(17), 'hola_tarde');
  assert.equal(at(22), 'hola_noche');
  assert.equal(at(3), 'hola_noche');
});

test('toda nota que puede salir en la partitura tiene sus frases (busca, así suena, la que más costó)', () => {
  const vistas = new Set([...NOTE_NAMES, 'Do♯', 'Re♭', 'Re♯', 'Mi♭', 'Fa♯', 'Sol♭', 'Sol♯', 'La♭', 'La♯', 'Si♭']);
  for (const n of vistas) for (const t of ['mal', 'suena', 'dura']) assert.ok(IDS.has(`${t}_${noteKey(n)}`), `${t}_${noteKey(n)}`);
});

test('toda frase que nombra la app existe en frases.json (y la de nombre, también sin nombre)', () => {
  const src = readFileSync(new URL('../../app/js/main.js', import.meta.url), 'utf8');
  const usados = new Set([...src.matchAll(/'((?:guia|hola|fin|afin|hito|racha|animo|prep|nota|c|pista|musica|espera|sacar|voz|repetida|mitad|grabada|creada|fallos|dudas)(?:_[A-Za-z0-9]+)*)'/g)].map((m) => m[1]).filter((id) => id.includes('_') || ['mitad', 'grabada', 'creada', 'dudas', 'repetida'].includes(id)));
  const prefijos = ['nota_baja_', 'nota_alta_', 'afin_baja_', 'afin_alta_', 'prep_', 'mal_', 'suena_', 'dura_'];
  const faltan = [...usados].filter((id) => !IDS.has(id) && !prefijos.includes(id + '_') && !prefijos.some((p) => id === p.slice(0, -1)));
  assert.deepEqual(faltan, []);
  for (const f of FR.frases) if (f.con) assert.ok(f.con.includes('{N}') && f.txt && !f.txt.includes('{N}'), f.id);
  assert.ok(usados.size > 40, `usados ${usados.size}`);
});

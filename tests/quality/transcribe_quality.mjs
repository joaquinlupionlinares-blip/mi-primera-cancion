// Acierto de «Sacar la partitura» sobre el banco de tests/fixtures/transcribe (ver transcribe_render.mjs).
// Mide: notas de la melodía encontradas (en segundos), tempo, y la partitura final (en tiempos).
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transcribe, cleanNotes, extractMelody } from '../../app/js/music/transcribe.js';
import { melodyScore, scoreScore } from './transcribe_quality_lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIR = join(ROOT, 'tests', 'fixtures', 'transcribe');

const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.json')).sort() : [];
if (!files.length) { console.log('Sin banco: ejecuta antes node tests/quality/transcribe_render.mjs'); process.exit(1); }
const rows = [];
for (const f of files) {
  const c = JSON.parse(readFileSync(join(DIR, f), 'utf8'));
  const mel = extractMelody(cleanNotes(c.raw), { mode: c.mode });
  const m = melodyScore(c.truth, mel);
  const res = transcribe(c.raw, { mode: c.mode, meter: c.meter });
  const s = scoreScore(c.truth, res, c.bpm);
  const tempoOk = Math.abs(res.bpm / c.bpm - 1) < 0.03;
  rows[rows.length] = { name: f.replace('.json', ''), ...c, m, res, s, tempoOk };
}
const pct = (x) => `${Math.round(x * 100)} %`;
const lines = [
  '# «Sacar la partitura»: acierto sobre canciones de melodía conocida',
  '',
  'Generado por `node tests/quality/transcribe_quality.mjs` a partir del banco de `tests/quality/transcribe_render.mjs`.',
  'Cada canción es una pieza de la app renderizada con sus propios instrumentos: **mezcla** = base completa (batería, bajo, piano, cuerdas…) con la melodía en violín encima; **solo** = solo la melodía.',
  'Es un banco **sintético**: no hay voz cantada ni producción de una canción real.',
  '',
  '| Canción | Tipo | Notas de la melodía halladas (nota exacta / en otra octava) | Notas inventadas | Tempo real → detectado | Partitura final: acierto (F1) | Compás bien colocado |',
  '|---|---|---|---|---|---|---|',
];
for (const r of rows) {
  const offOk = r.s.off % r.meter === 0;
  lines[lines.length] = `| ${r.piece} (${r.base}) | ${r.mode === 'mix' ? 'mezcla' : 'solo'} | ${pct(r.m.recall)} / ${pct(r.m.recallPc)} | ${pct(1 - r.m.precisionPc)} | ${r.bpm} → ${r.res.bpm}${r.tempoOk ? ' ✓' : r.s.scale !== 1 ? (r.s.scale === 2 ? ' (doble)' : ' (mitad)') : ' ✗'} | ${pct(r.s.f1)} | ${offOk ? 'sí' : `no (${r.s.off} tiempos)`} |`;
}
const avg = (k, mode) => { const xs = rows.filter((r) => r.mode === mode).map(k); return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; };
lines.push('', '**Media**');
for (const mode of ['mix', 'solo']) {
  const n = rows.filter((r) => r.mode === mode).length;
  if (!n) continue;
  lines.push(`- ${mode === 'mix' ? 'Mezcla' : 'Solo'} (${n}): melodía hallada ${pct(avg((r) => r.m.recallPc, mode))}, partitura final ${pct(avg((r) => r.s.f1, mode))}, tempo exacto en ${rows.filter((r) => r.mode === mode && r.tempoOk).length}/${n}.`);
}
const ms = rows.map((r) => r.ms / 1000 / r.seconds);
lines.push('', `Tiempo de cálculo en este ordenador (Chromium sin gráfica, ${rows[0].backend}): ${(Math.min(...ms)).toFixed(1)}–${(Math.max(...ms)).toFixed(1)} s por cada segundo de audio. En un móvil depende de su gráfica: **sin medir**.`);
const md = lines.join('\n') + '\n';
if (process.argv.includes('--write')) writeFileSync(join(ROOT, 'docs', 'pruebas', 'sacar_partitura.md'), md);
console.log(md);

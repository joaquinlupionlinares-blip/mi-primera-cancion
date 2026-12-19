// Puntúa la línea melódica que saca la app (cleanNotes + extractMelody) contra la nota cantada anotada en MIR-1K.
// Necesita raw/mir1k_notas.json (tests/quality/separar_voz_mir1k.py) y raw/mir1k/MIR-1K/PitchLabel.
// Uso: node tests/quality/separar_voz_mir1k.mjs [--write]
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cleanNotes, extractMelody } from '../../app/js/music/transcribe.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const data = JSON.parse(readFileSync(join(ROOT, 'raw', 'mir1k_notas.json'), 'utf8'));
const CONDS = [
  ['mix', 'mix', 'A · Canción entera (música + voz)'],
  ['sep', 'solo', 'B · Voz separada con Demucs (lo que hace el servidor)'],
  ['clean', 'solo', 'C · Voz original limpia (lo mejor posible)'],
];

function score(melody, truth) {
  let voiced = 0, recalled = 0, rpa = 0, rca = 0, ok = 0, fa = 0, unv = 0;
  truth.forEach((p, i) => {
    const t = 0.02 * (i + 1);
    const n = melody.find((x) => x.s <= t && t < x.s + x.d);
    const est = n ? n.m : 0;
    if (p > 0) {
      voiced++;
      if (est) {
        recalled++;
        const d = Math.abs(est - p);
        if (d <= 0.5) { rpa++; ok++; }
        const c = d % 12;
        if (Math.min(c, 12 - c) <= 0.5) rca++;
      }
    } else {
      unv++;
      if (est) fa++; else ok++;
    }
  });
  return { voiced, recalled, rpa, rca, ok, fa, unv, total: truth.length };
}

const tot = Object.fromEntries(CONDS.map(([k]) => [k, { voiced: 0, recalled: 0, rpa: 0, rca: 0, ok: 0, fa: 0, unv: 0, total: 0 }]));
const perClip = Object.fromEntries(CONDS.map(([k]) => [k, []]));
const clips = Object.keys(data).sort();
for (const c of clips) {
  const truth = readFileSync(join(ROOT, 'raw', 'mir1k', 'MIR-1K', 'PitchLabel', `${c}.pv`), 'utf8').trim().split(/\s+/).map(Number);
  for (const [k, mode] of CONDS) {
    const mel = extractMelody(cleanNotes(data[c][k]), { mode });
    const s = score(mel, truth);
    for (const f in s) tot[k][f] += s[f];
    perClip[k].push(s.voiced ? s.rpa / s.voiced : 0);
  }
}
const pct = (a, b) => `${Math.round((100 * a) / Math.max(1, b))} %`;
const median = (xs) => { const a = xs.slice().sort((x, y) => x - y); return a[Math.floor(a.length / 2)]; };
const better = perClip.sep.filter((v, i) => v > perClip.mix[i] + 0.05).length;
const worse = perClip.sep.filter((v, i) => v < perClip.mix[i] - 0.05).length;
const secs = clips.reduce((a, c) => a + data[c].seconds, 0);
let md = `# ¿Separar la voz ayuda a sacar la melodía?

Banco: **MIR-1K** (karaoke pop chino; voz y música en pistas separadas, nota cantada anotada cada 20 ms; uso de investigación, no se publica).
${clips.length} fragmentos repartidos por todo el banco (${Math.round(secs / 60)} min), mezclados a partes iguales como una canción normal.
Mismo detector que el servidor (Basic Pitch) y misma línea melódica que la app (\`cleanNotes\` + \`extractMelody\`).

| Qué se escucha | Nota exacta mientras se canta | Nota sin contar octava | Momentos de canto con alguna nota | Notas puestas donde no se canta | Acierto global | Mediana por fragmento |
|---|---|---|---|---|---|---|
`;
for (const [k, , label] of CONDS) {
  const t = tot[k];
  md += `| ${label} | **${pct(t.rpa, t.voiced)}** | ${pct(t.rca, t.voiced)} | ${pct(t.recalled, t.voiced)} | ${pct(t.fa, t.unv)} | ${pct(t.ok, t.total)} | ${pct(median(perClip[k]), 1)} |\n`;
}
md += `\nCon la voz separada, ${better} de ${clips.length} fragmentos salen claramente mejor que con la canción entera y ${worse} peor (diferencia de más de 5 puntos en «nota exacta»).\n`;
md += `\n«Nota exacta» es la métrica habitual (MIREX: a menos de medio tono). Es acierto **momento a momento**, antes de pasar a partitura; la partitura luego redondea ritmos y quita notas sueltas.\n`;
if (process.argv.includes('--write')) writeFileSync(join(ROOT, 'docs', 'pruebas', 'separar_voz.md'), md);
console.log(md);

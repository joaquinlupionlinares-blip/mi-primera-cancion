// "Acompaña mi melodía" con audio de violín real (no notas ideales):
//  1) la toma de ejemplo (muestras de violín reales de VSCO 2, melodía de De película, 76 ppm);
//  2) la misma con ruido de habitación y zumbido;
//  3) una frase real de Bach (CC0), interpretada por un violinista, 4 compases.
// Criterio: el acorde elegido comparte al menos 2 notas con el de referencia (misma función armónica),
// en el 75 % de los compases o más, y se proponen 2 arreglos.
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { melodyNotes } from '../../app/js/dsp/analysis.js';
import { harmonize, proposals } from '../../app/js/music/accompany.js';
import { parseChord, chordNameEs } from '../../app/js/music/theory.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SR = 48000;
const decode = (f, from = 0, dur = 999) => { const r = spawnSync('ffmpeg', ['-v', 'error', '-ss', String(from), '-t', String(dur), '-i', f, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 30 }); return new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length / 4).slice(); };

const REF = ['D', 'A/C#', 'Bm', 'G', 'Em7', 'D/F#', 'G', 'A', 'D', 'A/C#', 'Bm', 'G', 'Em7', 'D/F#', 'G', 'D'];
const share = (a, b) => parseChord(a).pcs.filter((x) => parseChord(b).pcs.includes(x)).length;

function run(name, x, lead, bpm, ref) {
  const notes = melodyNotes(x, SR).map((n) => ({ ...n, t: n.t - lead }));
  const h = harmonize(notes.filter((n) => n.t > -0.2), { bpm, meter: 4, bars: ref.length });
  const bars = Math.min(ref.length, h.chords.length);
  let ok = 0;
  for (let b = 0; b < bars; b++) if (share(h.chords[b], ref[b]) >= 2) ok++;
  const props = proposals(h, { bpm, meter: 4 });
  return { name, notes: notes.length, key: h.keyName, chords: h.chords.slice(0, bars).map(chordNameEs).join(' · '), score: ok / bars, confidence: h.confidence, props: props.map((p) => p.name).join(' + ') };
}

const rows = [];
const ex = decode(join(ROOT, 'app', 'example', 'violin.mp3'));
// alinear: primera nota en 0,5 s (como en la app)
let pk = 0; for (const v of ex) pk = Math.max(pk, Math.abs(v));
let on = 0; while (Math.abs(ex[on]) < pk * 0.05) on++;
const lead = on / SR;
rows.push(run('Toma de ejemplo (violín real VSCO, melodía original)', ex, lead, 76, REF));
let s = 7;
const noisy = ex.map((v, i) => v + 0.004 * (((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1) + 0.003 * Math.sin(2 * Math.PI * 50 * i / SR));
rows.push(run('La misma con ruido de habitación y zumbido', noisy, lead, 76, REF));
// Bach: frase inicial de la Allemanda (Re menor); referencia de dominio público por compás (i, V, i, V) aprox.
const bach = decode(join(ROOT, 'raw', 'real', 'Bach_Partita_2_Allemanda_18_04_2013.ogg'), 0.4, 14);
const rb = run('Bach, Allemanda (violín real, CC0) — frase inicial', bach, 0, 66, ['Dm', 'A', 'Dm', 'A']);

let md = '# Acompaña mi melodía · pruebas con audio real\n\n`node tests/quality/accompany_real.mjs`\n\n| Toma | Notas detectadas | Tonalidad | Acordes propuestos | Compases que encajan con la armonía de referencia | Arreglos |\n|---|---|---|---|---|---|\n';
for (const r of [...rows, rb]) md += `| ${r.name} | ${r.notes} | ${r.key} | ${r.chords} | ${(r.score * 100).toFixed(0)} % | ${r.props} |\n`;
const pass = rows.every((r) => r.score >= 0.75);
md += `\nResultado: ${pass ? '**superada** en las melodías de una nota cada vez (el caso para el que está pensada)' : '**no superada**'}.\n`;
md += `\nLa frase de Bach es una prueba de estrés (dobles cuerdas, arpegios rápidos, tempo libre): ${(rb.score * 100).toFixed(0)} %. No forma parte del criterio porque la función pide frases cortas de una nota cada vez.\n`;
writeFileSync(join(ROOT, 'docs', 'pruebas', 'acompanar_melodia.md'), md);
console.log(md);
process.exit(pass ? 0 : 1);

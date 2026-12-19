// «Sacar la partitura» con grabaciones reales de dominio público (banda de la Fuerza Aérea de EE. UU.,
// Wikimedia Commons): voz solista con banda pop y coro. Se compara el ORDEN de las notas sacadas con la
// melodía conocida (de la app), en cualquier tonalidad, porque el arreglo cambia ritmo y tono.
// Uso: node tests/quality/transcribe_real.mjs [--write]   (necesita raw/real, ver docs/RECURSOS_Y_LICENCIAS.md)
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '../../tools/serve.mjs';
import { transcribe } from '../../app/js/music/transcribe.js';
import { getPiece } from '../../app/js/music/repertoire.js';
import { parseAbc } from '../../app/js/music/abc.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const CACHE = join(ROOT, 'tests', 'fixtures', 'transcribe_real');
mkdirSync(CACHE, { recursive: true });
const CASES = [
  { name: 'adornad_coro', file: 'usaf_deck_the_halls.mp3', piece: 'adornad', what: 'Deck the Halls · Singing Sergeants (coro a cuatro voces con piano)' },
  { name: 'nochepaz_pop', file: 'usaf_silent_night_starlifter.mp3', piece: 'nochepaz', what: 'Silent Night · Starlifter (voz solista con banda pop)' },
  // la misma canción con la voz separada por Demucs en el servidor (server/separar.py → raw/real/voz/)
  { name: 'adornad_coro_voz', file: 'voz/usaf_deck_the_halls.wav', piece: 'adornad', mode: 'solo', what: 'Deck the Halls · solo la voz separada (coro)' },
  { name: 'nochepaz_pop_voz', file: 'voz/usaf_silent_night_starlifter.wav', piece: 'nochepaz', mode: 'solo', what: 'Silent Night · solo la voz separada' },
];

// ---------------------------------------------------------------- notas detectadas (se guardan para no repetir)
const todo = CASES.filter((c) => !existsSync(join(CACHE, c.name + '.json')));
if (todo.length) {
  const port = 41992;
  const srv = await serve(port);
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.route('**/__raw/*', (route) => route.fulfill({ body: readFileSync(join(ROOT, 'raw', 'real', decodeURIComponent(route.request().url().split('/__raw/')[1]))), contentType: route.request().url().endsWith('.wav') ? 'audio/wav' : 'audio/mpeg' }));
  await p.goto(`http://127.0.0.1:${port}/`);
  for (const c of todo) {
    if (!existsSync(join(ROOT, 'raw', 'real', c.file))) { console.log(`Falta raw/real/${c.file}`); continue; }
    const r = await p.evaluate(async (file) => {
      const { monoSlice, detectNotes, modelBackend } = await import('/js/app/transcriber.js');
      const ac = new OfflineAudioContext(1, 1, 44100);
      const buf = await ac.decodeAudioData(await (await fetch('/__raw/' + encodeURIComponent(file))).arrayBuffer());
      const { data, sr } = monoSlice(buf);
      const t0 = performance.now();
      const raw = await detectNotes(data, sr);
      return { seconds: buf.duration, ms: Math.round(performance.now() - t0), backend: modelBackend(), raw };
    }, c.file);
    writeFileSync(join(CACHE, c.name + '.json'), JSON.stringify(r));
    console.log(`${c.name}: ${r.raw.length} notas en ${r.seconds.toFixed(0)} s de audio (${(r.ms / 1000).toFixed(0)} s de cálculo)`);
  }
  await b.close();
  srv.close();
}

// ---------------------------------------------------------------- comparación por orden de notas
const collapse = (ms) => ms.filter((m, i) => i === 0 || m !== ms[i - 1]);
/** Alineamiento local (Smith-Waterman) de nombres de nota, probando las 12 tonalidades. */
export function align(got, ref) {
  let best = { score: 0, hits: 0, span: 0 };
  for (let t = 0; t < 12; t++) {
    const g = got.map((m) => (m + t) % 12), r = ref.map((m) => m % 12);
    const H = Array.from({ length: g.length + 1 }, () => new Array(r.length + 1).fill(null).map(() => ({ s: 0, hits: 0, span: 0 })));
    for (let i = 1; i <= g.length; i++) for (let j = 1; j <= r.length; j++) {
      const m = g[i - 1] === r[j - 1];
      const d = H[i - 1][j - 1], u = H[i - 1][j], l = H[i][j - 1];
      const opts = [
        { s: d.s + (m ? 2 : -1), hits: d.hits + (m ? 1 : 0), span: d.span + 1 },
        { s: u.s - 1, hits: u.hits, span: u.span + 1 },
        { s: l.s - 1, hits: l.hits, span: l.span },
        { s: 0, hits: 0, span: 0 },
      ];
      const o = opts.reduce((a, b) => (b.s > a.s ? b : a));
      H[i][j] = o;
      if (o.s > best.score) best = { score: o.s, hits: o.hits, span: o.span, t };
    }
  }
  return best;
}
const shuffle = (xs, seed) => { const a = xs.slice(); let s = seed; for (let i = a.length - 1; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const lines = [
  '# «Sacar la partitura» con grabaciones reales',
  '',
  'Grabaciones de dominio público (obras del Gobierno de EE. UU., en Wikimedia Commons), no se publican con la app.',
  'Se pasa la canción a partitura en trozos de 30 s, como haría la app, y se compara el **orden de las notas** con la melodía conocida en cualquier tonalidad (alineamiento local; las notas repetidas cuentan una vez).',
  'Columna «al azar»: lo mismo con las notas sacadas desordenadas, para saber cuánto se acertaría por casualidad.',
  '',
  '| Grabación | Trozo de 30 s | Notas seguidas de la melodía reconocidas | Acierto dentro de ese tramo | Al azar | Tempo sacado |',
  '|---|---|---|---|---|---|',
];
for (const c of CASES) {
  const f = join(CACHE, c.name + '.json');
  if (!existsSync(f)) continue;
  const r = JSON.parse(readFileSync(f, 'utf8'));
  const pc = getPiece(c.piece);
  const ref = collapse(parseAbc(pc).bars.flatMap((b) => b.notes).filter((n) => !n.rest && !n.tiedFrom).map((n) => n.midi));
  const refTwice = [...ref, ...ref];
  const win = 30, step = 15;
  const res = [];
  for (let s = 0; s + 10 < r.seconds; s += step) {
    const raw = r.raw.filter((n) => n.s >= s && n.s < s + win).map((n) => ({ ...n, s: n.s - s, d: Math.min(n.d, s + win - n.s) }));
    const tr = transcribe(raw, { mode: c.mode || 'mix' });
    const got = collapse(tr.notes.filter((n) => n.midi !== null).map((n) => n.midi));
    if (got.length < 4) continue;
    const a = align(got, refTwice);
    const rnd = [1, 2, 3].map((k) => align(shuffle(got, 7 + k), refTwice).hits).reduce((x, y) => x + y, 0) / 3;
    res[res.length] = { s, ...a, rnd, bpm: tr.bpm, n: got.length };
  }
  res.sort((x, y) => y.hits - x.hits);
  const med = res[Math.floor(res.length / 2)];
  for (const [label, x] of [['mejor', res[0]], ['mediana', med]]) {
    if (!x) continue;
    lines[lines.length] = `| ${c.what} | ${label}: ${x.s}–${x.s + win} s | ${x.hits} | ${Math.round((100 * x.hits) / Math.max(1, x.span))} % | ${x.rnd.toFixed(1)} | ${x.bpm} |`;
  }
  console.log(c.name, res.slice(0, 5).map((x) => `${x.s}s hits ${x.hits}/${x.span} rnd ${x.rnd.toFixed(1)} bpm ${x.bpm}`).join(' · '));
}
const md = lines.join('\n') + '\n';
if (process.argv.includes('--write')) writeFileSync(join(ROOT, 'docs', 'pruebas', 'sacar_partitura_real.md'), md);
console.log(md);

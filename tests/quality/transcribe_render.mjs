// Banco de «Sacar la partitura»: canciones de melodía conocida, renderizadas con la propia app
// (base + melodía, o solo melodía), pasan por Basic Pitch en Chromium. Guarda las notas detectadas
// y la melodía real en tests/fixtures/transcribe/ para medir el acierto sin repetir el modelo.
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '../../tools/serve.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'tests', 'fixtures', 'transcribe');
mkdirSync(OUT, { recursive: true });

// [pieza, base, modo]: 'mix' = base completa + melodía, 'solo' = solo la melodía
export const CASES = [
  ['estrellita', 'pop', 'mix'], ['corderito', 'latina', 'mix'], ['oda', 'pelicula', 'mix'],
  ['luces', 'pop', 'mix'], ['aventura', 'pelicula', 'mix'], ['robots', 'pop', 'mix'],
  ['playa', 'latina', 'mix'], ['cascabel', 'acustica', 'mix'], ['juanito', 'acustica', 'mix'],
  ['nuevomundo', 'tranquilo', 'mix'], ['tesoro', 'pelicula', 'mix'], ['superpoder', 'pop', 'mix'],
  ['oda', 'pelicula', 'solo'], ['luces', 'pop', 'solo'], ['tesoro', 'pelicula', 'solo'], ['cascabel', 'acustica', 'solo'],
];

const port = 41991;
const srv = await serve(port);
const b = await chromium.launch();
const p = await b.newPage();
p.on('pageerror', (e) => console.log('[error]', e.message));
await p.goto(`http://127.0.0.1:${port}/`);
const only = process.argv[2];
for (const [id, base, mode] of CASES) {
  const name = `${id}_${base}_${mode}`;
  if (only && !name.includes(only)) continue;
  const r = await p.evaluate(async ({ id, base, mode }) => {
    const { getPiece } = await import('/js/music/repertoire.js');
    const { parseAbc } = await import('/js/music/abc.js');
    const { createSong } = await import('/js/song/song.js');
    const { getStyle } = await import('/js/music/styles.js');
    const { renderSong } = await import('/js/audio/render.js');
    const { SampleBank } = await import('/js/audio/sampler.js');
    const { monoSlice, detectNotes, modelBackend } = await import('/js/app/transcriber.js');
    const pc = getPiece(id);
    const r = parseAbc(pc);
    const custom = { from: base, chords: r.chords, bpm: pc.bpm, meter: r.meter, key: { tonic: r.key.tonicPc, minor: r.key.minor }, name: pc.title, melody: r.melody, pieceId: pc.id };
    const st = getStyle('custom:' + base, custom);
    const parts = mode === 'mix' ? [...st.on.filter((x) => x !== 'guia'), 'guia'] : ['guia'];
    const song = createSong({ custom, parts, bpm: pc.bpm, meter: r.meter });
    song.bars = r.chords.length;
    window.__bank = window.__bank || new SampleBank(await (await fetch('/samples/manifest.json')).json(), '/samples/');
    const buf = await renderSong(song, window.__bank, async () => null, { sampleRate: 44100 });
    const { data, sr } = monoSlice(buf);
    const t0 = performance.now();
    const raw = await detectNotes(data, sr);
    const ms = performance.now() - t0;
    const beat = 60 / pc.bpm;
    const truth = r.melody.flatMap((evs, bar) => evs.map(([t, d, m]) => ({ s: 0.05 + (bar * r.meter + t) * beat, d: d * beat, m, b: bar * r.meter + t, db: d })));
    return { piece: id, base, mode, bpm: pc.bpm, meter: r.meter, key: pc.key, seconds: buf.duration, ms: Math.round(ms), backend: modelBackend(), raw, truth };
  }, { id, base, mode });
  writeFileSync(join(OUT, `${name}.json`), JSON.stringify(r));
  console.log(`${name}: ${r.raw.length} notas detectadas, ${r.truth.length} reales, ${r.seconds.toFixed(1)} s de audio en ${(r.ms / 1000).toFixed(1)} s (${r.backend})`);
}
await b.close();
srv.close();

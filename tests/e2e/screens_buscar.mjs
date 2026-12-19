// Capturas del buscador y de las pantallas simplificadas (perfil Pixel 7) en test-results/buscar/.
// Un servidor de imitación (127.0.0.1:41998) hace de «ordenador de casa» para la búsqueda en YouTube.
import { chromium, devices } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import { serve } from '../../tools/serve.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'test-results', 'buscar');
mkdirSync(OUT, { recursive: true });
const srv = await serve(41875);
const KEY = 'clave-de-prueba-' + 'z'.repeat(24);
const casa = createServer((q, r) => {
  const h = { 'Access-Control-Allow-Origin': q.headers.origin || '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Content-Type': 'application/json' };
  if (q.method === 'OPTIONS') { r.writeHead(204, h); r.end(); return; }
  if (q.headers.authorization !== `Bearer ${KEY}` || !q.url.startsWith('/api/buscar?')) { r.writeHead(404, h); r.end('{}'); return; }
  r.writeHead(200, h);
  r.end(JSON.stringify({ resultados: [
    { id: 'AAAAAAAAAAA', titulo: 'Canción de ejemplo (vídeo oficial)', canal: 'Canal de ejemplo', segundos: 214 },
    { id: 'BBBBBBBBBBB', titulo: 'Canción de ejemplo · letra', canal: 'Otro canal', segundos: 209 },
    { id: 'CCCCCCCCCCC', titulo: 'Canción de ejemplo en directo', canal: 'Canal de ejemplo', segundos: 251 },
  ] }));
}).listen(41998, '127.0.0.1');

const b = await chromium.launch();
const ctx = await b.newContext({ ...devices['Pixel 7'] });
const p = await ctx.newPage();
let n = 0;
const shot = async (name, full = true) => { await p.waitForTimeout(450); await p.screenshot({ path: join(OUT, `${String(++n).padStart(2, '0')}_${name}.png`), fullPage: full }); };
const act = (a, id) => p.click(id ? `[data-act="${a}"][data-id="${id}"]` : `[data-act="${a}"]`);

await p.goto('http://127.0.0.1:41875/');
await p.waitForSelector('[data-act=go-buscar]'); await shot('portada', false);
await act('go-buscar'); await shot('buscador_vacio', false);
await p.type('#rep-q', 'estre', { delay: 30 }); await shot('buscando_estre', false);
await p.fill('#rep-q', 'Canción de ejemplo'); await shot('no_esta');
await act('rep-clear'); await act('go-sacar'); await shot('sacar_elegir');
await p.click('.tr-more > summary'); await p.click('.tr-info > summary'); await shot('sacar_mas_formas');
await p.goto('http://127.0.0.1:41875/'); await act('go-canciones'); await p.waitForSelector('#songlist .card'); await shot('mis_canciones', false);
// llega un enlace de YouTube y el móvil aún no está conectado
await p.goto(`http://127.0.0.1:41875/?${new URLSearchParams({ sx: 'Gisela - ¡Suéltalo! https://youtu.be/AAAAAAAAAAA' })}`);
await p.waitForSelector('.tr-pair-card'); await shot('enlace_sin_conectar');
await p.goto('http://127.0.0.1:41875/'); await act('go-buscar'); await p.fill('#rep-q', 'Canción de ejemplo'); await act('rep-web');
await p.waitForSelector('.tr-pair-card'); await shot('buscar_sin_conectar', false);
// con el ordenador de casa conectado
await p.evaluate((k) => window.__mpc.db.setMeta('servidor', { u: 'http://127.0.0.1:41998', k }), KEY);
await p.goto('http://127.0.0.1:41875/');
await act('go-buscar'); await p.fill('#rep-q', 'Canción de ejemplo'); await shot('no_esta_con_casa');
await act('rep-web'); await p.waitForSelector('[data-act=rep-web-pick]'); await shot('resultados_youtube');
await p.goto('http://127.0.0.1:41875/'); await act('go-repertorio'); await act('go-sacar'); await shot('sacar_con_casa');
await b.close(); casa.close(); srv.close();
console.log(`${n} capturas en ${OUT}`);

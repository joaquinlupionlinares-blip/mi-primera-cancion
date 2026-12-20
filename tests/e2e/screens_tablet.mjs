// Capturas en tablet (Galaxy Tab S4, vertical y horizontal) en test-results/tablet/<carpeta>/.
// Uso: node tests/e2e/screens_tablet.mjs [carpeta]   (por defecto «ahora»)
import { chromium, devices } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '../../tools/serve.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'test-results', 'tablet', process.argv[2] || 'ahora');
mkdirSync(OUT, { recursive: true });
const srv = await serve(41879);
const fake = join(ROOT, 'tests', 'fixtures', 'sax_take.wav');
const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${fake}`, '--autoplay-policy=no-user-gesture-required'] });
for (const [tag, dev] of [['v', 'Galaxy Tab S4'], ['h', 'Galaxy Tab S4 landscape']]) {
  const ctx = await b.newContext({ ...devices[dev], permissions: ['microphone'] });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  let n = 0;
  const shot = async (name, full = false) => { await p.waitForTimeout(500); await p.screenshot({ path: join(OUT, `${tag}${String(++n).padStart(2, '0')}_${name}.png`), fullPage: full }); };
  const act = (a, id) => p.click(id ? `[data-act="${a}"][data-id="${id}"]` : `[data-act="${a}"]`);
  const has = (sel) => p.locator(sel).count().then((c) => c > 0);
  await p.goto('http://127.0.0.1:41879/');
  await p.waitForTimeout(800);
  if (await has('[data-act="hello-ok"]')) { await shot('bienvenida'); await p.fill('#hello-name', 'Lucía'); await act('hello-ok'); }
  await shot('portada');
  await act('go-repertorio'); await p.waitForSelector('.piece-card'); await shot('repertorio');
  await act('open-piece', 'luces'); await p.waitForSelector('#score svg'); await shot('pieza');
  if (await has('[data-act="atril"]')) {
    await act('atril'); await p.waitForSelector('.atril #atril-score svg'); await shot('atril_preparado');
    await act('atril-go', 'tempo'); await p.waitForTimeout(2500); await shot('atril_cuenta');
    await p.waitForTimeout(9000); await shot('atril_tocando');
    await act('atril-stop'); await p.waitForTimeout(400);
    await act('atril-go', 'espera');
    await p.waitForTimeout(600);
    if (await has('.modal [data-ok]')) await p.click('.modal [data-ok]');
    await p.waitForFunction(() => window.__mpc.AT.state === 'play', null, { timeout: 15000 });
    // simula que toca: cada nota buena suena 200 ms y luego un silencio corto
    const tocar = (n) => p.evaluate(async (n) => {
      const M = window.__mpc;
      M.AT.sim = true;
      for (let k = 0; k < n && M.AT.f && !M.AT.f.done; k++) {
        const m = M.AT.f.current.midi;
        for (let t = 0; t < 14; t++) { M.atrilFeed({ midi: m + 0.1, rms: 0.2, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
        for (let t = 0; t < 4; t++) { M.atrilFeed({ midi: null, rms: 0, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
      }
    }, n);
    await tocar(5); await shot('atril_te_espero');
    await tocar(999); await p.waitForTimeout(1600); await shot('atril_fiesta');
    await act('atril-exit');
  }
  await act('back'); await p.waitForTimeout(300); await act('back'); await p.waitForTimeout(300);
  await p.evaluate(() => window.__mpc.A['go-afinador']());
  await p.waitForTimeout(3000); await shot('afinador');
  console.log(tag, 'errores JS:', errors.length ? errors.join(' | ') : 'ninguno');
  await ctx.close();
}
await b.close();
srv.close();
console.log('capturas en', OUT);

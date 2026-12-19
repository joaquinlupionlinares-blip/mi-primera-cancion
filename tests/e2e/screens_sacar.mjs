// Capturas de «Sacar la partitura» (perfil Pixel 7) en test-results/sacar/.
// Usa la Estrellita sintética que genera `node tests/e2e/run.mjs sacar` (test-results/estrellita_prueba.wav).
import { chromium, devices } from 'playwright';
import { mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '../../tools/serve.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'test-results', 'sacar');
const wav = join(ROOT, 'test-results', 'estrellita_prueba.wav');
if (!existsSync(wav)) { console.log('Falta test-results/estrellita_prueba.wav: ejecuta antes node tests/e2e/run.mjs sacar'); process.exit(1); }
mkdirSync(OUT, { recursive: true });
const srv = await serve(41874);
const fake = join(ROOT, 'tests', 'fixtures', 'violin_take.wav');
const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${fake}`, '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ ...devices['Pixel 7'], permissions: ['microphone'] });
const p = await ctx.newPage();
let n = 0;
const shot = async (name, full = true) => { await p.waitForTimeout(400); await p.screenshot({ path: join(OUT, `${String(++n).padStart(2, '0')}_${name}.png`), fullPage: full }); };
const act = (a, id) => p.click(id ? `[data-act="${a}"][data-id="${id}"]` : `[data-act="${a}"]`);

await p.goto('http://127.0.0.1:41874/');
await act('go-repertorio'); await p.waitForSelector('.tr-banner'); await shot('repertorio_con_aviso', false);
await act('go-sacar'); await shot('elegir_como');
await act('tr-start', 'canto');
const ok = await p.waitForSelector('[data-ok]', { timeout: 4000 }).then(() => true, () => false);
if (ok) await p.click('[data-ok]');
await p.waitForFunction(() => window.__mpc.S.tr?.step === 'mic'); await p.waitForTimeout(3000); await shot('cantando', false);
await act('tr-stop'); await p.waitForFunction(() => window.__mpc.S.tr?.step === 'trim'); await shot('trozo_de_mi_voz');
await act('tr-reset');
await p.setInputFiles('#tr-input', wav); await p.waitForFunction(() => window.__mpc.S.tr?.step === 'trim'); await shot('trozo_de_archivo');
await act('tr-go'); await p.waitForTimeout(1500); await shot('escuchando', false);
await p.waitForFunction(() => window.__mpc.S.screen === 'editor' && !!document.querySelector('#score svg'), null, { timeout: 180000 }); await shot('borrador');
const pos = await p.evaluate(() => { const el = [...document.querySelectorAll('#score .abcjs-note')][4]; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
await p.mouse.click(pos.x, pos.y); await p.waitForTimeout(400); await shot('nota_elegida', false);
await p.click('details.more summary'); await shot('ajustes_borrador');
// compartir desde Spotify (Android) y pegar un enlace (iPhone)
const SPOT = 'https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=prueba';
await p.goto(`http://127.0.0.1:41874/?${new URLSearchParams({ st: '', sx: `Listen to Flowers by Miley Cyrus on Spotify ${SPOT}` })}`);
await p.waitForSelector('.tr-song'); await shot('compartida_desde_spotify');
await act('tr-start', 'canto'); await p.waitForFunction(() => window.__mpc.S.tr?.step === 'mic'); await p.waitForTimeout(2500); await shot('cantando_con_spotify', false);
await act('tr-stop'); await p.waitForFunction(() => window.__mpc.S.tr?.step === 'trim');
await act('tr-go'); await p.waitForFunction(() => window.__mpc.S.screen === 'editor' && !!document.querySelector('#score svg'), null, { timeout: 180000 }); await shot('borrador_con_nombre', false);
await act('ed-save'); await p.waitForFunction(() => window.__mpc.S.screen === 'pieza' && !!document.querySelector('#score svg'), null, { timeout: 15000 }); await shot('pieza_con_original', false);
await p.goto('http://127.0.0.1:41874/'); await act('go-repertorio'); await act('go-sacar');
await act('tr-paste'); await p.waitForSelector('#tr-link'); await shot('pegar_enlace');
await p.fill('#tr-link', 'https://music.youtube.com/watch?v=prueba123'); await act('tr-link-use'); await p.waitForSelector('.tr-song'); await shot('pegado_youtube_music');
await srv.close(); await b.close();
console.log(`${n} capturas en ${OUT}`);

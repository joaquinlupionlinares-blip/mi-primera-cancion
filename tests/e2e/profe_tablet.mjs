// La profe en la tablet de verdad (Chrome de Android por USB), con la versión de este ordenador.
// Abre UNA pestaña nueva en http://localhost:41878 (otro origen: no toca la app instalada de la niña ni sus datos),
// comprueba que suena la voz y que las frases con nombre llegan de un servidor de prueba con la clave real
// (la clave se lee del archivo y no se muestra). Al acabar cierra esa pestaña y quita los reenvíos de puertos.
// Requisitos: tablet autorizada (adb devices → device) y desbloqueada. Uso: node tests/e2e/profe_tablet.mjs
import { chromium } from 'playwright';
import { execFileSync, spawn } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '../../tools/serve.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'test-results', 'profe_tablet');
mkdirSync(OUT, { recursive: true });
const ADB = join(process.env.LOCALAPPDATA, 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const adb = (...a) => execFileSync(ADB, a, { encoding: 'utf8' }).trim();
const APP_PORT = 41878, VOZ_PORT = 41993, CDP_PORT = 9333;
const KEY = readFileSync(join(ROOT, 'server', 'datos', 'clave.txt'), 'utf8').trim();
const rows = [];
const rec = (name, ok, detail = '') => { rows.push({ name, ok, detail }); console.log(`${ok ? '✔' : '✘'} ${name}${detail ? ' — ' + detail : ''}`); };

if (!/\tdevice$/m.test(adb('devices'))) { console.log('La tablet no está autorizada o no está conectada (adb devices).'); process.exit(2); }
const srv = await serve(APP_PORT);
// servidor de prueba con las frases con nombre de verdad (mismo código que el servidor de casa, otro puerto)
const voz = spawn(join(ROOT, 'server', '.venv', 'Scripts', 'python.exe'), ['-c', `
import servidor
from http.server import ThreadingHTTPServer
servidor.ORIGINS.add("http://localhost:${APP_PORT}")
ThreadingHTTPServer(("127.0.0.1", ${VOZ_PORT}), servidor.Api).serve_forever()`], { cwd: join(ROOT, 'server'), stdio: 'ignore' });
adb('shell', 'svc', 'power', 'stayon', 'usb');
adb('shell', 'input', 'keyevent', 'KEYCODE_WAKEUP');
adb('shell', 'input', 'swipe', '600', '1700', '600', '400', '300');
adb('reverse', `tcp:${APP_PORT}`, `tcp:${APP_PORT}`);
adb('reverse', `tcp:${VOZ_PORT}`, `tcp:${VOZ_PORT}`);
adb('forward', `tcp:${CDP_PORT}`, 'localabstract:chrome_devtools_remote');
let page = null, b = null;
try {
  await new Promise((r) => setTimeout(r, 1500));
  b = await chromium.connectOverCDP(`http://127.0.0.1:${CDP_PORT}`);
  const ctx = b.contexts()[0];
  page = await ctx.newPage();
  await page.goto(`http://localhost:${APP_PORT}/`);
  await page.waitForSelector('.home-big', { timeout: 30000 });
  // preparar este origen de prueba: nombre, emparejado con el servidor de prueba, y la profe como la primera vez
  await page.evaluate(async ({ u, k }) => {
    const db = window.__mpc.db;
    await db.setMeta('kid', { name: 'Brianna', stars: {} });
    await db.setMeta('servidor', { u, k });
    await db.setMeta('profeVisto', null);
    await db.setMeta('micExplained', true);
  }, { u: `http://localhost:${VOZ_PORT}`, k: KEY });
  await page.reload();
  await page.waitForSelector('.home-big', { timeout: 30000 });
  const ix = await page.evaluate(async () => { for (let i = 0; i < 50 && !Object.keys(window.__mpc.profe.dur).length; i++) await new Promise((r) => setTimeout(r, 200)); return { n: Object.keys(window.__mpc.profe.dur).length, on: window.__mpc.profe.on }; });
  rec('La app de este ordenador carga en la tablet con las frases de la profe', ix.n >= 140 && ix.on, JSON.stringify(ix));
  // frases con nombre desde el servidor de prueba
  const sync = await page.evaluate(async () => { const r = await window.__mpc.profeSync(); return { ...r, ok2: window.__mpc.profe.namedOk() }; }).catch((e) => ({ err: e.message }));
  rec('Las frases con su nombre llegan del ordenador de casa (con la clave) y se guardan en la tablet', sync.ok && sync.n >= 10 && sync.ok2, JSON.stringify(sync));
  // primer toque (Chrome no deja sonar nada antes) → saludo con su nombre
  await page.tap('.hero-text');
  const greet = await page.evaluate(async () => {
    const P = window.__mpc.profe;
    for (let i = 0; i < 40 && !P.cur; i++) await new Promise((r) => setTimeout(r, 100));
    const el = P.cur?.el;
    await new Promise((r) => setTimeout(r, 1500));
    return { id: P.cur?.id, blob: String(el?.src || '').startsWith('blob:'), playing: !!el && !el.paused && el.currentTime > 0.5, t: el?.currentTime };
  });
  rec('Al primer toque la profe saluda por su nombre y el audio suena de verdad en la tablet (reproduciéndose)', !!greet.id && greet.blob && greet.playing, JSON.stringify(greet));
  await page.screenshot({ path: join(OUT, '01_portada.png') });
  // afinador con el micrófono de la tablet (sin pedir que toque nada: solo que abre y explica)
  await page.evaluate(() => window.__mpc.profe.stop());
  await page.tap('[data-act="go-afinador"]');
  const afin = await page.evaluate(async () => { const P = window.__mpc.profe; for (let i = 0; i < 60 && P.cur?.id !== 'guia_afinador'; i++) await new Promise((r) => setTimeout(r, 100)); await new Promise((r) => setTimeout(r, 1200)); return { id: P.cur?.id, playing: !!P.cur && !P.cur.el.paused, screen: window.__mpc.S.screen }; });
  rec('Afinador: abre a la primera y la profe lo explica (la primera vez)', afin.screen === 'afinador' && afin.id === 'guia_afinador' && afin.playing, JSON.stringify(afin));
  await page.screenshot({ path: join(OUT, '02_afinador.png') });
  await page.evaluate(() => window.__mpc.profe.stop());
} catch (e) {
  rec('Recorrido', false, e.message.split('\n')[0]);
} finally {
  if (page) await page.close().catch(() => {}); // solo la pestaña que se abrió
  // no se llama a b.close(): con connectOverCDP podría cerrar el Chrome de la tablet; basta con salir
  try { adb('forward', '--remove', `tcp:${CDP_PORT}`); adb('reverse', '--remove', `tcp:${APP_PORT}`); adb('reverse', '--remove', `tcp:${VOZ_PORT}`); adb('shell', 'svc', 'power', 'stayon', 'false'); } catch { /* tablet desconectada */ }
  voz.kill(); srv.close();
}
const ok = rows.filter((r) => r.ok).length;
console.log(`\n${ok}/${rows.length}`);
process.exit(ok === rows.length ? 0 : 1);

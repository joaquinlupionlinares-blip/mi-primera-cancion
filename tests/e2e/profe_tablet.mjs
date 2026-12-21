// La profe en la tablet de verdad (Chrome de Android por USB), con la versión de este ordenador.
// Abre UNA pestaña nueva en http://localhost:41878 (otro origen: no toca la app instalada de la niña ni sus datos),
// comprueba que suena la voz y que las frases con nombre llegan de un servidor de prueba con la clave real
// (la clave se lee del archivo y no se muestra). Al acabar cierra esa pestaña y quita los reenvíos de puertos.
// Requisitos: tablet autorizada (adb devices → device) y desbloqueada. Uso: node tests/e2e/profe_tablet.mjs
// Sin Playwright: connectOverCDP espera a TODAS las pestañas del Chrome de Android y se queda colgado si alguna
// está congelada en segundo plano. Aquí se habla el protocolo de depuración solo con la pestaña que se abre.
import { execFileSync, spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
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
// el nombre de la niña no va en el repositorio: se lee del índice privado de sus frases (server/datos/voz/<nombre>/)
const VOZ = join(ROOT, 'server', 'datos', 'voz');
const NOMBRE = (existsSync(VOZ) ? readdirSync(VOZ) : []).map((d) => join(VOZ, d, 'indice.json')).filter(existsSync)
  .map((f) => JSON.parse(readFileSync(f, 'utf8')).nombre).find(Boolean);
if (!NOMBRE) { console.log('No hay frases con nombre en server/datos/voz (genera con tools/voz/generar.py --nombre).'); process.exit(2); }
const rows = [];
const rec = (name, ok, detail = '') => { rows.push({ name, ok, detail }); console.log(`${ok ? '✔' : '✘'} ${name}${detail ? ' — ' + detail : ''}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// cliente mínimo del protocolo de depuración de Chrome para UNA pestaña
async function cdpWs(url) {
  const ws = new WebSocket(url);
  await new Promise((ok, ko) => { ws.onopen = ok; ws.onerror = () => ko(new Error('no conecta con ' + url)); });
  let n = 0; const wait = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { const w = wait.get(d.id); wait.delete(d.id); d.error ? w.ko(new Error(d.error.message)) : w.ok(d.result); } };
  const send = (method, params = {}) => new Promise((ok, ko) => { const id = ++n; wait.set(id, { ok, ko }); ws.send(JSON.stringify({ id, method, params })); setTimeout(() => wait.has(id) && (wait.delete(id), ko(new Error(method + ': sin respuesta'))), 60000); });
  return { send, close: () => ws.close() };
}
async function openTab(base, url) {
  // El Chrome de Android no deja abrir pestañas con /json/new, y Target.createTarget la abre oculta (sin dibujar,
  // no recibe toques). Se abre como un enlace normal de Android, que crea una pestaña visible, y se busca por su dirección.
  const wsBase = base.replace(/^http/, 'ws');
  const br = await cdpWs(`${wsBase}/devtools/browser`);
  const mark = `${url}?prueba=${Date.now()}`;
  adb('shell', 'am', 'start', '-a', 'android.intent.action.VIEW', '-d', mark, '-p', 'com.android.chrome', '--ez', 'create_new_tab', 'true');
  let targetId = null;
  for (let i = 0; i < 40 && !targetId; i++) {
    await sleep(250);
    const list = await (await fetch(`${base}/json/list`)).json();
    targetId = list.find((x) => x.type === 'page' && x.url.startsWith(mark))?.id;
  }
  if (!targetId) throw new Error('no se abrió la pestaña de prueba');
  const t = { id: targetId };
  const c = await cdpWs(`${wsBase}/devtools/page/${targetId}`);
  await c.send('Runtime.enable');
  await c.send('Page.bringToFront').catch(() => {});
  const page = {
    id: t.id,
    async evaluate(fn, arg) {
      const r = await c.send('Runtime.evaluate', { expression: `(${fn})(${arg === undefined ? '' : JSON.stringify(arg)})`, awaitPromise: true, returnByValue: true, userGesture: false });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    },
    async waitForSelector(sel, { timeout = 30000 } = {}) {
      const t0 = Date.now();
      while (Date.now() - t0 < timeout) { if (await page.evaluate((s) => !!document.querySelector(s), sel).catch(() => false)) return; await sleep(250); }
      throw new Error('no aparece ' + sel);
    },
    async reload() { await c.send('Page.reload'); await sleep(1500); },
    // un toque de verdad (cuenta como gesto de la usuaria: deja sonar el audio)
    async tap(sel) {
      const p = await page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
      await page.tapAt(p);
    },
    async tapAt(p) {
      await c.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', clickCount: 1 });
      await c.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', clickCount: 1 });
    },
    async screenshot({ path }) { const r = await c.send('Page.captureScreenshot', { format: 'png' }); writeFileSync(path, Buffer.from(r.data, 'base64')); },
    async close() { c.close(); await br.send('Target.closeTarget', { targetId: t.id }).catch(() => {}); br.close(); },
  };
  return page;
}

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
// Chrome delante: con Chrome en segundo plano sus pestañas están congeladas y la conexión no termina
adb('shell', 'am', 'start', '-n', 'com.android.chrome/com.google.android.apps.chrome.Main');
adb('forward', `tcp:${CDP_PORT}`, 'localabstract:chrome_devtools_remote');
let page = null;
try {
  await sleep(3000);
  page = await openTab(`http://127.0.0.1:${CDP_PORT}`, `http://localhost:${APP_PORT}/`);
  await page.waitForSelector('.home-big', { timeout: 30000 });
  // preparar este origen de prueba: nombre, emparejado con el servidor de prueba, y la profe como la primera vez
  await page.evaluate(async ({ u, k, nombre }) => {
    const db = window.__mpc.db;
    await db.setMeta('kid', { name: nombre, stars: {} });
    await db.setMeta('servidor', { u, k });
    await db.setMeta('profeVisto', null);
    await db.setMeta('micExplained', true);
  }, { u: `http://localhost:${VOZ_PORT}`, k: KEY, nombre: NOMBRE });
  await page.reload();
  await page.waitForSelector('.home-big', { timeout: 30000 });
  const ix = await page.evaluate(async () => { for (let i = 0; i < 50 && !Object.keys(window.__mpc.profe.dur).length; i++) await new Promise((r) => setTimeout(r, 200)); return { n: Object.keys(window.__mpc.profe.dur).length, on: window.__mpc.profe.on }; });
  rec('La app de este ordenador carga en la tablet con las frases de la profe', ix.n >= 140 && ix.on, JSON.stringify(ix));
  // frases con nombre desde el servidor de prueba
  const sync = await page.evaluate(async () => { const r = await window.__mpc.profeSync(); return { ...r, ok2: window.__mpc.profe.namedOk() }; }).catch((e) => ({ err: e.message }));
  rec('Las frases con su nombre llegan del ordenador de casa (con la clave) y se guardan en la tablet', sync.ok && sync.n >= 10 && sync.ok2, JSON.stringify(sync));
  // primer toque (Chrome no deja sonar nada antes) → saludo con su nombre
  await page.tapAt({ x: 8, y: 8 }); // esquina vacía: tocar el saludo abre «¿Cómo te llamas?»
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
  try { writeFileSync(join(OUT, 'fallo_pantalla.png'), execFileSync(ADB, ['exec-out', 'screencap', '-p'])); } catch { /* sin captura */ }
} finally {
  if (page) await page.close().catch(() => {}); // solo la pestaña que se abrió
  try { adb('forward', '--remove', `tcp:${CDP_PORT}`); adb('reverse', '--remove', `tcp:${APP_PORT}`); adb('reverse', '--remove', `tcp:${VOZ_PORT}`); adb('shell', 'svc', 'power', 'stayon', 'false'); } catch { /* tablet desconectada */ }
  voz.kill(); srv.close();
}
const ok = rows.filter((r) => r.ok).length;
console.log(`\n${ok}/${rows.length}`);
process.exit(ok === rows.length ? 0 : 1);

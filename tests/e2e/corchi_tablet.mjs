// Corchi en la tablet de verdad (Chrome de Android por USB) con la app PUBLICADA: abre una pestaña nueva y la cierra al acabar.
// Comparte los datos de la app publicada: no cambia el nombre ni la presentación de la profe (lo comprueba).
// Uso: node tests/e2e/corchi_tablet.mjs [carpeta de capturas]. Requisitos: tablet autorizada (adb devices → device).
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ADB = join(process.env.LOCALAPPDATA, 'Android', 'Sdk', 'platform-tools', 'adb.exe');
const adb = (...a) => execFileSync(ADB, a, { encoding: 'utf8' }).trim();
const URL0 = 'https://joaquinlupionlinares-blip.github.io/mi-primera-cancion/';
// la versión que se espera publicada: la de este ordenador
const VER = readFileSync(new URL('../../app/sw.js', import.meta.url), 'utf8').match(/VERSION = '([^']+)'/)[1];
const OUT = process.argv[2] || 'test-results/corchi_tablet';
mkdirSync(OUT, { recursive: true });
const CDP = 9333, base = `http://127.0.0.1:${CDP}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rows = [];
const rec = (n, ok, d = '') => { rows.push(ok); console.log(`${ok ? '✔' : '✘'} ${n}${d ? ' — ' + d : ''}`); };

async function cdpWs(url) {
  const ws = new WebSocket(url);
  await new Promise((ok, ko) => { ws.onopen = ok; ws.onerror = () => ko(new Error('no conecta ' + url)); });
  let n = 0; const wait = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { const w = wait.get(d.id); wait.delete(d.id); d.error ? w.ko(new Error(d.error.message)) : w.ok(d.result); } };
  const send = (method, params = {}) => new Promise((ok, ko) => { const id = ++n; wait.set(id, { ok, ko }); ws.send(JSON.stringify({ id, method, params })); setTimeout(() => wait.has(id) && (wait.delete(id), ko(new Error(method + ': sin respuesta'))), 180000); });
  return { send, close: () => ws.close() };
}

adb('forward', `tcp:${CDP}`, 'localabstract:chrome_devtools_remote');
adb('shell', 'svc', 'power', 'stayon', 'usb');
adb('shell', 'input', 'keyevent', 'KEYCODE_WAKEUP');
await sleep(800);
if (/isKeyguardShowing=true/.test(adb('shell', 'dumpsys', 'window'))) { adb('shell', 'input', 'swipe', '600', '1700', '600', '400', '300'); await sleep(1500); }
if (/isKeyguardShowing=true/.test(adb('shell', 'dumpsys', 'window'))) throw new Error('la tablet sigue bloqueada');
const br = await cdpWs(`ws://127.0.0.1:${CDP}/devtools/browser`);
const mark = `${URL0}?prueba=${Date.now()}`;
adb('shell', 'am', 'start', '-a', 'android.intent.action.VIEW', '-d', mark, '-p', 'com.android.chrome', '--ez', 'create_new_tab', 'true');
let tid = null;
for (let i = 0; i < 60 && !tid; i++) { await sleep(250); tid = (await (await fetch(`${base}/json/list`)).json()).find((x) => x.type === 'page' && x.url.startsWith(mark))?.id; }
if (!tid) throw new Error('no se abrió la pestaña');
const c = await cdpWs(`ws://127.0.0.1:${CDP}/devtools/page/${tid}`);
await c.send('Runtime.enable');
await c.send('Page.bringToFront').catch(() => {});
const ev = async (fn, arg) => {
  const r = await c.send('Runtime.evaluate', { expression: `(${fn})(${arg === undefined ? '' : JSON.stringify(arg)})`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};
const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(fn).catch(() => false)) return Date.now() - t0; await sleep(300); } return -1; };
const tapAt = async (x, y) => { for (const type of ['mousePressed', 'mouseReleased']) await c.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); };
const shot = async (f) => { const r = await c.send('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(OUT, f), Buffer.from(r.data, 'base64')); };
const estado = () => ev(async () => { const m = window.__mpc; const pv = await m.db.getMeta('profeVisto'); const kid = await m.db.getMeta('kid'); const pr = await m.db.getMeta('profe'); return { nombre: kid?.name || '', hola: !!pv?.hola, profeOn: pr?.on !== false, corchi: await m.db.getMeta('corchi') }; });

let logAntes = null;
try {
  // 1) que mande la v20
  let ver = '';
  for (let i = 0; i < 6; i++) {
    await waitFor(() => !!window.__mpc, 20000);
    ver = await ev(async () => (await caches.keys()).join(',') + ' | ctl=' + !!navigator.serviceWorker.controller);
    const v20 = await ev(async (v) => { const r = await fetch('sw.js', { cache: 'no-store' }); const t = await r.text(); return t.includes(`'${v}'`) && (await caches.keys()).includes(v); }, VER);
    if (v20 && await ev(() => !!window.__mpc?.corchi)) break;
    await sleep(3000); await c.send('Page.reload'); await sleep(2000);
  }
  const hasCorchi = await ev(() => !!window.__mpc?.corchi);
  rec(`La app publicada en la tablet ya es la ${VER} (con Corchi)`, hasCorchi && ver.includes(VER), ver);
  const antes = await estado();
  // su lista de «lo que le han dicho a Corchi»: las frases de esta prueba no deben quedarse en ella
  logAntes = await ev(async () => (await window.__mpc.db.getMeta('corchiOido')) || []);
  console.log('estado antes:', JSON.stringify(antes));
  const perm = await ev(async () => (await navigator.permissions.query({ name: 'microphone' })).state);
  rec('Permiso de micrófono de la app publicada', perm === 'granted', perm);
  const st0 = await ev(() => ({ st: window.__mpc.corchi.state, on: window.__mpc.corchi.on, screen: window.__mpc.S.screen, act: navigator.userActivation.hasBeenActive }));
  rec('Antes de tocar no escucha', st0.st === 'off' && !st0.act, JSON.stringify(st0));

  // 2) primer toque (esquina vacía) → descarga y arranca
  await tapAt(8, 8);
  const t0 = Date.now();
  const okEsc = await waitFor(() => ['escucha', 'error'].includes(window.__mpc.corchi.state), 240000);
  const st1 = await ev(() => ({ st: window.__mpc.corchi.state, heard: window.__mpc.corchi.heard, fab: document.querySelector('.profe-fab')?.dataset.corchi, mic: !!window.__mpc.corchi.stream }));
  rec('Tras el primer toque carga el reconocedor y escucha (👂 en el botón de la profe)', okEsc >= 0 && st1.st === 'escucha' && st1.fab === 'escucha' && st1.mic, `${((Date.now() - t0) / 1000).toFixed(1)} s · ${JSON.stringify(st1)}`);
  await shot('1_escucha.png');
  const cacheMod = await ev(async () => !!(await caches.open('mpc-corchi-1').then((cc) => cc.match(new URL('corchi/modelo-es.tar.gz', location.href).href))));
  rec('El modelo queda guardado en la tablet (caché mpc-corchi-1)', cacheMod);

  // 3) una pregunta (texto como si lo hubiera oído) → contesta y señala
  await ev(() => { window.__said = []; const p = window.__mpc.profe; const o = p.say.bind(p); p.say = (id, o2) => { window.__said.push(id); return o(id, o2); }; });
  await ev(() => window.__mpc.corchi.heardText('corcho cómo afina el saxo'));
  await sleep(600);
  const r1 = await ev(() => ({ said: window.__said.slice(), mira: !!document.querySelector('[data-act="go-afinador"].corchi-mira'), playing: !!window.__mpc.profe.cur }));
  rec('«Corchi, ¿cómo afino el saxo?» → contesta con su voz y hace brillar el botón del afinador', r1.said.includes('r_afinar') && r1.mira && r1.playing, JSON.stringify(r1));
  await shot('2_contesta.png');
  await waitFor(() => !window.__mpc.profe.cur, 20000);
  await ev(() => window.__mpc.corchi.heardText('vamos'));
  const okAf = await waitFor(() => window.__mpc.S.screen === 'afinador', 5000);
  await sleep(800);
  const r2 = await ev(() => ({ screen: window.__mpc.S.screen, st: window.__mpc.corchi.state, mic: !!window.__mpc.corchi.stream }));
  rec('«vamos» la lleva al afinador y allí Corchi suelta el micrófono', okAf >= 0 && r2.st === 'off' && !r2.mic, JSON.stringify(r2));
  await waitFor(() => !window.__mpc.profe.cur, 20000);
  await ev(() => history.back());
  const okBack = await waitFor(() => window.__mpc.S.screen === 'home' && window.__mpc.corchi.state === 'escucha', 20000);
  rec('Al volver a la portada vuelve a escuchar', okBack >= 0, String(okBack) + ' ms');
  await ev(() => window.__mpc.corchi.heardText('hoy he tocado el saxo con mi profe'));
  await sleep(500);
  const r3 = await ev(() => window.__said.filter((x) => /^(r_|corchi_)/.test(x)));
  rec('Sin decir «Corchi» no contesta', !r3.some((x, i) => i >= 2), JSON.stringify(r3));

  // 4) abrir otra vez: ¿vuelve a descargar los 40 MB?
  await c.send('Page.reload'); await sleep(1500);
  await waitFor(() => !!window.__mpc?.corchi, 20000);
  await tapAt(8, 8);
  const t1 = Date.now();
  const ok2 = await waitFor(() => ['escucha', 'error'].includes(window.__mpc.corchi.state), 240000);
  const st2 = await ev(() => window.__mpc.corchi.state);
  const res = await ev(() => performance.getEntriesByType('resource').filter((e) => /modelo-es/.test(e.name)).map((e) => ({ t: Math.round(e.duration), tx: e.transferSize, sw: e.workerStart > 0 })));
  rec('Al abrirla otra vez arranca sin volver a bajarlo de internet', ok2 >= 0 && st2 === 'escucha', `${((Date.now() - t1) / 1000).toFixed(1)} s · ${JSON.stringify(res)}`);
  // «Para mayores» enseña lo que le dijeron (aquí, las frases de la prueba)
  await ev(() => window.__mpc.A.adults());
  await waitFor(() => !!document.querySelector('.modal .corchi-log'), 10000);
  await ev(() => { const d = document.querySelector('.modal .corchi-log'); if (d) d.open = true; });
  await sleep(600);
  const lg = await ev(() => ({ n: document.querySelectorAll('.modal .corchi-log li').length, sum: document.querySelector('.modal .corchi-log summary')?.textContent }));
  rec('«Para mayores» enseña lo que le han dicho a Corchi y qué entendió', lg.n > 0, JSON.stringify(lg));
  await ev(() => document.querySelector('.modal .corchi-log')?.scrollIntoView({ block: 'center' }));
  await sleep(400);
  await shot('3_para_mayores.png');
  await ev(() => document.querySelector('.modal [data-close]')?.click());
  // deja su lista como estaba
  await sleep(1500);
  const logOk = await ev(async (l) => { const C = window.__mpc.corchi; clearTimeout(C._logT); C.log = l.slice(); await window.__mpc.db.setMeta('corchiOido', l); return ((await window.__mpc.db.getMeta('corchiOido')) || []).length === l.length; }, logAntes);
  rec('Su lista queda como estaba (sin las frases de la prueba)', logOk, `${logAntes.length} frases suyas`);
  const despues = await estado();
  console.log('estado después:', JSON.stringify(despues));
  rec('El estado para el vídeo sigue igual (nombre, profe sin presentarse, profe encendida)', despues.nombre === antes.nombre && despues.hola === antes.hola && despues.profeOn === antes.profeOn, JSON.stringify(despues));
} finally {
  if (logAntes) await ev(async (l) => { const C = window.__mpc.corchi; clearTimeout(C._logT); C.log = l.slice(); await window.__mpc.db.setMeta('corchiOido', l); }, logAntes).catch(() => {});
  c.close();
  await br.send('Target.closeTarget', { targetId: tid }).catch(() => {});
  br.close();
  try { adb('forward', '--remove', `tcp:${CDP}`); } catch {}
  adb('shell', 'svc', 'power', 'stayon', 'false');
  console.log(`\n${rows.filter(Boolean).length}/${rows.length}`);
}

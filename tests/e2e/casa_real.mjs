// La app contra el servidor de verdad de este ordenador (server/servidor.py arrancado en 127.0.0.1:8841).
// Usa un vídeo de dominio público (Starlifter, banda de la Fuerza Aérea de EE. UU.). La clave se lee del archivo y no se muestra.
// Uso: node tests/e2e/casa_real.mjs [URL de YouTube]   · capturas en test-results/casa/
// Con APP_URL=https://…/ usa la app publicada; con SRV_PUBLICO=1, la dirección pública del servidor (server/datos/url_publica.txt).
import { chromium, devices } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '../../tools/serve.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'test-results', 'casa');
mkdirSync(OUT, { recursive: true });
const KEY = readFileSync(join(ROOT, 'server', 'datos', 'clave.txt'), 'utf8').trim();
const VIDEO = process.argv[2] || 'https://www.youtube.com/watch?v=caGafdRv4uU';
const SRV = process.env.SRV_PUBLICO ? readFileSync(join(ROOT, 'server', 'datos', 'url_publica.txt'), 'utf8').trim() : 'http://127.0.0.1:8841';
const code = Buffer.from(JSON.stringify({ u: SRV, k: KEY })).toString('base64url');
const APP = process.env.APP_URL || 'http://127.0.0.1:41876/';
const srv = process.env.APP_URL ? { close() {} } : await serve(41876);
// RELE=ip: obliga a pasar por el relé público de Tailscale (en este ordenador su nombre apunta a sí mismo)
const b = await chromium.launch(process.env.RELE ? { args: [`--host-resolver-rules=MAP ${new URL(SRV).hostname} ${process.env.RELE}`] } : {});
const p = await (await b.newContext({ ...devices['Pixel 7'] })).newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
let n = 0;
const shot = async (name, full = true) => { await p.waitForTimeout(400); await p.screenshot({ path: join(OUT, `${String(++n).padStart(2, '0')}_${name}.png`), fullPage: full }); };
const act = (a, id) => p.click(id ? `[data-act="${a}"][data-id="${id}"]` : `[data-act="${a}"]`);
const t0 = Date.now();
try {
  await p.goto(`${APP}#emparejar=${code}`);
  await p.waitForSelector('.modal');
  await shot('emparejado', false);
  await p.goto(`${APP}?${new URLSearchParams({ st: '', sx: VIDEO })}`);
  // con el móvil conectado empieza solo, sin tocar nada
  await p.waitForFunction(() => window.__mpc.S.tr?.step === 'srv' && !document.querySelector('.tr-open'), null, { timeout: 10000 });
  await shot('ordenador_trabajando', false);
  await p.waitForFunction(() => ['srvtrim', 'pick'].includes(window.__mpc.S.tr?.step), null, { timeout: 600000 });
  const tr = await p.evaluate(() => ({ ...window.__mpc.S.tr }));
  if (tr.step !== 'srvtrim') throw new Error(tr.err || 'sin notas');
  await shot('elegir_trozo');
  await act('tr-srv-go');
  await p.waitForFunction(() => window.__mpc.S.screen === 'editor' && !!document.querySelector('#score svg'), null, { timeout: 30000 });
  await shot('borrador', false);
  const ed = await p.evaluate(() => { const e = window.__mpc.S.ed; return { title: e.title, key: e.key, bpm: e.bpm, n: e.notes.filter((x) => x.midi !== null).length, bars: Math.ceil(e.notes.reduce((a, x) => a + x.d, 0) / e.meter), from: e.from, sax: !!e.sax, written: e.sax ? e.key : null, rango: (() => { const m = e.notes.filter((x) => x.midi !== null).map((x) => x.midi); return [Math.min(...m), Math.max(...m)]; })() }; });
  // guardarla y abrirla para tocar: partitura con el nombre de cada nota
  await act('ed-save');
  await p.waitForFunction(() => window.__mpc.S.screen === 'pieza' && !!document.querySelector('#score svg'), null, { timeout: 30000 });
  await shot('para_tocar', false);
  const names = await p.evaluate(() => [...document.querySelectorAll('#score svg text')].map((x) => x.textContent.trim()).filter((t) => /^(Do|Re|Mi|Fa|Sol|La|Si)[#b♯♭]?$/.test(t)).length);
  console.log(JSON.stringify({ seg: Math.round((Date.now() - t0) / 1000), trozo: [tr.start, tr.len], ...ed, from: { kind: ed.from.kind, fromKey: ed.from.fromKey, toKey: ed.from.toKey }, nombresDeNotas: names, guardada: await p.evaluate(() => { const pc = window.__mpc.S.piece; return { writtenFor: pc?.writtenFor || null, key: pc?.key, showKey: window.__mpc.S.pieceShowParsed?.key || null, saxLine: document.querySelector('.sax-key')?.textContent.trim() || null }; }) }));
} catch (e) {
  console.log('FALLO:', e.message);
} finally {
  console.log('errores JS:', errors.length ? errors.join(' | ') : 'ninguno');
  await b.close();
  srv.close();
}

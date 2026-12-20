// Buscar una canción por su nombre, de verdad: la app, el ordenador de casa (server/servidor.py) y YouTube Music.
// Escribe el nombre, elige el primer resultado y espera a que la partitura salga sola. La clave se lee del archivo y no se muestra.
// Uso: node tests/e2e/buscar_real.mjs ["nombre de la canción"]   · capturas en test-results/buscar_real/
// Con APP_URL=https://…/ usa la app publicada; con SRV_PUBLICO=1, la dirección pública del servidor (server/datos/url_publica.txt).
import { chromium, devices } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from '../../tools/serve.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'test-results', 'buscar_real');
mkdirSync(OUT, { recursive: true });
const KEY = readFileSync(join(ROOT, 'server', 'datos', 'clave.txt'), 'utf8').trim();
const NAME = process.argv[2] || 'la vaca lola';
const SRV = process.env.SRV_PUBLICO ? readFileSync(join(ROOT, 'server', 'datos', 'url_publica.txt'), 'utf8').trim() : 'http://127.0.0.1:8841';
const code = Buffer.from(JSON.stringify({ u: SRV, k: KEY })).toString('base64url');
const APP = process.env.APP_URL || 'http://127.0.0.1:41877/';
const srv = process.env.APP_URL ? { close() {} } : await serve(41877);
const b = await chromium.launch();
const p = await (await b.newContext({ ...devices['Galaxy Tab S4'] })).newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
let n = 0;
const shot = async (name) => { await p.waitForTimeout(500); await p.screenshot({ path: join(OUT, `${String(++n).padStart(2, '0')}_${name}.png`) }); };
const covers = (sel) => p.waitForFunction((sel) => [...document.querySelectorAll(sel)].every((i) => i.complete), sel, { timeout: 10000 }).catch(() => {}).then(() => p.evaluate((sel) => { const a = [...document.querySelectorAll(sel)]; return `${a.filter((i) => i.naturalWidth > 0).length}/${a.length}`; }, sel));
const t0 = Date.now();
const secs = () => Math.round((Date.now() - t0) / 1000);
let ok = false;
try {
  await p.goto(`${APP}#emparejar=${code}`);
  await p.waitForSelector('.modal');
  await p.click('.modal [data-ok], .modal .btn');
  await p.click('[data-act="go-buscar"]');
  await p.waitForSelector('#rep-q');
  await p.type('#rep-q', NAME, { delay: 70 });
  await p.waitForSelector('[data-act=rep-web-pick]', { timeout: 40000 });
  console.log('portadas cargadas en resultados: ' + await covers('img.pc-cover'));
  await shot('resultados');
  const list = await p.evaluate(() => window.__mpc.S.repWeb.items.map((r) => `${r.titulo} · ${r.artista || r.canal} · ${r.segundos}s · ${r.fuente || 'youtube'}`));
  console.log(`resultados (${secs()} s):\n  ` + list.join('\n  '));
  await p.click('[data-act=rep-web-pick]');
  await p.waitForSelector('.tr-wait');
  console.log('portada en la espera: ' + await covers('img.tr-cover'));
  await shot('esperando');
  await p.waitForFunction(() => window.__mpc.S.screen === 'pieza' || (window.__mpc.S.tr?.step && !['srv'].includes(window.__mpc.S.tr.step)), null, { timeout: 15 * 60000, polling: 1000 });
  const st = await p.evaluate(() => ({ screen: window.__mpc.S.screen, tr: window.__mpc.S.tr?.step, err: window.__mpc.S.tr?.err || '', pc: window.__mpc.S.pieceOrig && { title: window.__mpc.S.pieceOrig.title, artist: window.__mpc.S.pieceOrig.from?.song?.artist, start: window.__mpc.S.pieceOrig.from?.start, len: window.__mpc.S.pieceOrig.from?.len, bpm: window.__mpc.S.pieceOrig.bpm, key: window.__mpc.S.pieceOrig.key, notes: window.__mpc.S.pieceOrig.notes.filter((x) => x.midi !== null).length }, toast: document.getElementById('toast')?.textContent }));
  console.log(`terminado (${secs()} s):`, JSON.stringify(st));
  await shot(st.screen === 'pieza' ? 'partitura' : 'sin_partitura');
  if (st.screen === 'pieza') {
    // la grabación guardada con la pieza (la original y sin voz), que Chrome sabe decodificar, y sus golpes
    // (que los golpes caen sobre la batería lo comprueba server/test_audio.py; que Chrome decodifica el AAC sin retraso, docs/PRUEBAS.md)
    const au = await p.evaluate(async () => {
      const pc = window.__mpc.S.pieceOrig, f = pc.from;
      const rec = await window.__mpc.db.getMeta('pzAudio:' + pc.id);
      if (!rec) return { ok: false, beats: f.beats?.length || 0, semis: f.semis, clip: f.clip || null };
      const ctx = new OfflineAudioContext(1, 44100, 44100);
      const [m, i] = [await ctx.decodeAudioData(rec.mix.slice(0)), await ctx.decodeAudioData(rec.inst.slice(0))];
      return { ok: Math.abs(m.duration - f.clip.dur) < 0.1 && Math.abs(i.duration - f.clip.dur) < 0.1, beats: f.beats.length, semis: f.semis, clip: f.clip,
        mixSecs: +m.duration.toFixed(2), instSecs: +i.duration.toFixed(2), mixKB: Math.round(rec.mix.byteLength / 1024), instKB: Math.round(rec.inst.byteLength / 1024) };
    });
    console.log('grabación para tocar encima:', JSON.stringify(au));
    await p.click('[data-act=atril]');
    await p.waitForSelector('#atril-score svg', { timeout: 20000 });
    await shot('atril');
    let moved = false;
    if (au.ok) {
      await p.waitForSelector('[data-act=atril-src]', { timeout: 10000 });
      await shot('atril_elegir');
      await p.click('[data-act=atril-go][data-id=tempo]');
      await p.waitForFunction(() => window.__mpc.AT.state === 'play', null, { timeout: 20000 });
      const a = await p.evaluate(() => ({ t: window.__mpc.AT.el.currentTime, idx: window.__mpc.AT.idx }));
      await p.waitForTimeout(4000);
      const c = await p.evaluate(() => ({ t: window.__mpc.AT.el.currentTime, idx: window.__mpc.AT.idx }));
      await shot('atril_con_la_cancion');
      moved = c.idx > a.idx && c.t - a.t > 3.5;
      console.log('atril con la canción:', JSON.stringify({ a, c }));
      await p.click('[data-act=atril-stop]');
    }
    // la versión fácil: mismos golpes, menos notas
    let easyOk = true;
    if (await p.$('[data-act=atril-ver]')) {
      await p.click('[data-act=atril-ver][data-id=facil]');
      await p.waitForSelector('#atril-score svg', { timeout: 20000 });
      await p.click('[data-act=atril-go][data-id=tempo]');
      await p.waitForFunction(() => window.__mpc.AT.state === 'play', null, { timeout: 20000 });
      const a = await p.evaluate(() => ({ t: window.__mpc.AT.el?.currentTime, idx: window.__mpc.AT.idx }));
      await p.waitForTimeout(4000);
      const c = await p.evaluate(() => ({ t: window.__mpc.AT.el?.currentTime, idx: window.__mpc.AT.idx, easy: !!window.__mpc.S.piece.easy, n: window.__mpc.S.piece.notes.filter((x) => x.midi !== null).length, short: window.__mpc.S.piece.notes.filter((x) => x.d < 0.5).length }));
      await shot('atril_facil_con_la_cancion');
      await p.click('[data-act=atril-stop]');
      await p.click('[data-act=atril-exit]');
      await p.waitForFunction(() => window.__mpc.S.screen === 'pieza', null, { timeout: 10000 });
      await shot('pieza_version_facil');
      easyOk = c.easy && c.short === 0 && c.n < st.pc.notes && c.idx > a.idx;
      console.log('versión fácil:', JSON.stringify({ completa: st.pc.notes, a, c }));
    }
    ok = st.pc.notes >= 8 && au.ok && moved && easyOk;
  }
} catch (e) {
  console.log('ERROR', e.message.split('\n')[0]);
  await shot('error').catch(() => {});
} finally {
  console.log(errors.length ? 'errores de JavaScript: ' + errors.join(' | ') : 'sin errores de JavaScript');
  await b.close(); srv.close();
  process.exit(ok && !errors.length ? 0 : 1);
}

// Pruebas de punta a punta en Chromium (Android) y WebKit (motor de Safari) con Playwright.
// Micrófono: Chromium usa una toma de saxofón alto (muestras reales) como micrófono falso; la prueba de sincronía usa
// un "intérprete perfecto" sintético dentro de la página. Escribe docs/pruebas/e2e.md.
import { chromium, webkit, devices } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import { serve } from '../../tools/serve.mjs';
import { decodeWav } from '../../app/js/dsp/wav.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PORT = 41867;
// E2E_URL=https://… prueba la versión publicada en vez del servidor local
const REMOTE = process.env.E2E_URL || '';
const URL0 = REMOTE || `http://127.0.0.1:${PORT}/`;
const results = [];
const only = process.argv[2];

function rec(flow, name, ok, detail = '') {
  results.push({ flow, name, ok, detail });
  console.log(`${ok ? '✔' : '✘'} [${flow}] ${name}${detail ? ' — ' + detail : ''}`);
}

async function newPage(browserType, device, args = []) {
  const b = await browserType.launch({ args });
  const ctx = await b.newContext({ ...device, ...(browserType === chromium ? { permissions: ['microphone'] } : {}) });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  return { b, ctx, p, errors };
}

const act = (p, a, id) => p.click(id ? `[data-act="${a}"][data-id="${id}"]` : `[data-act="${a}"]`);
const S = (p, f) => p.evaluate(f);

async function waitFor(p, fn, ms = 30000, arg) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (await p.evaluate(fn, arg)) return true;
    await p.waitForTimeout(200);
  }
  return false;
}

// ------------------------------------------------------------------ A+B: De película en Chromium
async function flowPelicula() {
  const F = 'Chromium · De película';
  const fake = join(ROOT, 'tests', 'fixtures', 'sax_take.wav');
  const { b, p, errors } = await newPage(chromium, devices['Pixel 7'], ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${fake}`, '--autoplay-policy=no-user-gesture-required']);
  try {
    await p.goto(URL0);
    rec(F, 'Portada con Ensayar, Crear una canción y Mis canciones', await p.locator('[data-act=go-ensayar]').isVisible() && await p.locator('[data-act=go-crear]').isVisible() && await p.locator('[data-act=go-canciones]').isVisible());
    await waitFor(p, async () => (await window.__mpc.db.listSongs()).length > 0, 15000);
    const ex = await S(p, async () => { const s = (await window.__mpc.db.listSongs())[0]; const a = await window.__mpc.db.getAudio(s.tracks[0].takes[0].audioId); return { title: s.title, kind: s.tracks[0].kind, len: a?.data.length, sr: a?.sr }; });
    rec(F, 'Canción de ejemplo editable creada al primer uso, con saxofón', ex.len > 40 * ex.sr && ex.kind === 'saxo' && /🎷/.test(ex.title), `${ex.title}, ${(ex.len / ex.sr).toFixed(1)} s de ${ex.kind}`);

    await act(p, 'go-ensayar');
    await act(p, 'pick-inst', 'saxo');
    await act(p, 'preview', 'pelicula');
    const prev = await waitFor(p, () => window.__mpc.audio.transport?.playing, 20000);
    rec(F, 'Preescucha de la base con un toque', prev);
    await act(p, 'bases-go');
    await act(p, 'p-tempo', 'lento');
    const info = await p.textContent('#barinfo');
    const tempo = await S(p, () => window.__mpc.S.p.tempo);
    // el bpm real (57 = 76 × 0,75) se comprueba en la prueba siguiente, con la base sonando
    rec(F, 'Más lento baja el tempo sin cambiar el tono (secuenciado)', tempo === 'lento' && info.includes('Más lento'), info);
    await act(p, 'p-play');
    await p.waitForTimeout(4500);
    const st = await S(p, () => ({ playing: window.__mpc.audio.transport.playing, bpm: window.__mpc.audio.transport.bpm, loop: window.__mpc.audio.transport.o.loop, countIn: window.__mpc.audio.transport.marks.some((m) => m.countIn) }));
    rec(F, 'Ensaya 4 compases en bucle con cuenta de entrada', st.playing && st.bpm === 57 && st.loop.end - st.loop.start === 4 && st.countIn, JSON.stringify(st));
    // cambio de velocidad en marcha: entra en el compás siguiente
    await act(p, 'p-tempo', 'normal');
    await p.waitForTimeout(4000);
    rec(F, 'Cambio de velocidad en marcha aplicado en el compás siguiente', await S(p, () => window.__mpc.audio.transport.bpm) === 76);
    await act(p, 'p-tempo', 'lento');
    await p.waitForTimeout(300);
    await act(p, 'p-play');

    // grabar una vuelta
    await act(p, 'p-rec');
    await p.click('[data-ok]'); // explicación del micro
    await p.waitForSelector('[data-done]', { timeout: 20000 });
    const mic = await S(p, () => window.__mpc.audio.recorder.report);
    rec(F, 'Prueba de micro completada y procesado real consultado', !!mic, `eco=${mic.echoCancellation} ruido=${mic.noiseSuppression} ganancia=${mic.autoGainControl} sr=${mic.sampleRate}`);
    await p.click('[data-done]');
    await p.waitForSelector('[data-go]', { timeout: 5000 });
    rec(F, 'Sugiere auriculares y permite escuchar una prueba', await p.locator('[data-test]').isVisible());
    await p.click('[data-go]');
    const okRec = await waitFor(p, () => !!window.__mpc.S.p.take, 40000);
    const take = await S(p, () => { const t = window.__mpc.S.p.take; return t && { startSec: t.startSec, dur: t.durSec, bpm: t.bpm, loop: t.loop, sr: t.sr }; });
    rec(F, 'Escucharme graba una vuelta (cuenta de entrada fuera)', okRec && take.startSec > -0.35 && take.startSec < 0, JSON.stringify(take));
    await act(p, 'p-listen');
    await p.waitForTimeout(2500);
    rec(F, 'Se escucha la toma con la base', await S(p, () => window.__mpc.audio.transport.playing && window.__mpc.audio.transport.o.tracks.length === 1));
    await act(p, 'p-listen');
    await act(p, 'p-use');
    await p.waitForSelector('[data-act=song-play]');
    const song = await S(p, () => { const s = window.__mpc.S.song; return { bpm: s.bpm, style: s.styleId, tracks: s.tracks.length, start: s.tracks[0].takes[0].startSec, bars: s.bars }; });
    rec(F, 'Usar en mi canción conserva toma, base, velocidad y punto de inicio', song.bpm === 57 && song.style === 'pelicula' && song.tracks === 1 && Math.abs(song.start - take.startSec) < 1e-6, JSON.stringify(song));

    // capas que entran en el compás siguiente
    await act(p, 'song-play');
    await waitFor(p, () => (window.__mpc.audio.transport.marks.at(-1)?.bar ?? -1) >= 1, 15000);
    const next = await S(p, () => window.__mpc.audio.transport.nextBar);
    await act(p, 'layer', 'coros');
    await act(p, 'rhythm');
    const auto = await S(p, () => window.__mpc.S.song.arr.automation);
    const co = auto.find((a) => a.part === 'coros');
    const rh = auto.find((a) => a.rhythm !== undefined);
    rec(F, 'Añadir coros entra en el siguiente compás', co && co.on && co.bar === next, `${JSON.stringify(co)} siguiente=${next}`);
    rec(F, 'Otro ritmo entra en el siguiente compás', rh && rh.bar >= next, JSON.stringify(rh));
    await p.waitForTimeout(1500);
    await act(p, 'song-play');

    // cantar encima
    await act(p, 'song-rec', 'voz');
    await p.waitForSelector('[data-stop]', { timeout: 10000 });
    await p.waitForTimeout(9000);
    await p.click('[data-stop]');
    await waitFor(p, () => window.__mpc.S.song.tracks.length === 2, 10000);
    rec(F, 'Canta encima: pista de voz separada', await S(p, () => window.__mpc.S.song.tracks.map((t) => t.kind).join(',')) === 'saxo,voz');

    // otra versión conservando la anterior
    await p.click('[data-act=t-again]');
    await p.waitForSelector('[data-stop]', { timeout: 10000 });
    await p.waitForTimeout(10000); // dos compases de entrada y algo grabado
    await p.click('[data-stop]');
    await waitFor(p, () => window.__mpc.S.song.tracks[0].takes.length === 2, 10000);
    const versions = await S(p, () => window.__mpc.S.song.tracks[0].takes.map((k) => k.label));
    rec(F, 'Probar otra versión conserva la toma anterior', versions.length === 2, versions.join(' / '));
    await p.click('[data-act=undo]');
    rec(F, 'Deshacer vuelve a la versión anterior', await S(p, () => window.__mpc.S.song.tracks[0].takes.length) === 1);
    await p.click('[data-act=redo]');
    rec(F, 'Rehacer', await S(p, () => window.__mpc.S.song.tracks[0].takes.length) === 2);

    // mejorar sonido con comparación
    await p.click('[data-act=t-enhance]');
    await p.waitForSelector('[data-ab=b]', { timeout: 30000 });
    await p.click('[data-ab=b]');
    await p.waitForTimeout(800);
    await p.click('[data-ab=a]');
    await p.click('[data-use]');
    const en = await S(p, () => { const t = window.__mpc.S.song.tracks[0]; const k = t.takes.find((x) => x.id === t.activeTake); return { use: t.useEnhanced, id: !!k.enhancedId, orig: !!k.audioId, steps: k.enhanceReport?.steps }; });
    rec(F, 'Mejorar sonido: compara original/mejorado y conserva el original', en.use && en.id && en.orig, (en.steps || []).join(', '));

    // guardar con título
    await p.click('[data-act=save]');
    await p.fill('.textin', 'Mi primera prueba');
    await p.click('[data-ok]');
    await p.waitForTimeout(800);

    // exportar
    await p.click('[data-act=export]');
    await waitFor(p, () => !!window.__lastExport, 90000);
    const exp = await S(p, async () => { const e = window.__lastExport; const buf = new Uint8Array(await e.blob.arrayBuffer()); let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000)); return { name: e.name, peak: e.peak, seconds: e.seconds, b64: btoa(bin) }; });
    const bytes = Buffer.from(exp.b64, 'base64');
    mkdirSync(join(ROOT, 'test-results'), { recursive: true });
    writeFileSync(join(ROOT, 'test-results', 'export_chromium.wav'), bytes);
    const wav = decodeWav(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
    let pk = 0;
    for (const c of wav.channels) for (const v of c) pk = Math.max(pk, Math.abs(v));
    rec(F, 'Descarga un único WAV estéreo reproducible y sin saturar', wav.channels.length === 2 && pk <= 0.9 && Math.abs(wav.channels[0].length / wav.sampleRate - exp.seconds) < 0.1, `${exp.name}, ${exp.seconds.toFixed(1)} s, pico ${(20 * Math.log10(pk)).toFixed(1)} dBFS (antes de ajustar: ${(20 * Math.log10(exp.peak)).toFixed(1)})`);

    // recuperar tras cerrar
    await p.reload();
    await act(p, 'go-canciones');
    await p.waitForSelector('[data-act=open-song]');
    const titles = await p.locator('.name').allTextContents();
    rec(F, 'Tras recargar, la canción sigue en Mis canciones', titles.includes('Mi primera prueba'), titles.join(' | '));
    const id = await S(p, async () => (await window.__mpc.db.listSongs()).find((s) => s.title === 'Mi primera prueba').id);
    await p.click(`[data-act=open-song][data-id="${id}"]`);
    await p.waitForSelector('[data-act=song-play]');
    const back = await S(p, async () => { const s = window.__mpc.S.song; const k = s.tracks[0].takes[0]; const a = await window.__mpc.db.getAudio(k.audioId); return { tracks: s.tracks.length, takes: s.tracks[0].takes.length, audio: a?.data.length, coros: s.arr.automation.some((x) => x.part === 'coros') }; });
    rec(F, 'Continúa el proyecto: pistas, versiones, tomas originales y capas', back.tracks === 2 && back.takes === 2 && back.audio > 0 && back.coros, JSON.stringify(back));
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message);
    await p.screenshot({ path: join(ROOT, 'test-results', 'fallo_pelicula.png') });
  } finally { await b.close(); }
}

// ------------------------------------------------------------------ C: sincronía con intérprete perfecto
async function flowSync() {
  const F = 'Chromium · Sincronía';
  const { b, p, errors } = await newPage(chromium, { viewport: { width: 412, height: 915 } }, ['--autoplay-policy=no-user-gesture-required']);
  try {
    await p.goto(URL0);
    await p.waitForTimeout(800);
    const r = await S(p, async () => {
      const M = window.__mpc;
      const { ensureAudio } = await import('./js/app/engine.js');
      await ensureAudio();
      const ctx = M.audio.ctx;
      // El "intérprete" vive en otro AudioContext (un bucle dentro del mismo contexto bloquea Chromium).
      const ctx2 = new AudioContext({ latencyHint: 'interactive' });
      await ctx2.resume();
      const dest = ctx2.createMediaStreamDestination();
      const gate = ctx2.createGain();
      gate.gain.value = 0;
      const osc = ctx2.createOscillator();
      osc.frequency.value = 1000;
      osc.connect(gate).connect(dest);
      osc.start();
      M.audio.testStream = dest.stream;
      M.audio.latency = { value: 0, source: 'prueba' };
      const map = (c1) => { const t1 = ctx.getOutputTimestamp(), t2 = ctx2.getOutputTimestamp(); return t2.contextTime + (t1.performanceTime - t2.performanceTime) / 1000 + c1 - t1.contextTime; };
      await M.db.setMeta('micExplained', true);
      M.S.micChecked = true;
      const { createSong } = await import('./js/song/song.js');
      const song = createSong({ styleId: 'pelicula' });
      M.S.song = song;
      const { History } = await import('./js/song/song.js');
      M.S.history = new History(song);
      M.go('cancion');
      // intérprete perfecto: un golpe en cada pulso desde el primer compás
      const orig = M.audio.transport.start.bind(M.audio.transport);
      let expected = [];
      M.audio.transport.start = (o) => {
        const fb = orig(o);
        if (o.countIn) {
          const beat = 60 / o.bpm;
          const f2 = map(fb);
          for (let k = 0; k < 16; k++) { const t = f2 + k * beat; gate.gain.setValueAtTime(0.5, t); gate.gain.setValueAtTime(0, t + 0.03); expected.push(k * beat); }
        }
        return fb;
      };
      const hh = (await import('./js/app/micflow.js'));
      return { ok: true };
    });
    // la sugerencia de auriculares aparece: aceptar
    await S(p, () => { window.__mpc.songRecord('saxo'); return true; });
    await p.waitForSelector('[data-go]', { timeout: 10000 }).then(() => p.click('[data-go]')).catch(() => {});
    await p.waitForSelector('[data-stop]', { timeout: 10000 });
    await p.waitForTimeout(16000);
    await p.click('[data-stop]');
    await waitFor(p, () => window.__mpc.S.song.tracks.length === 1, 10000);
    const res = await S(p, async () => {
      const M = window.__mpc;
      const k = M.S.song.tracks[0].takes[0];
      const a = await M.db.getAudio(k.audioId);
      const beat = 60 / M.S.song.bpm;
      const env = [];
      const step = Math.round(a.sr / 1000);
      for (let i = 0; i + step < a.data.length; i += step) { let m = 0; for (let j = 0; j < step; j++) m = Math.max(m, Math.abs(a.data[i + j])); env.push(m); }
      const onsets = [];
      for (let i = 1; i < env.length; i++) if (env[i] > 0.2 && env[i - 1] <= 0.2) onsets.push(k.startSec + i / 1000);
      const errs = onsets.map((t) => { const n = Math.round(t / beat); return (t - n * beat) * 1000; }).filter((e) => Math.abs(e) < 200);
      return { n: onsets.length, errs };
    });
    const mean = res.errs.reduce((s, v) => s + v, 0) / (res.errs.length || 1);
    const spread = Math.max(...res.errs) - Math.min(...res.errs);
    rec(F, 'Cada golpe del intérprete perfecto cae en su pulso (desvío constante = latencia interna del bucle de prueba)', res.errs.length >= 12 && Math.abs(mean) < 40 && spread < 6, `${res.errs.length} golpes, desvío medio ${mean.toFixed(1)} ms, dispersión ${spread.toFixed(1)} ms`);
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message);
  } finally { await b.close(); }
}

// ------------------------------------------------------------------ D: WebKit (Safari) con piano en pantalla
async function flowWebkit() {
  // Nota: el WebKit de Playwright para Windows no incluye Web Audio. Aquí se verifica lo que sí
  // ejecuta: que el código (módulos ES, sintaxis) carga en el motor de Safari, la interfaz a
  // tamaño de iPhone, la navegación, el guardado en IndexedDB y el aviso cuando no hay audio.
  const F = 'WebKit · iPhone (sin Web Audio en Windows)';
  const { b, p, errors } = await newPage(webkit, devices['iPhone 13']);
  try {
    await p.goto(URL0);
    await p.waitForSelector('[data-act=go-ensayar]', { timeout: 15000 });
    const hasAudio = await S(p, () => !!(window.AudioContext || window.webkitAudioContext));
    rec(F, 'El código de la app carga y pinta la portada en el motor de Safari', true, `Web Audio disponible en este WebKit: ${hasAudio ? 'sí' : 'no'}`);
    await p.screenshot({ path: join(ROOT, 'test-results', 'webkit_home.png') });
    await p.click('[data-act=go-crear]');
    await p.click('[data-act=preview][data-id=pelicula]');
    await p.waitForTimeout(800);
    const msg = await p.locator('.modal h2').first().textContent().catch(() => '');
    rec(F, 'Sin audio muestra un aviso claro en vez de fallar', hasAudio || /no puede sonar/i.test(msg), msg);
    await p.click('.modal-bg', { position: { x: 5, y: 5 } }).catch(() => {});
    await S(p, () => { window.__mpc.S.styleId = 'pelicula'; window.__mpc.render(); });
    await p.click('[data-act=bases-go]');
    await p.waitForSelector('[data-act=song-play]');
    await p.screenshot({ path: join(ROOT, 'test-results', 'webkit_cancion.png'), fullPage: true });
    await p.click('[data-act=rename]');
    await p.fill('.textin', 'Prueba Safari');
    await p.click('[data-ok]');
    await p.waitForTimeout(800);
    await p.reload();
    await p.click('[data-act=go-canciones]');
    await p.waitForSelector('[data-act=open-song]');
    rec(F, 'Guardado en IndexedDB y recuperación tras recargar', (await p.locator('.name').allTextContents()).includes('Prueba Safari'));
    await p.screenshot({ path: join(ROOT, 'test-results', 'webkit_canciones.png') });
    const real = errors.filter((e) => !/AudioContext|undefined is not a constructor/.test(e));
    rec(F, 'Sin errores de JavaScript (aparte de la falta de Web Audio)', real.length === 0, real.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message);
    await p.screenshot({ path: join(ROOT, 'test-results', 'fallo_webkit.png') });
  } finally { await b.close(); }
}

// ------------------------------------------------------------------ E: las seis bases (mezcla y nivel)
async function flowBases() {
  const F = 'Chromium · Seis bases';
  const { b, p, errors } = await newPage(chromium, devices['Pixel 7'], ['--autoplay-policy=no-user-gesture-required']);
  try {
    await p.goto(URL0);
    await p.waitForTimeout(500);
    const rows = await S(p, async () => {
      const { ensureAudio, audio } = await import('./js/app/engine.js');
      const { STYLES } = await import('./js/music/styles.js');
      const { createSong, addTrack, addTake } = await import('./js/song/song.js');
      const { renderSong } = await import('./js/audio/render.js');
      await ensureAudio();
      const out = [];
      for (const s of STYLES) for (const energy of [0, 1]) {
        const song = createSong({ styleId: s.id, energy });
        song.bars = 8;
        song.arr.parts = [...song.arr.parts, 'coros', 'chelo'].filter((v, i, a) => a.indexOf(v) === i);
        // una "voz/saxo" de referencia a la sonoridad objetivo para medir si se entiende
        const sr = 44100, len = Math.round((song.bars * s.meter * 60 / s.bpm) * sr);
        const tone = new Float32Array(len);
        for (let i = 0; i < len; i++) tone[i] = 0.16 * Math.sin(2 * Math.PI * 659.26 * i / sr) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 5 * i / sr));
        const buf = await renderSong(song, audio.bank, async () => null);
        const L = buf.getChannelData(0), R = buf.getChannelData(1);
        let pk = 0, ss = 0;
        for (let i = 0; i < L.length; i++) { pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); ss += L[i] * L[i] + R[i] * R[i]; }
        out.push({ id: s.id, energy, peakDb: 20 * Math.log10(pk), rmsDb: 10 * Math.log10(ss / (2 * L.length)), sec: buf.duration });
      }
      return out;
    });
    for (const r of rows) rec(F, `${r.id} ${r.energy ? 'con más energía' : 'suave'}: se mezcla sin saturar`, r.peakDb < -0.5 && r.rmsDb > -32, `pico ${r.peakDb.toFixed(1)} dBFS, RMS ${r.rmsDb.toFixed(1)} dBFS, ${r.sec.toFixed(1)} s`);
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message);
  } finally { await b.close(); }
}

// ------------------------------------------------------------------ F: claridad del solista y canción de ejemplo exportada
async function flowMix() {
  const F = 'Chromium · Mezcla y ejemplo';
  const { b, p, errors } = await newPage(chromium, devices['Pixel 7'], ['--autoplay-policy=no-user-gesture-required']);
  try {
    await p.goto(URL0);
    await waitFor(p, async () => (await window.__mpc.db.listSongs()).length > 0, 20000);
    const r = await S(p, async () => {
      const M = window.__mpc;
      const { ensureAudio, audio } = await import('./js/app/engine.js');
      const { renderSong, bufferToWav } = await import('./js/audio/render.js');
      await ensureAudio();
      const song = (await M.db.listSongs())[0];
      song.arr.parts = [...new Set([...song.arr.parts, 'coros'])];
      const load = (id) => M.db.getAudio(id);
      const rms = (buf, hp) => {
        // hp: simulación de altavoz de móvil (paso alto de 2.º orden a 350 Hz)
        let s = 0, n = 0;
        for (let c = 0; c < 2; c++) {
          const d = buf.getChannelData(c);
          let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
          const w = 2 * Math.PI * 350 / buf.sampleRate, cw = Math.cos(w), al = Math.sin(w) / (2 * Math.SQRT1_2), a0 = 1 + al;
          const b0 = (1 + cw) / 2 / a0, b1 = -(1 + cw) / a0, a1 = -2 * cw / a0, a2 = (1 - al) / a0;
          for (let i = 0; i < d.length; i++) { let v = d[i]; if (hp) { const y = b0 * v + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = y; v = y; } s += v * v; n++; }
        }
        return 10 * Math.log10(s / n);
      };
      const full = await renderSong(song, audio.bank, load);
      const baseOnly = await renderSong({ ...song, tracks: song.tracks.map((t) => ({ ...t, muted: true })) }, audio.bank, load);
      const soloOnly = await renderSong({ ...song, noBase: true }, audio.bank, load);
      // solista con la base presente (el bus de la base baja 3 dB cuando hay pistas): base = mezcla - solista aprox.
      const res = { leadVsBase: rms(soloOnly) - (rms(baseOnly) - 3), leadVsBasePhone: rms(soloOnly, true) - (rms(baseOnly, true) - 3), fullRms: rms(full) };
      const { wav, peak } = bufferToWav(full);
      const u8 = new Uint8Array(wav);
      let bin = '';
      for (let i = 0; i < u8.length; i += 0x8000) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
      return { ...res, peak, sec: full.duration, b64: btoa(bin) };
    });
    const bytes = Buffer.from(r.b64, 'base64');
    mkdirSync(join(ROOT, 'entrega'), { recursive: true });
    writeFileSync(join(ROOT, 'entrega', 'Cancion_de_ejemplo.wav'), bytes);
    const wav = decodeWav(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
    let pk = 0;
    for (const c of wav.channels) for (const v of c) pk = Math.max(pk, Math.abs(v));
    rec(F, 'El saxofón destaca sobre la base (auriculares)', r.leadVsBase >= 3, `${r.leadVsBase.toFixed(1)} dB por encima de la base`);
    rec(F, 'El saxofón destaca sobre la base (altavoz de móvil simulado)', r.leadVsBasePhone >= 3, `${r.leadVsBasePhone.toFixed(1)} dB`);
    rec(F, 'Canción de ejemplo exportada sin saturar', pk <= 0.9, `entrega/Cancion_de_ejemplo.wav · ${r.sec.toFixed(1)} s · pico ${(20 * Math.log10(pk)).toFixed(1)} dBFS (render ${(20 * Math.log10(r.peak)).toFixed(1)}) · RMS ${r.fullRms.toFixed(1)} dBFS`);
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message);
  } finally { await b.close(); }
}

// ------------------------------------------------------------------ Partituras: repertorio, pieza, grabar, escribir mi melodía
async function flowPartituras() {
  const F = 'Chromium · Partituras';
  const fake = join(ROOT, 'tests', 'fixtures', 'sax_take.wav');
  const { b, p, errors } = await newPage(chromium, devices['Pixel 7'], ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${fake}`, '--autoplay-policy=no-user-gesture-required']);
  try {
    await p.goto(URL0);
    await act(p, 'go-repertorio');
    await p.waitForSelector('.piece-card');
    const total = await p.locator('.piece-card').count();
    await act(p, 'rep-cat', 'actual');
    const actual = await p.locator('.piece-card').count();
    rec(F, 'Repertorio grande con canciones de estilo actual', total >= 40 && actual >= 12, `${total} canciones, ${actual} de estilo actual`);

    await act(p, 'rep-cat', 'todas');
    await act(p, 'open-piece', 'canon');
    await p.waitForSelector('#score svg', { timeout: 20000 });
    const sc = await S(p, () => {
      const S0 = window.__mpc.S;
      const real = S0.pieceParsed.order.filter((n) => !n.rest).map((n) => n.midi);
      const written = S0.pieceShowParsed.order.filter((n) => !n.rest).map((n) => n.midi);
      return { drawn: document.querySelectorAll('#score .abcjs-note, #score .abcjs-rest').length, parsed: S0.pieceShowParsed.order.length,
        names: [...document.querySelectorAll('#score .abcjs-annotation')].filter((t) => /^(Do|Re|Mi|Fa|Sol|La|Si)/.test(t.textContent)).length,
        plus9: written.length === real.length && written.every((m, i) => m === real[i] + 9), key: S0.pieceShow.key, sounds: S0.piece.key,
        lo: Math.min(...written), hi: Math.max(...written), keyTxt: document.querySelector('.sax-key')?.textContent || '' };
    });
    rec(F, 'Partitura para saxo alto: todas las notas con su nombre, escritas 9 semitonos por encima de lo que suena, en tono fácil y en su registro',
      sc.drawn === sc.parsed && sc.names > 0 && sc.plus9 && ['C', 'G', 'F', 'Am'].includes(sc.key) && sc.lo >= 58 && sc.hi <= 89 && /saxofón alto/.test(sc.keyTxt), JSON.stringify(sc));
    await act(p, 'sc-opt', 'fingers');
    const fing = await S(p, () => ({ on: window.__mpc.S.scoreOpts.fingers, cards: [...document.querySelectorAll('.fing-strip .fing-card')].map((c) => c.querySelector('b').textContent), filled: document.querySelectorAll('.fing-strip svg .on').length }));
    if (!fing.on) await act(p, 'sc-opt', 'fingers');
    const fing2 = fing.on ? fing : await S(p, () => ({ on: window.__mpc.S.scoreOpts.fingers, cards: [...document.querySelectorAll('.fing-strip .fing-card')].map((c) => c.querySelector('b').textContent), filled: document.querySelectorAll('.fing-strip svg .on').length }));
    rec(F, 'Digitaciones de saxofón de las notas de la canción', fing2.cards.length >= 5 && fing2.filled > 10, fing2.cards.join(' · '));

    await act(p, 'p-play');
    // durante la entrada la primera nota ya está marcada («Empieza en…»): se espera a que suene la canción
    const counting = await waitFor(p, () => /Empieza en/.test(document.getElementById('playbtn')?.textContent || '') && !!document.querySelector('#score .abcjs-note.now'), 10000);
    const moving = await waitFor(p, () => !!document.querySelector('#score .abcjs-note.now') && /Parar/.test(document.getElementById('playbtn')?.textContent || ''), 20000);
    const st = await S(p, () => ({ playing: window.__mpc.audio.transport.playing, parts: window.__mpc.audio.transport.o.arr.parts, bpm: window.__mpc.audio.transport.bpm, meter: window.__mpc.audio.transport.o.style.meter }));
    rec(F, 'Al pulsar «Empezar»: cuenta atrás de dos compases con la primera nota ya marcada', counting);
    rec(F, 'Suena con base y melodía guía, y la nota que suena se marca en la partitura', moving && st.playing && st.parts.includes('guia') && st.bpm === 66, JSON.stringify(st));
    await act(p, 'p-tempo', 'lento');
    await p.waitForTimeout(3500);
    rec(F, 'Más lento también en las partituras', await S(p, () => window.__mpc.audio.transport.bpm) === Math.round(66 * 0.75));
    await act(p, 'p-play');

    // tocar la segunda línea de la partitura: se repite solo ese trozo
    const box = await S(p, () => { const st = [...document.querySelectorAll('#score .abcjs-staff.abcjs-l1')][0]; const r = st.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    await p.mouse.click(box.x, box.y);
    await p.waitForTimeout(400);
    const sel = await S(p, () => window.__mpc.S.p.sel);
    rec(F, 'Tocar una línea la elige para repetirla', !!sel && sel.start > 0, JSON.stringify(sel));

    // grabarse en ese trozo y usarlo en una canción
    await act(p, 'p-rec');
    await p.click('[data-ok]');
    await p.waitForSelector('[data-done]', { timeout: 20000 });
    await p.click('[data-done]');
    await p.waitForSelector('[data-go]', { timeout: 5000 });
    await p.click('[data-go]');
    const seeThrough = await waitFor(p, () => !!document.querySelector('.modal-bg.see-through') && !!document.querySelector('#score svg'), 5000);
    const okRec = await waitFor(p, () => !!window.__mpc.S.p.take, 40000);
    rec(F, 'Grabarse con la partitura a la vista', seeThrough && okRec);
    await act(p, 'p-use');
    await p.waitForSelector('[data-act=song-play]');
    const song = await S(p, () => { const s = window.__mpc.S.song; return { title: s.title, piece: s.custom?.pieceId, bars: s.bars, guia: s.arr.parts.includes('guia'), melody: !!s.custom?.melody, tracks: s.tracks.length }; });
    rec(F, 'Usar en mi canción conserva la canción, sus acordes y su melodía (apagada)', song.piece === 'canon' && song.bars === 13 && !song.guia && song.melody && song.tracks === 1, JSON.stringify(song));
    // afinador cromático (el micrófono de prueba toca notas)
    await S(p, () => window.__mpc.A['go-afinador']());
    const heard = await waitFor(p, () => /^(Do|Re|Mi|Fa|Sol|La|Si)/.test(document.getElementById('tn')?.textContent || ''), 15000);
    const tun = await S(p, () => ({ title: document.querySelector('h1, .top h2, .top b')?.textContent || '', note: document.getElementById('tn')?.textContent, refs: document.querySelectorAll('[data-act=tune-ref]').length, fing: !!document.querySelector('.tuner-fing svg') }));
    rec(F, 'Afinador del saxofón: dice la nota que oye, con notas de referencia y su digitación', heard && tun.refs === 5 && tun.fing, JSON.stringify(tun));

    // escribir una melodía propia con el piano
    await p.goto(URL0);
    await act(p, 'go-repertorio');
    await act(p, 'rep-cat', 'mias');
    await act(p, 'ed-new');
    await p.waitForSelector('#kb .w');
    await p.fill('#ed-title', 'Mi canción del cole');
    const keys = p.locator('#kb .w');
    for (const k of [1, 2, 3, 4, 3, 2]) await keys.nth(k).click();
    await act(p, 'ed-dur', '2');
    await keys.nth(1).click();
    await p.waitForTimeout(500);
    const edDrawn = await S(p, () => document.querySelectorAll('#score .abcjs-note').length);
    await act(p, 'ed-save');
    await waitFor(p, () => window.__mpc.S.screen === 'pieza' && !!document.querySelector('#score svg'), 15000);
    const mine = await S(p, async () => { const l = await window.__mpc.db.getMeta('myPieces'); const S0 = window.__mpc.S; return { n: l.length, title: l[0].title, notes: l[0].notes.length, for: l[0].writtenFor, key: l[0].key, shown: S0.pieceShow?.key, screen: S0.screen, chords: S0.pieceParsed.chords.filter(Boolean).length }; });
    rec(F, 'Escribir mi melodía en notas de saxo: partitura al momento, acordes automáticos, se guarda sin cambiar de tono y se puede tocar', edDrawn === 7 && mine.n === 1 && mine.notes === 7 && mine.for === 'saxo' && mine.key === 'Eb' && mine.shown === 'C' && mine.screen === 'pieza' && mine.chords >= 2, JSON.stringify({ edDrawn, ...mine }));
    await p.reload();
    const kept = await S(p, async () => ((await window.__mpc.db.getMeta('myPieces')) || []).length);
    rec(F, 'Mis melodías siguen ahí tras cerrar y abrir', kept === 1);
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message);
  } finally { await b.close(); }
}

/** WAV mono de 16 bits con una melodía de tonos con armónicos (como un instrumento sencillo). */
function melodyWav(file, midis, beats, bpm = 100, sr = 22050) {
  const beat = 60 / bpm;
  const total = beats.reduce((a, b) => a + b, 0) * beat + 1.5;
  const x = new Float32Array(Math.ceil(total * sr));
  let t = 0.5;
  midis.forEach((m, i) => {
    const f = 440 * 2 ** ((m - 69) / 12), s0 = Math.round(t * sr), n = Math.round(beats[i] * beat * 0.9 * sr);
    for (let k = 0; k < n; k++) {
      const env = Math.min(1, k / 150) * Math.exp(-k / sr * 1.2) * Math.min(1, (n - k) / 300);
      let v = 0;
      for (let h = 1; h <= 6; h++) v += Math.sin(2 * Math.PI * f * h * k / sr) / h;
      x[s0 + k] += 0.3 * env * v;
    }
    t += beats[i] * beat;
  });
  const buf = Buffer.alloc(44 + x.length * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + x.length * 2, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(x.length * 2, 40);
  for (let i = 0; i < x.length; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(x[i] * 32767))), 44 + i * 2);
  writeFileSync(file, buf);
}

async function flowSacar() {
  const F = 'Chromium · Sacar la partitura';
  const fake = join(ROOT, 'tests', 'fixtures', 'sax_take.wav');
  const { b, p, errors } = await newPage(chromium, devices['Pixel 7'], ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${fake}`, '--autoplay-policy=no-user-gesture-required']);
  // «Estrellita» en Do a 100 pulsos por minuto
  const truth = [60, 60, 67, 67, 69, 69, 67, 65, 65, 64, 64, 62, 62, 60];
  const beats = [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2];
  mkdirSync(join(ROOT, 'test-results'), { recursive: true });
  const wav = join(ROOT, 'test-results', 'estrellita_prueba.wav');
  melodyWav(wav, truth, beats);
  try {
    await p.goto(URL0);
    await act(p, 'go-repertorio');
    await p.waitForSelector('.tr-banner');
    await act(p, 'go-sacar');
    await p.click('.tr-more > summary');
    await p.waitForSelector('[data-act=tr-file]');
    const info = await S(p, () => document.querySelector('.tr-info')?.textContent || '');
    rec(F, 'Explica cómo traer una canción de Spotify o YouTube Music y que nada sale del móvil', /Spotify/.test(info) && /Copiar enlace/.test(info) && /no se sube/.test(info));

    await p.setInputFiles('#tr-input', wav);
    await waitFor(p, () => window.__mpc.S.tr?.step === 'trim', 15000);
    const trim = await S(p, () => ({ step: window.__mpc.S.tr.step, len: window.__mpc.S.tr.len, mode: window.__mpc.S.tr.mode }));
    rec(F, 'Abre un archivo de audio y deja elegir el trozo', trim.step === 'trim' && trim.len > 0, JSON.stringify(trim));
    await act(p, 'tr-mode', 'solo');
    const t0 = Date.now();
    await act(p, 'tr-go');
    const sawProgress = await waitFor(p, () => window.__mpc.S.tr?.step === 'work' && !!document.getElementById('tr-prog'), 5000);
    const done = await waitFor(p, () => window.__mpc.S.screen === 'editor' && !!document.querySelector('#score svg'), 180000);
    const ed = await S(p, () => { const e = window.__mpc.S.ed; return { notes: e.notes.filter((n) => n.midi !== null).map((n) => n.midi), key: e.key, bpm: e.bpm, from: e.from, banner: !!document.querySelector('.piece-note') }; });
    const shift = ed.notes.length ? ed.notes[0] - truth[0] : 0;
    const same = ed.notes.filter((m, i) => truth[i] !== undefined && m - truth[i] === shift).length;
    rec(F, 'Saca la melodía, la pasa a una tonalidad fácil y la abre en el editor con aviso de borrador',
      sawProgress && done && same >= 12 && ed.notes.length <= 16 && ed.banner && ed.from && Math.abs(ed.bpm - 100) <= 2,
      `${((Date.now() - t0) / 1000).toFixed(0)} s · ${same}/${truth.length} notas iguales · ${ed.notes.length} notas · ${ed.key} · ${ed.bpm} bpm · de ${ed.from?.fromKey} a ${ed.from?.toKey}`);

    // corregir: tocar la tercera nota de la partitura, cambiarla con el teclado, cambiar su duración
    const pos = await S(p, () => { const d = window.__mpc.S.ed.notes; const el = [...document.querySelectorAll('#score .abcjs-note')][2]; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, n: d.length }; });
    await p.mouse.click(pos.x, pos.y);
    await p.waitForTimeout(300);
    const sel = await S(p, () => window.__mpc.S.ed.sel);
    const before = await S(p, () => window.__mpc.S.ed.notes.map((n) => ({ ...n })));
    await p.locator('#kb .w').nth(0).click(); // Do: distinta de la nota elegida (La)
    await act(p, 'ed-dur', '2');
    await p.waitForTimeout(300);
    const after = await S(p, () => ({ notes: window.__mpc.S.ed.notes.map((n) => ({ ...n })), picked: document.querySelectorAll('#score .picked').length, bar: document.querySelector('.sel-bar')?.textContent || '' }));
    const changed = after.notes[sel] && after.notes[sel].midi !== before[sel].midi && after.notes[sel].d === 2 && after.notes.length === before.length;
    rec(F, 'Tocar una nota de la partitura la elige; el teclado y la duración la cambian', sel !== null && changed && after.picked >= 1 && /Nota/.test(after.bar), `elegida ${sel} · ${JSON.stringify(before[sel])} → ${JSON.stringify(after.notes[sel])}`);
    await act(p, 'ed-remove');
    const removed = await S(p, () => window.__mpc.S.ed.notes.length);
    await act(p, 'ed-done');
    await p.click('details.more summary');
    await act(p, 'ed-shift', '1');
    const shifted = await S(p, () => window.__mpc.S.ed.notes[0]);
    rec(F, 'Borrar una nota y mover las rayas de compás', removed === before.length - 1 && shifted.midi === null, `${before.length} → ${removed} notas · primera: ${JSON.stringify(shifted)}`);
    await p.fill('#ed-title', 'Estrellita sacada');
    await act(p, 'ed-save');
    await waitFor(p, () => window.__mpc.S.screen === 'pieza' && !!document.querySelector('#score svg'), 15000);
    const saved = await S(p, async () => { const l = await window.__mpc.db.getMeta('myPieces'); return { n: l.length, title: l[0].title, origin: l[0].origin, from: !!l[0].from, chords: window.__mpc.S.pieceParsed.chords.filter(Boolean).length }; });
    rec(F, 'Se guarda en Mis melodías con acordes y se puede tocar', saved.n === 1 && saved.from && /Sacada/.test(saved.origin) && saved.chords >= 2, JSON.stringify(saved));

    // cantarla con el micrófono (aquí, el micro falso es un saxo)
    await p.goto(URL0);
    await act(p, 'go-repertorio');
    await act(p, 'go-sacar');
    await act(p, 'tr-start', 'canto');
    const ok = await p.waitForSelector('[data-ok]', { timeout: 5000 }).then(() => true, () => false);
    if (ok) await p.click('[data-ok]');
    await waitFor(p, () => window.__mpc.S.tr?.step === 'mic', 10000);
    await p.waitForTimeout(8000);
    await act(p, 'tr-stop');
    await waitFor(p, () => window.__mpc.S.tr?.step === 'trim', 10000);
    const micTrim = await S(p, () => ({ ...window.__mpc.S.tr }));
    await act(p, 'tr-go');
    const micDone = await waitFor(p, () => window.__mpc.S.screen === 'editor' || (window.__mpc.S.tr?.step === 'trim' && !!window.__mpc.S.tr.err), 120000);
    const micRes = await S(p, () => ({ screen: window.__mpc.S.screen, notes: window.__mpc.S.ed?.notes?.filter((n) => n.midi !== null).length, err: window.__mpc.S.tr?.err }));
    rec(F, 'Cantarla con el micro: graba, deja elegir el trozo y saca notas', micTrim.mode === 'solo' && micDone && micRes.screen === 'editor' && micRes.notes >= 4, JSON.stringify({ mode: micTrim.mode, len: micTrim.len, ...micRes }));

    // cantarla encima de un archivo: suena el trozo y se graba la voz
    await p.goto(URL0);
    await act(p, 'go-repertorio');
    await act(p, 'go-sacar');
    await p.setInputFiles('#tr-input', wav);
    await waitFor(p, () => window.__mpc.S.tr?.step === 'trim', 15000);
    const offer = await S(p, () => !!document.querySelector('[data-act=tr-over]'));
    await act(p, 'tr-over');
    const sounding = await waitFor(p, () => window.__mpc.S.tr?.step === 'mic', 10000);
    const overDone = await waitFor(p, () => window.__mpc.S.tr?.step === 'trim', 30000);
    const over = await S(p, () => ({ kind: window.__mpc.S.tr.kind, mode: window.__mpc.S.tr.mode, len: window.__mpc.S.tr.len }));
    rec(F, 'Cantarla encima: suena el trozo, se graba la voz y se saca como voz sola', offer && sounding && overDone && over.kind === 'encima' && over.mode === 'solo' && over.len >= 10, JSON.stringify(over));
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message);
  } finally { await b.close(); }
}

async function flowCompartir() {
  const F = 'Chromium · Compartir desde Spotify o YouTube Music';
  const fake = join(ROOT, 'tests', 'fixtures', 'sax_take.wav');
  const { b, ctx, p, errors } = await newPage(chromium, devices['Pixel 7'], ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${fake}`, '--autoplay-policy=no-user-gesture-required']);
  const SPOT = 'https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=prueba';
  const YTM = 'https://music.youtube.com/watch?v=prueba123';
  try {
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(URL0).origin });
    const man = await (await fetch(new URL('manifest.webmanifest', URL0))).json();
    const st = man.share_target || {};
    rec(F, 'El manifiesto se ofrece para «Compartir» en Android (title, text y url)', st.method === 'GET' && st.params?.title === 'st' && st.params?.text === 'sx' && st.params?.url === 'su', JSON.stringify(st.params || null));

    // así abre Android la app al compartir una canción desde Spotify
    const q = new URLSearchParams({ st: '', sx: `Listen to Flowers by Miley Cyrus on Spotify ${SPOT}` });
    await p.goto(`${URL0}?${q}`);
    await p.waitForSelector('.tr-song');
    await p.waitForTimeout(300);
    const card = await S(p, async () => ({ screen: window.__mpc.S.screen, search: location.search, name: document.querySelector('.tr-song-name')?.textContent || '', pair: document.querySelector('.tr-pair-card .btn')?.textContent || '', href: document.querySelector('.tr-open')?.getAttribute('href') || '', target: document.querySelector('.tr-open')?.target, first: document.querySelector('.tr-opt')?.textContent || '', pend: (await window.__mpc.db.getMeta('trPending'))?.sg?.url }));
    rec(F, 'Al compartir sin el ordenador conectado: nombre y artista, «Conectar y sacar la partitura» primero y, aparte, cantarla mientras suena',
      card.screen === 'sacar' && card.search === '' && /Flowers/.test(card.name) && /Miley Cyrus/.test(card.name) && /Conectar y sacar la partitura/.test(card.pair) && card.href === SPOT && card.target === '_blank' && /cántala tú mientras suena/.test(card.first) && card.pend === SPOT, JSON.stringify(card));

    // cantarla mientras suena (el micro falso es un saxo)
    await act(p, 'tr-start', 'canto');
    const ok = await p.waitForSelector('[data-ok]', { timeout: 5000 }).then(() => true, () => false);
    if (ok) await p.click('[data-ok]');
    await waitFor(p, () => window.__mpc.S.tr?.step === 'mic', 10000);
    const micTxt = await S(p, () => document.querySelector('.tr-rec')?.textContent || '');
    await p.waitForTimeout(8000);
    await act(p, 'tr-stop');
    await waitFor(p, () => window.__mpc.S.tr?.step === 'trim', 10000);
    await act(p, 'tr-go');
    await waitFor(p, () => window.__mpc.S.screen === 'editor' || !!window.__mpc.S.tr?.err, 120000);
    const ed = await S(p, () => ({ screen: window.__mpc.S.screen, title: window.__mpc.S.ed?.title, song: window.__mpc.S.ed?.from?.song, left: window.__mpc.S.trSong, err: window.__mpc.S.tr?.err }));
    rec(F, 'Se canta mientras suena y la partitura sale con el nombre de la canción', /en Spotify/.test(micTxt) && ed.screen === 'editor' && ed.title === 'Flowers' && ed.song?.url === SPOT && ed.left === null, JSON.stringify(ed));
    await act(p, 'ed-save');
    await waitFor(p, () => window.__mpc.S.screen === 'pieza' && !!document.querySelector('#score svg'), 15000);
    const pz = await S(p, () => ({ title: window.__mpc.S.piece?.title, a: document.querySelector('.orig-link a')?.getAttribute('href') || '', txt: document.querySelector('.orig-link')?.textContent || '' }));
    rec(F, 'Guardada en Mis melodías con «Escuchar la original en Spotify»', pz.title === 'Flowers' && pz.a === SPOT && /Spotify/.test(pz.txt), JSON.stringify(pz));

    // iPhone (y Android sin instalar): copiar el enlace y pegarlo
    await p.goto(URL0);
    await p.evaluate((t) => navigator.clipboard.writeText(t), YTM);
    await act(p, 'go-repertorio');
    await act(p, 'go-sacar');
    await act(p, 'tr-paste');
    await waitFor(p, () => !!window.__mpc.S.trSong, 5000);
    const pasted = await S(p, () => ({ sg: window.__mpc.S.trSong, pair: !!document.querySelector('.tr-pair-card #tr-pair-code'), href: document.querySelector('.tr-open')?.getAttribute('href'), btn: document.querySelector('.tr-open')?.textContent || '' }));
    rec(F, 'Pegar un enlace de YouTube Music lo reconoce y pide conectar el ordenador de casa para sacar su partitura', pasted.sg?.service === 'ytmusic' && pasted.pair && pasted.href === YTM && /YouTube Music/.test(pasted.btn), JSON.stringify(pasted));

    // portapapeles con otra cosa: queda la casilla, avisa si no es un enlace válido y acepta uno bueno
    await act(p, 'tr-song-clear');
    await S(p, () => navigator.clipboard.writeText('hola, esto no es un enlace'));
    await act(p, 'tr-paste');
    await p.waitForSelector('#tr-link');
    await p.waitForTimeout(300);
    const kept = await S(p, () => document.getElementById('tr-link').value);
    await act(p, 'tr-link-use');
    const err = await S(p, () => window.__mpc.S.tr?.err || '');
    await p.fill('#tr-link', `Escucha Hijo de la luna de Mecano en Spotify ${SPOT}`);
    await act(p, 'tr-link-use');
    const good = await S(p, () => window.__mpc.S.trSong);
    await p.fill('#tr-link', '').catch(() => {});
    await p.goto(`${URL0}?${new URLSearchParams({ sx: 'https://example.com/cancion' })}`);
    await p.waitForSelector('.tr-options');
    const bad = await S(p, () => ({ screen: window.__mpc.S.screen, song: window.__mpc.S.trSong, err: window.__mpc.S.tr?.err || '' }));
    rec(F, 'Casilla para pegar a mano: avisa con enlaces que no valen y acepta uno de Spotify',
      /no es un enlace/.test(kept) && /no es de Spotify/.test(err) && good?.title === 'Hijo de la luna' && good?.artist === 'Mecano' && bad.screen === 'sacar' && bad.song === null && /No he reconocido/.test(bad.err),
      JSON.stringify({ err: err.slice(0, 40), good, bad: bad.err.slice(0, 30) }));
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message);
  } finally { await b.close(); }
}

// Servidor de prueba que imita al ordenador de casa (server/servidor.py): misma API, notas ya preparadas.
function fakeHomeServer(port, key) {
  const truth = [60, 60, 67, 67, 69, 69, 67, 65, 65, 64, 64, 62, 62, 60];
  const beats = [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2];
  const notas = [];
  for (let s = 8; s < 20; s += 3) notas.push({ s, d: 0.4, m: 55, a: 0.4 }); // un poco de canto suelto al principio
  let t = 40; // la melodía, a 100 pulsos por minuto, en el minuto 0:40
  truth.forEach((m, i) => { notas.push({ s: +t.toFixed(3), d: +(beats[i] * 0.6 * 0.9).toFixed(3), m: m + 3, a: 0.7 }); t += beats[i] * 0.6; });
  const jobs = new Map();
  const seen = [];
  const searches = [];
  const audio = []; // trozos de la grabación pedidos
  const pulsos = Array.from({ length: 158 }, (_, k) => +(0.4 + k * 0.6).toFixed(3)); // golpes reales: 100 bpm, con la melodía encima
  // la grabación del trozo: un tono (distinto con y sin voz) y un golpe en cada pulso de la canción
  const wav = (inicio, dur, sr, f) => {
    const n = Math.round(dur * sr), b = Buffer.alloc(44 + n * 2);
    b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
    b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
    for (let i = 0; i < n; i++) {
      const t = inicio + i / sr;
      const near = pulsos.some((p) => t >= p && t < p + 0.012);
      b.writeInt16LE(Math.round(32767 * (near ? 0.8 : 0.15 * Math.sin(2 * Math.PI * f * i / sr))), 44 + i * 2);
    }
    return b;
  };
  const s = createServer((q, r) => {
    const cors = { 'Access-Control-Allow-Origin': q.headers.origin || '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Private-Network': 'true', 'Content-Type': 'application/json' };
    const send = (code, o) => { r.writeHead(code, cors); r.end(JSON.stringify(o)); };
    if (q.method === 'OPTIONS') { r.writeHead(204, cors); r.end(); return; }
    if (q.headers.authorization !== `Bearer ${key}`) return send(401, { error: 'Falta la clave de este móvil.' });
    if (q.method === 'POST' && q.url === '/api/canciones') {
      let b = ''; q.on('data', (c) => { b += c; });
      q.on('end', () => { const body = JSON.parse(b); seen.push(body); const id = 'j' + (jobs.size + 1); jobs.set(id, { n: 0, body }); send(202, { id, estado: 'cola', fase: 'En cola', progreso: 0 }); });
      return;
    }
    if (q.method === 'GET' && q.url.startsWith('/api/buscar?')) {
      const text = new URL(q.url, 'http://x').searchParams.get('q') || '';
      searches.push(text);
      const n = searches.length; // identificadores distintos en cada búsqueda (11 caracteres, como en YouTube)
      const id = (c) => (c + String(n).padStart(2, '0')).padEnd(11, c);
      return send(200, { resultados: [
        { id: n === 1 ? 'AbCdEfGhIjK' : id('M'), titulo: text, artista: 'Artista de prueba', canal: 'Artista de prueba', album: 'Álbum', segundos: 215, portada: 'https://lh3.googleusercontent.com/prueba=w120-h120', fuente: 'ytmusic' },
        { id: n === 1 ? 'ZyXwVuTsRqP' : id('Z'), titulo: `${text} · letra`, canal: 'Otro canal', segundos: 198 },
      ] });
    }
    const m = q.url.match(/^\/api\/canciones\/(\w+)$/);
    if (m && jobs.has(m[1])) {
      const j = jobs.get(m[1]); j.n++;
      if (j.n < 2) return send(200, { id: m[1], estado: 'trabajando', fase: 'Separando la voz…', progreso: 0.5 });
      const vid = (j.body.url.match(/v=([\w-]{11})/) || [])[1] || 'TESTprueba1';
      return send(200, { id: m[1], estado: 'listo', fase: 'Listo', progreso: 1, titulo: 'Estrellita (prueba)', artista: 'Banda de prueba', segundos: 95, notas, pulsos, tempo: 100, audio: 'yt_' + vid });
    }
    const am = q.url.match(/^\/api\/audio\/(yt_[\w-]{11})\?(.*)$/);
    if (q.method === 'GET' && am) {
      const p = Object.fromEntries(new URLSearchParams(am[2]));
      audio.push({ key: am[1], ...p });
      const body = p.tipo === 'inst' ? wav(+p.inicio, +p.dur, 11025, 330) : wav(+p.inicio, +p.dur, 8000, 220);
      r.writeHead(200, { ...cors, 'Content-Type': 'audio/wav', 'Content-Length': body.length });
      r.end(body);
      return;
    }
    send(404, { error: 'No existe.' });
  }).listen(port, '127.0.0.1');
  return { close: () => s.close(), seen, searches, audio };
}

async function flowCasa() {
  const F = 'Chromium · El ordenador de casa';
  const PORT_CASA = 41995;
  const KEY = 'clave-de-prueba-' + 'x'.repeat(24);
  const casa = fakeHomeServer(PORT_CASA, KEY);
  // El servidor de imitación corre en 127.0.0.1. Contra la app publicada (https), Chrome bloquea que una web pública
  // llame a la red local (Local Network Access); solo en este navegador de pruebas se desactiva esa comprobación.
  // El camino real (relé público de Tailscale) se prueba con tests/e2e/casa_real.mjs.
  const extra = REMOTE ? ['--disable-features=LocalNetworkAccessChecks'] : [];
  const { b, ctx, p, errors } = await newPage(chromium, devices['Pixel 7'], ['--autoplay-policy=no-user-gesture-required', ...extra]);
  const code = (u, k) => Buffer.from(JSON.stringify({ u, k })).toString('base64url');
  const SPOT = 'https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=prueba';
  try {
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(URL0).origin }).catch(() => {});
    // 1) emparejar con el enlace del QR
    await p.goto(`${URL0}#emparejar=${code(`http://127.0.0.1:${PORT_CASA}`, KEY)}`);
    await p.waitForSelector('.modal');
    const paired = await S(p, async () => ({ hash: location.hash, modal: document.querySelector('.modal')?.textContent || '', saved: await window.__mpc.db.getMeta('servidor') }));
    rec(F, 'El QR del ordenador empareja el móvil y la clave desaparece de la barra de direcciones', paired.hash === '' && /Conectado con el ordenador de casa/.test(paired.modal) && paired.saved?.k === KEY, JSON.stringify({ hash: paired.hash, u: paired.saved?.u }));

    // 2) compartir una canción → el ordenador de casa saca las notas → elegir trozo → editor
    await p.goto(`${URL0}?${new URLSearchParams({ sx: `Listen to Flowers by Miley Cyrus on Spotify ${SPOT}` })}`);
    const sawWork = await waitFor(p, () => window.__mpc.S.tr?.step === 'srv' && !!document.getElementById('tr-prog') && !document.querySelector('.tr-open'), 5000);
    const opened = await waitFor(p, () => window.__mpc.S.screen === 'pieza' && window.__mpc.S.pieceOrig?.from?.kind === 'servidor' && !!document.querySelector('#score svg'), 20000);
    const ed = await S(p, async () => { const pc = window.__mpc.S.pieceOrig; return { title: pc.title, from: pc.from, notes: pc.notes.filter((n) => n.midi !== null).map((n) => n.midi), bpm: pc.bpm, key: pc.key, saved: ((await window.__mpc.db.getMeta('myPieces')) || []).filter((x) => x.id === pc.id).length, toast: document.getElementById('toast')?.textContent || '' }; });
    rec(F, 'Al compartir, el ordenador de casa empieza solo (sin tocar nada ni abrir YouTube), coge el trozo donde más se canta y abre la partitura ya guardada',
      sawWork && opened && ed.from?.start >= 25 && ed.from?.start <= 40 && ed.from?.len === 30 && ed.saved === 1 && /Lista/.test(ed.toast) && casa.seen[0]?.url === SPOT && casa.seen[0]?.titulo === 'Flowers',
      JSON.stringify({ start: ed.from?.start, len: ed.from?.len, saved: ed.saved, toast: ed.toast, sent: casa.seen[0] }));
    const truth = [60, 60, 67, 67, 69, 69, 67, 65, 65, 64, 64, 62, 62, 60];
    const sh = ed.notes.length ? ed.notes[0] - truth[0] : 0;
    const same = ed.notes.filter((m, i) => truth[i] !== undefined && m - truth[i] === sh).length;
    rec(F, 'Escribe la partitura con las notas del ordenador, el nombre y el enlace de la canción', ed.title === 'Flowers' && ed.from?.kind === 'servidor' && ed.from?.song?.url === SPOT && same >= 12 && Math.abs(ed.bpm - 100) <= 2,
      `${same}/${truth.length} notas · ${ed.bpm} bpm · ${ed.key} · desde ${ed.from?.start} s`);

    // 3) clave mala y ordenador apagado
    await p.evaluate((u) => window.__mpc.db.setMeta('servidor', { u, k: 'otra-clave-que-no-vale-xxxxxxxx' }), `http://127.0.0.1:${PORT_CASA}`);
    await p.goto(`${URL0}?${new URLSearchParams({ sx: SPOT })}`);
    await waitFor(p, () => !!window.__mpc.S.tr?.err, 10000);
    const bad = await S(p, async () => ({ err: window.__mpc.S.tr.err, srv: window.__mpc.S.srv, saved: await window.__mpc.db.getMeta('servidor'), pair: !!document.querySelector('.tr-pair-card') }));
    await p.evaluate(() => window.__mpc.db.setMeta('servidor', { u: 'http://127.0.0.1:41996', k: 'clave-de-prueba-xxxxxxxxxxxxxxxxxxxxxxxx' }));
    await p.goto(`${URL0}?${new URLSearchParams({ sx: SPOT })}`);
    await waitFor(p, () => !!window.__mpc.S.tr?.err, 20000);
    const off = await S(p, () => ({ err: window.__mpc.S.tr.err, retry: document.querySelector('[data-act=tr-srv]')?.textContent || '' }));
    rec(F, 'Si la clave no vale pide volver a conectar; si el ordenador está apagado lo dice y deja reintentar',
      /no reconoce/.test(bad.err) && bad.srv === null && !bad.saved && bad.pair && /no responde/.test(off.err) && /cantarla/.test(off.err) && /Volver a intentarlo/.test(off.retry), `${bad.err.slice(0, 50)} | ${off.err.slice(0, 60)}`);

    // 4) desconectar y volver a conectar pegando el código
    await act(p, 'tr-unpair');
    await p.click('.modal [data-y]');
    await waitFor(p, () => !window.__mpc.S.srv, 5000);
    const gone = await S(p, async () => ({ srv: window.__mpc.S.srv, saved: await window.__mpc.db.getMeta('servidor'), btn: !!document.querySelector('[data-act=tr-srv]'), pair: document.querySelector('.tr-pair-card .btn')?.textContent || '' }));
    const nSeen = casa.seen.length;
    await p.fill('#tr-pair-code', 'esto no vale');
    await act(p, 'tr-pair-use');
    const badCode = await S(p, () => window.__mpc.S.tr.err || '');
    await p.fill('#tr-pair-code', code(`http://127.0.0.1:${PORT_CASA}`, KEY));
    await act(p, 'tr-pair-use');
    await waitFor(p, () => !!window.__mpc.S.srv, 5000);
    const back = await S(p, () => window.__mpc.S.srv?.k);
    const cont = await waitFor(p, (u) => window.__mpc.S.screen === 'pieza' && window.__mpc.S.pieceOrig?.from?.song?.url === u, 20000, SPOT);
    rec(F, 'Desconectar y conectar pegando el código: sigue sola con la canción que esperaba', gone.srv === null && !gone.saved && !gone.btn && /Conectar y sacar la partitura/.test(gone.pair) && /no vale/.test(badCode) && back === KEY && cont && casa.seen.length === nSeen + 1 && casa.seen.at(-1)?.url === SPOT,
      JSON.stringify({ gone: gone.srv, badCode: badCode.slice(0, 30), sent: casa.seen.at(-1)?.url }));

    // 5) sin conectar, llega un enlace de YouTube; se conecta con el QR del ordenador y la saca sola
    const YT = 'https://www.youtube.com/watch?v=AbCdEfGhIjK';
    await p.evaluate(() => window.__mpc.db.setMeta('servidor', null));
    await p.goto(`${URL0}?${new URLSearchParams({ sx: `Mi canción favorita ${YT}` })}`);
    await p.waitForSelector('.tr-pair-card');
    await p.goto('about:blank'); // el QR abre la app de nuevo
    await p.goto(`${URL0}#emparejar=${code(`http://127.0.0.1:${PORT_CASA}`, KEY)}`);
    const qr = await waitFor(p, (u) => window.__mpc.S.screen === 'pieza' && window.__mpc.S.pieceOrig?.from?.song?.url === u, 20000, YT);
    const qrSt = await S(p, () => ({ screen: window.__mpc.S.screen, hash: location.hash }));
    const sentQr = casa.seen.at(-1)?.url;
    // y con la app ya abierta en esa pestaña (solo cambia el #)
    const YT2 = 'https://youtu.be/ZyXwVuTsRqP';
    await p.evaluate(() => window.__mpc.db.setMeta('servidor', null));
    await p.goto(`${URL0}?${new URLSearchParams({ sx: YT2 })}`);
    await p.waitForSelector('.tr-pair-card');
    await p.evaluate((c) => { location.hash = 'emparejar=' + c; }, code(`http://127.0.0.1:${PORT_CASA}`, KEY));
    const qr2 = await waitFor(p, (u) => window.__mpc.S.screen === 'pieza' && window.__mpc.S.pieceOrig?.from?.song?.url === u && location.hash === '', 20000, YT2);
    rec(F, 'Con un enlace de YouTube esperando, conectar con el QR saca su partitura sin más pasos (app recién abierta o ya abierta)',
      qr && qrSt.screen === 'pieza' && qrSt.hash === '' && sentQr === YT && qr2 && casa.seen.at(-1)?.url === YT2, JSON.stringify({ ...qrSt, sentQr, qr2, sent2: casa.seen.at(-1)?.url }));
    // la clave mala (401) y el ordenador apagado los provoca la prueba: Chrome los anota como «Failed to load resource»
    const real = errors.filter((x) => !/Failed to load resource: (the server responded with a status of 401|net::ERR_CONNECTION_REFUSED)/.test(x));
    rec(F, 'Sin errores de JavaScript', real.length === 0, real.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message);
  } finally { await b.close(); casa.close(); }
}

async function flowBuscar() {
  const F = 'Chromium · Buscador';
  const PORT_CASA = 41997;
  const KEY = 'clave-de-prueba-' + 'y'.repeat(24);
  const casa = fakeHomeServer(PORT_CASA, KEY);
  const extra = REMOTE ? ['--disable-features=LocalNetworkAccessChecks'] : [];
  const { b, p, errors } = await newPage(chromium, devices['Pixel 7'], ['--autoplay-policy=no-user-gesture-required', ...extra]);
  // las portadas de YouTube Music: una imagen de prueba, sin salir a internet
  const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
  await p.route('https://lh3.googleusercontent.com/**', (r) => r.fulfill({ status: 200, contentType: 'image/png', body: PNG }));
  const titles = () => S(p, () => [...document.querySelectorAll('#rep-results .piece-card b')].map((x) => x.textContent));
  try {
    await p.goto(URL0);
    await act(p, 'go-buscar');
    await p.waitForSelector('#rep-q');
    const focused = await S(p, () => document.activeElement?.id === 'rep-q' && window.__mpc.S.screen === 'repertorio');
    rec(F, 'La búsqueda de la portada abre Tocar canciones con el cursor en el buscador', focused);

    await p.type('#rep-q', 'estrellita', { delay: 20 });
    const t1 = await titles();
    const hidden = await S(p, () => document.getElementById('rep-browse').hidden && document.activeElement?.id === 'rep-q');
    rec(F, 'Busca mientras escribe, sin cerrar el teclado, y pone primero lo que empieza igual', t1.length >= 2 && t1.every((t) => /estrellita/i.test(t)) && /^Estrellita/.test(t1[0]) && hidden, t1.join(' | '));

    await p.fill('#rep-q', 'FRERE jacques');
    const t2 = await titles();
    rec(F, 'Encuentra sin tildes ni mayúsculas y por el nombre original', t2.some((t) => /Campanero/.test(t)), t2.join(' | '));

    await p.fill('#rep-q', 'cancion que no existe zzq');
    const none = await S(p, () => ({ txt: document.querySelector('.search-none')?.textContent || '', sacar: !!document.querySelector('#rep-results [data-act=go-sacar]'), web: document.querySelector('#rep-results [data-act=rep-web]')?.textContent || '' }));
    rec(F, 'Si no está, lo dice y ofrece buscarla en YouTube u otras formas de sacarle la partitura', /No tengo/.test(none.txt) && none.sacar && /en YouTube/.test(none.web), JSON.stringify(none));

    await act(p, 'rep-clear');
    const back = await S(p, () => ({ n: document.querySelectorAll('#rep-results .piece-card').length, chips: !document.getElementById('rep-browse').hidden, q: document.getElementById('rep-q').value }));
    rec(F, 'Borrar la búsqueda vuelve a la lista completa', back.n >= 40 && back.chips && back.q === '', JSON.stringify(back));

    // sin el ordenador conectado: «Buscar en YouTube» pide conectarlo y después busca solo
    await p.fill('#rep-q', 'Mi canción favorita');
    await act(p, 'rep-web');
    await p.waitForSelector('.tr-pair-card');
    const pairTxt = await S(p, () => document.querySelector('.tr-pair-card .btn')?.textContent || '');
    await p.fill('#tr-pair-code', Buffer.from(JSON.stringify({ u: `http://127.0.0.1:${PORT_CASA}`, k: KEY })).toString('base64url'));
    await act(p, 'tr-pair-use');
    await p.waitForSelector('[data-act=rep-web-pick]', { timeout: 10000 });
    rec(F, 'Sin conectar, «Buscar en YouTube» pide conectar el ordenador y luego busca solo', /Conectar y buscarla/.test(pairTxt) && casa.searches.length === 1, pairTxt);
    const web = await S(p, () => [...document.querySelectorAll('[data-act=rep-web-pick] b')].map((x) => x.textContent));
    rec(F, 'Con el ordenador de casa busca la canción en YouTube', web.length === 2 && casa.searches[0] === 'Mi canción favorita', web.join(' | '));
    const cover = await S(p, () => { const i = document.querySelector('[data-act=rep-web-pick] img.pc-cover'); return { src: i?.getAttribute('src') || '', ref: i?.getAttribute('referrerpolicy'), artist: document.querySelector('[data-act=rep-web-pick] small')?.textContent || '' }; });
    rec(F, 'Los resultados salen con portada y artista, como en YouTube Music', /^https:\/\/lh3\.googleusercontent\.com\//.test(cover.src) && cover.ref === 'no-referrer' && /Artista de prueba/.test(cover.artist), JSON.stringify(cover));
    await act(p, 'rep-web-pick', 'AbCdEfGhIjK');
    const wait = await waitFor(p, () => window.__mpc.S.tr?.step === 'srv' && !!document.querySelector('.tr-wait .tr-corchi svg') && /Mi canción favorita/.test(document.querySelector('.tr-wait-song')?.textContent || ''), 5000);
    const auto = await waitFor(p, () => window.__mpc.S.screen === 'pieza' && window.__mpc.S.pieceOrig?.from?.song?.url === 'https://www.youtube.com/watch?v=AbCdEfGhIjK' && !!document.querySelector('#score svg'), 20000);
    const sent = casa.seen[0] || {};
    const pc1 = await S(p, () => ({ title: window.__mpc.S.pieceOrig.title, id: window.__mpc.S.pieceOrig.id, start: window.__mpc.S.pieceOrig.from.start, artist: window.__mpc.S.pieceOrig.from.song.artist, retrim: !!document.querySelector('[data-act=pz-retrim]') }));
    rec(F, 'Al elegir una, espera con Corchi y la partitura sale sola: guardada en Mis canciones y abierta para tocar (sin elegir trozo ni pasar por el editor)',
      wait && auto && sent.url === 'https://www.youtube.com/watch?v=AbCdEfGhIjK' && sent.titulo === 'Mi canción favorita' && pc1.title === 'Mi canción favorita' && pc1.artist === 'Artista de prueba' && pc1.retrim, JSON.stringify({ sent, ...pc1 }));

    // tocar encima de la grabación: el trozo (la original y sin voz) se guarda con la pieza y el atril va con él
    const au = await S(p, async () => {
      const pc = window.__mpc.S.pieceOrig; const r = await window.__mpc.db.getMeta('pzAudio:' + pc.id);
      return { beats: pc.from.beats?.length || 0, audio: pc.from.audio, semis: pc.from.semis, clip: pc.from.clip, bpm: pc.bpm, mix: r?.mix?.byteLength || 0, inst: r?.inst?.byteLength || 0 };
    });
    const reqs = casa.audio.slice();
    rec(F, 'Guarda con la pieza el trozo de la grabación (la original y sin voz) en el tono de la partitura y con sus golpes reales',
      au.beats >= 8 && au.audio === 'yt_AbCdEfGhIjK' && !!au.clip && au.mix > 1000 && au.inst > 1000 && au.mix !== au.inst && reqs.length === 2 && reqs.some((x) => x.tipo === 'mix') && reqs.some((x) => x.tipo === 'inst')
        && reqs.every((x) => +x.inicio === au.clip.start && +x.dur === au.clip.dur && +x.semitonos === au.semis) && Math.abs(au.bpm - 100) <= 1, JSON.stringify({ ...au, reqs }));
    await act(p, 'atril');
    await p.waitForSelector('#atril-score svg', { timeout: 20000 });
    await p.waitForSelector('[data-act=atril-src]', { timeout: 5000 });
    const srcs = await S(p, () => [...document.querySelectorAll('[data-act=atril-src]')].map((x) => x.dataset.id + (x.classList.contains('on') ? '*' : '')));
    await act(p, 'atril-src', 'inst');
    await act(p, 'atril-tempo', 'lento');
    await act(p, 'atril-go', 'tempo');
    const playing = await waitFor(p, () => window.__mpc.AT.state === 'play' && window.__mpc.AT.el?.currentTime > 0, 15000);
    const used = await S(p, async () => (await (await fetch(window.__mpc.AT.url)).arrayBuffer()).byteLength);
    const s1 = await S(p, () => ({ t: window.__mpc.AT.el?.currentTime, idx: window.__mpc.AT.idx, rate: window.__mpc.AT.el?.playbackRate, pitch: window.__mpc.AT.el?.preservesPitch }));
    await p.waitForTimeout(2500);
    const s2 = await S(p, () => ({ t: window.__mpc.AT.el?.currentTime, idx: window.__mpc.AT.idx }));
    await act(p, 'atril-stop');
    const stopped = await S(p, () => ({ el: window.__mpc.AT.el, url: window.__mpc.AT.url }));
    const adv = s2.t - s1.t;
    rec(F, 'En el atril elige qué suena; «Sin voz» en «Lento» suena la grabación sin voz al 75 % sin cambiar el tono y la partitura avanza con ella',
      srcs.join() === 'mix*,inst,base' && playing && used === au.inst && s1.rate === 0.75 && s1.pitch === true && adv > 1.4 && adv < 2.3 && s2.idx > s1.idx && stopped.el === null && stopped.url === '',
      JSON.stringify({ srcs, used, s1, s2, adv: +adv.toFixed(2) }));
    await p.waitForSelector('[data-act=atril-go][data-id=tempo]', { timeout: 5000 });
    await act(p, 'atril-src', 'mix');
    await act(p, 'atril-tempo', 'normal');
    await act(p, 'atril-go', 'tempo');
    const fin = await waitFor(p, () => window.__mpc.AT.state === 'done', 30000);
    const end = await S(p, () => ({ state: window.__mpc.AT.state, el: window.__mpc.AT.el, prog: document.getElementById('at-prog')?.style.width }));
    rec(F, '«La canción» a velocidad normal: suena entera con la partitura y al acabar sale la fiesta', fin && end.el === null && end.prog === '100%', JSON.stringify(end));
    await act(p, 'atril-exit');
    await p.waitForFunction(() => window.__mpc.S.screen === 'pieza', null, { timeout: 5000 });

    // escribir sin tocar ningún botón: busca solo, una vez, al dejar de escribir
    await p.goBack();
    await p.waitForSelector('#rep-q');
    await p.waitForSelector('[data-act=rep-web-pick]', { timeout: 10000 });
    const have = await S(p, () => document.querySelector('[data-act=rep-web-pick][data-id=AbCdEfGhIjK] .pc-have')?.textContent || '');
    rec(F, 'Al volver, la búsqueda sigue ahí y marca la que ya tiene', /Ya la tienes/.test(have), JSON.stringify({ have }));
    const nSeen = casa.seen.length;
    await act(p, 'rep-web-pick', 'AbCdEfGhIjK');
    await waitFor(p, () => window.__mpc.S.screen === 'pieza', 5000);
    const again = await S(p, async () => ({ id: window.__mpc.S.pieceOrig.id, n: ((await window.__mpc.db.getMeta('myPieces')) || []).length }));
    rec(F, 'Si ya la tiene, la abre al momento (no la vuelve a sacar ni la repite)', again.id === pc1.id && casa.seen.length === nSeen && again.n === 1, JSON.stringify(again));

    // una canción sacada antes de poder tocar encima (sin la grabación): ofrece rehacerla y la sustituye
    await S(p, async () => {
      const db = window.__mpc.db, l = await db.getMeta('myPieces');
      const { clip, beats, audio, semis, ...old } = l[0].from; l[0] = { ...l[0], from: old };
      await db.setMeta('myPieces', l); await db.setMeta('pzAudio:' + l[0].id, null); window.__mpc.S.myPieces = l;
      window.__mpc.S.piece = window.__mpc.S.pieceOrig = l[0]; window.__mpc.render();
    });
    await p.waitForSelector('[data-act=pz-upgrade]', { timeout: 5000 });
    const nUp = casa.seen.length, nAu = casa.audio.length;
    await act(p, 'pz-upgrade');
    const up = await waitFor(p, () => window.__mpc.S.screen === 'pieza' && !!window.__mpc.S.pieceOrig?.from?.clip, 20000);
    const upd = await S(p, async () => ({ id: window.__mpc.S.pieceOrig.id, n: ((await window.__mpc.db.getMeta('myPieces')) || []).length, audio: !!(await window.__mpc.db.getMeta('pzAudio:' + window.__mpc.S.pieceOrig.id))?.mix, link: !!document.querySelector('[data-act=pz-upgrade]') }));
    rec(F, 'Una canción de antes (sin la grabación) ofrece «Con la canción de verdad» y se rehace en su sitio, sin repetirse',
      up && upd.id === pc1.id && upd.n === 1 && upd.audio && !upd.link && casa.seen.length === nUp + 1 && casa.audio.length === nAu + 2, JSON.stringify(upd));

    // dos versiones de la partitura: completa (con semicorcheas) y más fácil (corcheas), con los mismos golpes
    await S(p, async () => {
      const { notesToAbc } = await import('./js/music/abc.js');
      const db = window.__mpc.db, l = await db.getMeta('myPieces');
      const busy = l[0].notes.flatMap((n) => (n.midi !== null && n.d === 1 ? [{ midi: n.midi, d: 0.25 }, { midi: n.midi, d: 0.25 }, { midi: n.midi + 2, d: 0.5 }] : [n]));
      l[0] = { ...l[0], notes: busy, abc: notesToAbc(busy, { meter: 4, key: l[0].key }) };
      delete l[0].ver;
      await db.setMeta('myPieces', l); window.__mpc.S.myPieces = l;
    });
    await p.evaluate((id) => window.__mpc.A['open-piece']({ dataset: { id } }), pc1.id);
    await p.waitForSelector('[data-act=pz-ver]', { timeout: 5000 });
    const v0 = await S(p, () => ({ btns: [...document.querySelectorAll('[data-act=pz-ver]')].map((b) => b.dataset.id + (b.classList.contains('sel') ? '*' : '') + ':' + (b.querySelector('small')?.textContent || '')), n: window.__mpc.S.piece.notes.filter((x) => x.midi !== null).length, total: window.__mpc.S.piece.notes.reduce((a, x) => a + x.d, 0) }));
    await act(p, 'pz-ver', 'facil');
    await p.waitForSelector('#score svg', { timeout: 10000 });
    await waitFor(p, async () => (await window.__mpc.db.getMeta('myPieces')).find((x) => x.id === window.__mpc.S.pieceOrig.id)?.ver === 'facil', 5000);
    const v1 = await S(p, async () => {
      const pc = window.__mpc.S.piece, l = await window.__mpc.db.getMeta('myPieces');
      return { easy: !!pc.easy, n: pc.notes.filter((x) => x.midi !== null).length, total: pc.notes.reduce((a, x) => a + x.d, 0), short: pc.notes.filter((x) => x.d < 0.5).length, sel: document.querySelector('[data-act=pz-ver].sel')?.dataset.id, saved: l.find((x) => x.id === pc.id)?.ver, full: l.find((x) => x.id === pc.id)?.notes.filter((x) => x.midi !== null).length, id: pc.id };
    });
    rec(F, 'Partitura «Completa» o «Más fácil»: la fácil quita las semicorcheas, dura lo mismo (sigue a la grabación) y se recuerda con la canción',
      v0.btns.length === 2 && /^completa\*/.test(v0.btns[0]) && v1.easy && v1.n < v0.n && v1.short === 0 && Math.abs(v1.total - v0.total) < 1e-6 && v1.sel === 'facil' && v1.saved === 'facil' && v1.id === pc1.id && v1.full > v1.n,
      JSON.stringify({ v0, v1 }));
    await act(p, 'atril');
    await p.waitForSelector('#atril-score svg', { timeout: 20000 });
    await p.waitForSelector('[data-act=atril-ver]', { timeout: 5000 });
    const av = await S(p, () => [...document.querySelectorAll('[data-act=atril-ver]')].map((x) => x.dataset.id + (x.classList.contains('on') ? '*' : '')));
    await act(p, 'atril-go', 'tempo');
    const finE = await waitFor(p, () => window.__mpc.AT.state === 'done', 30000);
    const endE = await S(p, () => ({ state: window.__mpc.AT.state, prog: document.getElementById('at-prog')?.style.width, easy: !!window.__mpc.S.piece.easy }));
    await p.waitForSelector('[data-act=atril-again]', { timeout: 5000 }).catch(() => {});
    await act(p, 'atril-exit');
    await p.waitForFunction(() => window.__mpc.S.screen === 'pieza', null, { timeout: 5000 });
    await act(p, 'pz-ver', 'completa');
    await waitFor(p, async () => (await window.__mpc.db.getMeta('myPieces')).find((x) => x.id === window.__mpc.S.pieceOrig.id)?.ver === 'completa', 5000);
    const backV = await S(p, async () => ({ easy: !!window.__mpc.S.piece.easy, n: window.__mpc.S.piece.notes.filter((x) => x.midi !== null).length, saved: (await window.__mpc.db.getMeta('myPieces')).find((x) => x.id === window.__mpc.S.pieceOrig.id)?.ver }));
    rec(F, 'En el atril sale la versión elegida; con la canción llega al final con la fácil; y se puede volver a la completa',
      av.join() === 'completa,facil*' && finE && endE.prog === '100%' && endE.easy && !backV.easy && backV.n === v0.n && backV.saved === 'completa', JSON.stringify({ av, endE, backV }));

    // con la guitarra, la canción puede ir en otro tono: el ordenador de casa da la grabación movida y se guarda aparte
    const nAuG = casa.audio.length;
    await act(p, 'pz-inst', 'guitarra');
    await waitFor(p, () => window.__mpc.S.instrument === 'guitarra' && !!document.querySelector('#score svg'), 15000);
    const gm = await S(p, () => ({ move: window.__mpc.S.pieceMove, semis: window.__mpc.S.pieceOrig.from.semis || 0, key: window.__mpc.S.pieceShow.key, txt: document.querySelector('.sax-key')?.textContent || '' }));
    if (gm.move) await waitFor(p, async () => !!(await window.__mpc.db.getMeta(`pzAudio:${window.__mpc.S.pieceOrig.id}:${(window.__mpc.S.pieceOrig.from.semis || 0) + window.__mpc.S.pieceMove}`)), 15000);
    const gAsk = casa.audio.slice(nAuG).map((x) => `${x.tipo}:${x.semitonos}`);
    await act(p, 'atril');
    await p.waitForSelector('#atril-score svg', { timeout: 20000 });
    const gSong = await waitFor(p, () => !!window.__mpc.AT.song, 10000);
    const gAt = await S(p, () => ({ semis: window.__mpc.AT.song?.semis, has: !!window.__mpc.AT.song?.inst }));
    await act(p, 'atril-exit');
    await p.waitForFunction(() => window.__mpc.S.screen === 'pieza', null, { timeout: 5000 });
    await act(p, 'pz-inst', 'saxo');
    rec(F, 'Con la guitarra, la canción va en un tono fácil de guitarra; si hay que moverla (±4 como mucho), pide al ordenador de casa la grabación movida y el atril suena con ella',
      ['C', 'G', 'D', 'A', 'E', 'Am', 'Em', 'Dm'].includes(gm.key) && Math.abs(gm.semis + gm.move) <= 4 && gSong && gAt.has && gAt.semis === gm.semis + gm.move &&
      (gm.move === 0 ? gAsk.length === 0 : gAsk.sort().join() === `inst:${gm.semis + gm.move},mix:${gm.semis + gm.move}` && /más (aguda|grave)/.test(gm.txt)), JSON.stringify({ ...gm, gAsk, gAt }));

    // «Otro trozo»: elige dónde empieza y se cambia esa misma canción
    await act(p, 'pz-retrim');
    await waitFor(p, () => window.__mpc.S.tr?.step === 'srvtrim', 20000);
    const st0 = await S(p, () => window.__mpc.S.tr.start);
    await p.evaluate(() => { const r = document.getElementById('tr-start'); r.value = '0'; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); });
    await act(p, 'tr-srv-go');
    const re = await waitFor(p, () => window.__mpc.S.screen === 'pieza' && window.__mpc.S.pieceOrig?.from?.start === 0, 15000);
    const after1 = await S(p, async () => ({ id: window.__mpc.S.pieceOrig.id, n: ((await window.__mpc.db.getMeta('myPieces')) || []).length, start: window.__mpc.S.pieceOrig.from.start }));
    rec(F, '«Otro trozo» vuelve a la canción, deja elegir dónde empieza y cambia esa misma partitura', re && st0 === pc1.start && after1.id === pc1.id && after1.n === 1, JSON.stringify({ st0, ...after1 }));

    // en segundo plano: elige otra y se va a tocar; al acabar se guarda sola y avisa
    await p.goBack();
    await p.waitForSelector('#rep-q');
    const nS = casa.searches.length;
    await p.fill('#rep-q', '');
    await p.type('#rep-q', 'Canción para luego', { delay: 60 });
    await p.waitForSelector('[data-act=rep-web-pick] .pc-cover', { timeout: 10000 });
    await p.waitForTimeout(1200);
    const typed = { busquedas: casa.searches.length - nS, q: casa.searches.at(-1) };
    rec(F, 'Escribiendo, busca sola al dejar de escribir: una sola búsqueda y sin tocar ningún botón', typed.busquedas === 1 && typed.q === 'Canción para luego', JSON.stringify(typed));
    const idLater = await S(p, () => document.querySelector('[data-act=rep-web-pick]').dataset.id);
    await act(p, 'rep-web-pick', idLater);
    await p.waitForSelector('.tr-wait [data-act=go-home]');
    await act(p, 'go-home');
    const bg = await waitFor(p, async () => ((await window.__mpc.db.getMeta('myPieces')) || []).some((x) => x.title === 'Canción para luego'), 20000);
    const bgSt = await S(p, () => ({ screen: window.__mpc.S.screen, toast: document.getElementById('toast')?.textContent || '' }));
    rec(F, 'Si se va a tocar otra cosa mientras espera, la canción se guarda sola en Mis canciones y avisa', bg && bgSt.screen === 'home' && /ya está en Mis canciones/.test(bgSt.toast), JSON.stringify(bgSt));
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message);
  } finally { await b.close(); casa.close(); }
}

const srv = REMOTE ? { close() {} } : await serve(PORT);
// La sincronía mide milisegundos: va la primera, antes de los recorridos que ponen el procesador a tope (sacar notas)
// ------------------------------------------------------------------ atril en tablet: tocar sin soltar el saxo
async function flowAtril() {
  const F = 'Chromium · Tablet y atril';
  const fake = join(ROOT, 'tests', 'fixtures', 'sax_take.wav');
  const { b, p, errors } = await newPage(chromium, devices['Galaxy Tab S4 landscape'], ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${fake}`, '--autoplay-policy=no-user-gesture-required']);
  try {
    await p.goto(URL0);
    await p.waitForSelector('#hello-name');
    await p.fill('#hello-name', 'Lucía');
    await act(p, 'hello-ok');
    await p.waitForTimeout(300);
    const hello = await S(p, () => ({ h1: document.querySelector('.hero-text h1')?.textContent, tiles: document.querySelectorAll('.home-big .tile').length, bg: getComputedStyle(document.body).backgroundImage.includes('fondo.svg'), mascot: !!document.querySelector('.hero-mascot svg') }));
    const kid0 = await S(p, () => window.__mpc.db.getMeta('kid'));
    rec(F, 'Portada para ella: la saluda por su nombre (guardado), con Corchi, fondo de dibujos y tres tarjetas', hello.h1 === '¡Hola, Lucía!' && kid0?.name === 'Lucía' && hello.tiles === 3 && hello.bg && hello.mascot, JSON.stringify(hello));

    await act(p, 'go-repertorio');
    await p.waitForSelector('.piece-card');
    const cols = await S(p, () => { const c = [...document.querySelectorAll('.piece-card')].slice(0, 2).map((x) => x.getBoundingClientRect()); return { two: Math.abs(c[0].top - c[1].top) < 2 && c[1].left > c[0].right, words: document.querySelector('.pc-level')?.textContent }; });
    rec(F, 'Lista de canciones en dos columnas en la tablet, con la dificultad en palabras', cols.two && cols.words === 'Fácil', JSON.stringify(cols));
    await act(p, 'open-piece', 'luces');
    await p.waitForSelector('#score svg');
    await act(p, 'atril');
    await p.waitForSelector('#atril-score svg', { timeout: 20000 });
    await p.waitForSelector('.at-mode');
    const at = await S(p, () => {
      const S0 = window.__mpc.S;
      const order = S0.pieceShowParsed.order;
      const notes = [...document.querySelectorAll('#atril-score .abcjs-note')];
      const colored = notes.filter((n) => getComputedStyle(n.querySelector('path') || n).fill !== 'rgb(42, 33, 80)').length;
      const first = order.find((n) => !n.rest);
      const lines = new Set(notes.map((n) => (n.getAttribute('class').match(/abcjs-l(\d+)/) || [])[1])).size;
      return { drawn: document.querySelectorAll('#atril-score .abcjs-note, #atril-score .abcjs-rest').length, parsed: order.length, colored, notes: notes.length, lines,
        side: document.querySelector('.at-note')?.textContent.trim(), firstName: first.name, fing: !!document.querySelector('.at-side .sax-fing'),
        staffH: document.querySelector('#atril-score .abcjs-staff')?.getBoundingClientRect().height || 0 };
    });
    rec(F, 'Atril: partitura entera, grande (2 compases por línea), con un color por nota; al lado, la primera nota y su digitación',
      at.drawn === at.parsed && at.colored === at.notes && at.lines >= 4 && at.side.startsWith(at.firstName) && at.fing && at.staffH > 50, JSON.stringify(at));

    // Sin internet y sin los sonidos guardados: avisa y deja elegir otra vez (antes se quedaba en «1»)
    // (se hace fallar la descarga dentro de la página: así vale también con el service worker del enlace publicado)
    await S(p, () => { const of = window.fetch; window.__of = of; window.fetch = (u, o) => (/samples\/.*\.mp3/.test(String(u?.url || u)) ? Promise.reject(new TypeError('Failed to fetch')) : of(u, o)); });
    await act(p, 'atril-go', 'tempo');
    const noSnd = await waitFor(p, () => /Me faltan los sonidos/.test(document.querySelector('.modal')?.textContent || ''), 20000);
    const noSndSt = await S(p, () => ({ state: window.__mpc.AT.state, ov: !document.getElementById('at-ov').hidden, playing: window.__mpc.audio.transport.playing }));
    if (await p.locator('.modal [data-ok]').count()) await p.click('.modal [data-ok]');
    await S(p, () => { window.fetch = window.__of; });
    rec(F, 'Sin internet y sin sonidos guardados, «Con música» avisa con un mensaje claro y vuelve a la elección (no se queda parado)',
      noSnd && noSndSt.state === 'ready' && noSndSt.ov && !noSndSt.playing, JSON.stringify(noSndSt));

    // «Con música»: cuenta, suena y la nota marcada avanza; la línea sube sola (también tras el fallo de red)
    await act(p, 'atril-go', 'tempo');
    const played = await waitFor(p, () => window.__mpc.AT.state === 'play', 20000);
    const i0 = await S(p, () => window.__mpc.AT.idx);
    await p.waitForTimeout(9000);
    const tm = await S(p, () => ({ idx: window.__mpc.AT.idx, bubble: !!document.querySelector('#atril-score .now-bubble'), scroll: document.getElementById('atril-scroll').scrollTop, side: document.querySelector('.at-note')?.textContent.trim(), ov: document.getElementById('at-ov').hidden, playing: window.__mpc.audio.transport.playing }));
    rec(F, '«Con música»: tras la cuenta suena la canción, la burbuja avanza nota a nota y la línea siguiente sube sola (sin tocar la pantalla)',
      played && tm.playing && tm.ov && tm.bubble && tm.idx > i0 + 4 && tm.scroll > 40, JSON.stringify({ i0, ...tm }));
    await act(p, 'atril-stop');
    await p.waitForTimeout(300);

    // «Te espero»: escucha; con la nota equivocada no avanza; con las buenas llega al final
    await act(p, 'atril-go', 'espera');
    await p.waitForTimeout(500);
    const micTxt = await S(p, () => document.querySelector('.modal')?.textContent || '');
    if (await p.locator('.modal [data-ok]').count()) await p.click('.modal [data-ok]');
    const listening = await waitFor(p, () => window.__mpc.AT.state === 'play' && !!window.__mpc.AT.f, 20000);
    const wrong = await S(p, async () => {
      const M = window.__mpc;
      M.AT.sim = true;
      const want = M.AT.f.current.midi;
      for (let t = 0; t < 40; t++) { M.atrilFeed({ midi: want + 1, rms: 0.2, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
      for (let t = 0; t < 4; t++) { M.atrilFeed({ midi: null, rms: 0, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
      return { pos: M.AT.f.pos, status: document.getElementById('at-status').textContent };
    });
    rec(F, '«Te espero»: con una nota equivocada no avanza y le dice cuál ha tocado y cuál busca; el aviso del micro habla de la tablet',
      listening && wrong.pos === 0 && /Esa es .* Busca/.test(wrong.status) && /tablet/.test(micTxt) && !/móvil/.test(micTxt), JSON.stringify({ ...wrong, micTxt: micTxt.slice(0, 90) }));
    const fin = await S(p, async () => {
      const M = window.__mpc;
      const t0 = performance.now();
      let n = 0;
      while (M.AT.f && !M.AT.f.done && n < 200) {
        const m = M.AT.f.current.midi;
        for (let t = 0; t < 14; t++) { M.atrilFeed({ midi: m + 12 + 0.2, rms: 0.2, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
        for (let t = 0; t < 4; t++) { M.atrilFeed({ midi: null, rms: 0, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
        n++;
      }
      await new Promise((r) => setTimeout(r, 400));
      const kid = await M.db.getMeta('kid');
      return { n, sec: Math.round((performance.now() - t0) / 100) / 10, state: M.AT.state, stars: M.AT.stars, on: document.querySelectorAll('.stars-won span.on').length, saved: kid?.stars?.luces, done: document.querySelectorAll('#atril-score .abcjs-note.done').length, title: document.querySelector('.at-done h2')?.textContent };
    });
    rec(F, '«Te espero»: tocando cada nota (una octava más alta también vale) llega al final, celebra con estrellas y las guarda',
      fin.state === 'done' && fin.stars >= 2 && fin.on === fin.stars && fin.saved === fin.stars && /Lucía/.test(fin.title || ''), JSON.stringify(fin));
    await act(p, 'atril-exit');
    await p.waitForFunction(() => window.__mpc.S.screen === 'pieza');
    await p.goBack();
    await p.waitForSelector('.piece-card');
    const won = await S(p, () => document.querySelector('[data-id="luces"] .pc-won')?.textContent || '');
    rec(F, 'Las estrellas ganadas salen en la lista de canciones', won.startsWith('★★'), won);
    const warm = await S(p, async () => { const r = await window.__mpc.warmOffline(true); const again = await window.__mpc.warmOffline(true); return { ...r, again: again.saved, sax: !!(await caches.match('samples/sax/f_61.mp3')), perc: !!(await caches.match('samples/' + Object.values((await (await fetch('samples/manifest.json')).json()).perc)[0])) }; });
    rec(F, 'App instalada o tablet: guarda todos los sonidos para tocar sin internet (y la segunda vez no descarga nada)',
      warm.total > 100 && warm.failed === 0 && warm.saved + 0 >= 0 && warm.again === 0 && warm.sax && warm.perc, JSON.stringify(warm));
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.join(' | '));
  } catch (e) {
    rec(F, 'Recorrido completo', false, e.message.split('\n')[0]);
    await p.screenshot({ path: join(ROOT, 'test-results', 'fallo_atril.png') }).catch(() => {});
  } finally { await b.close(); }
}

// ------------------------------------------------------------------ flauta dulce y guitarra
async function flowInstrumentos() {
  const F = 'Chromium · Flauta y guitarra';
  const fake = join(ROOT, 'tests', 'fixtures', 'sax_take.wav');
  const { b, p, errors } = await newPage(chromium, devices['Pixel 7'], ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${fake}`, '--autoplay-policy=no-user-gesture-required']);
  const shots = join(ROOT, 'test-results');
  const scoreInfo = () => S(p, () => {
    const S0 = window.__mpc.S;
    const real = S0.pieceParsed.order.filter((n) => !n.rest).map((n) => n.midi);
    const written = S0.pieceShowParsed.order.filter((n) => !n.rest).map((n) => n.midi);
    return { inst: S0.instrument, n: written.length, same: written.length === real.length, T: written.map((m, i) => m - real[i]).filter((v, i, a) => a.indexOf(v) === i), key: S0.pieceShow.key,
      lo: Math.min(...written), hi: Math.max(...written), keyTxt: document.querySelector('.sax-key')?.textContent || '',
      tab: document.querySelectorAll('#score .abcjs-tabNumber').length, drawn: document.querySelectorAll('#score .abcjs-note:not(.abcjs-tabNumber)').length };
  });
  // «Te espero» en el atril: se le dan las notas como suenan en el instrumento (las reales) y tiene que avanzar
  const playAlong = (notes) => p.evaluate(async (k) => {
    const M = window.__mpc;
    M.AT.sim = true;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let j = 0; j < 60 && M.AT.f && !M.AT.f.done && M.AT.f.pos < k; j++) {
      while (performance.now() < (M.AT.muteUntil || 0)) await wait(50); // mientras suena la nota de ayuda no escucha
      const m = M.AT.f.current.midi;
      for (let t = 0; t < 14; t++) { M.atrilFeed({ midi: m + 0.1, rms: 0.2, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
      for (let t = 0; t < 4; t++) { M.atrilFeed({ midi: null, rms: 0, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
    }
    return M.AT.f?.pos ?? -1;
  }, notes);
  const openAtrilEspera = async () => {
    await act(p, 'atril');
    await p.waitForSelector('#atril-score svg', { timeout: 20000 });
    await p.waitForSelector('.at-mode');
    await act(p, 'atril-go', 'espera');
    await p.waitForTimeout(500);
    if (await p.locator('.modal [data-ok]').count()) await p.click('.modal [data-ok]');
    return waitFor(p, () => window.__mpc.AT.state === 'play' && !!window.__mpc.AT.f, 20000);
  };
  try {
    await p.goto(URL0);
    await act(p, 'go-repertorio');
    await p.waitForSelector('.piece-card');
    await act(p, 'open-piece', 'canon');
    await p.waitForSelector('#score svg', { timeout: 20000 });
    const segs = await S(p, () => [...document.querySelectorAll('[data-act=pz-inst]')].map((x) => x.dataset.id));
    rec(F, 'En la canción se elige también flauta dulce o guitarra', segs.includes('flauta') && segs.includes('guitarra'), segs.join(' · '));

    // ---------- flauta dulce
    await act(p, 'pz-inst', 'flauta');
    await waitFor(p, () => window.__mpc.S.instrument === 'flauta' && !!document.querySelector('#score svg'), 15000);
    if (!(await S(p, () => window.__mpc.S.scoreOpts.fingers))) await act(p, 'sc-opt', 'fingers');
    await p.waitForSelector('.fing-strip .rec-fing', { timeout: 10000 });
    const fl = await scoreInfo();
    rec(F, 'Flauta: partitura escrita una octava por debajo de lo que suena, en tono fácil y dentro de la flauta (Do4–Re6)',
      fl.same && fl.T.length === 1 && fl.T[0] === -12 && ['C', 'F', 'G', 'D', 'Am', 'Dm', 'Em'].includes(fl.key) && fl.lo >= 60 && fl.hi <= 86 && /flauta dulce/.test(fl.keyTxt), JSON.stringify(fl));
    const fs = await S(p, () => ({ cards: [...document.querySelectorAll('.fing-strip .fing-card b')].map((x) => x.textContent), holes: document.querySelectorAll('.fing-strip .rec-fing .on').length, sys: [...document.querySelectorAll('[data-act=rec-sys]')].map((x) => x.dataset.id + (x.classList.contains('on') ? '*' : '')) }));
    await p.screenshot({ path: join(shots, 'inst_flauta_pieza.png'), fullPage: true });
    await act(p, 'rec-sys', 'alemana');
    await p.waitForSelector('[data-act=rec-sys][data-id=alemana].on', { timeout: 5000 });
    const ger = await S(p, () => ({ saved: localStorage.getItem('mpc.flauta'), on: document.querySelector('[data-act=rec-sys].on')?.dataset.id }));
    await act(p, 'rec-sys', 'barroca');
    rec(F, 'Flauta: digitación de cada nota de la canción (agujeros tapados), y elegir flauta barroca o alemana (se recuerda)',
      fs.cards.length >= 5 && fs.holes > 20 && fs.sys.join() === 'barroca*,alemana' && ger.saved === 'alemana' && ger.on === 'alemana', JSON.stringify({ ...fs, ger }));

    await act(p, 'p-play');
    const moving = await waitFor(p, () => !!document.querySelector('#score .abcjs-note.now'), 15000);
    const gd = await S(p, () => ({ guide: window.__mpc.audio.transport.o.style.guideSample, voice: window.__mpc.S.custom?.voice?.sample, parts: window.__mpc.audio.transport.o.arr.parts }));
    await act(p, 'p-play');
    rec(F, 'Flauta: la melodía guía suena con sonido de flauta dulce', moving && gd.guide === 'recorder' && gd.voice === 'recorder' && gd.parts.includes('guia'), JSON.stringify(gd));

    const lsF = await openAtrilEspera();
    const sideF = await S(p, () => ({ rec: !!document.querySelector('.at-side .rec-fing'), note: document.querySelector('.at-note')?.textContent.trim(), coge: document.getElementById('at-ov')?.textContent || '' }));
    const posF = await playAlong(6);
    rec(F, 'Flauta en el atril: al lado sale la digitación de flauta y, tocando las notas de la flauta (una octava más agudas que lo escrito), avanza',
      lsF && sideF.rec && posF >= 5, JSON.stringify({ ...sideF, coge: undefined, posF }));
    await act(p, 'atril-exit');
    await p.waitForFunction(() => window.__mpc.S.screen === 'pieza');

    await S(p, () => window.__mpc.A['go-afinador']());
    await p.waitForSelector('.tuner-fing', { timeout: 5000 });
    const heardF = await waitFor(p, () => (document.getElementById('tn')?.textContent || '—') !== '—', 15000);
    const tf = await S(p, () => ({ title: document.querySelector('.topbar h1')?.textContent.trim() || '', refs: [...document.querySelectorAll('[data-act=tune-ref]')].map((x) => x.textContent), fing: !!document.querySelector('.tuner-fing .rec-fing'), tip: document.body.textContent.includes('cabeza de la flauta') }));
    await act(p, 'ref-tone');
    rec(F, 'Afinador de la flauta: notas de referencia con su digitación de flauta y consejos de flauta', tf.refs.length === 5 && tf.fing && tf.tip && /flauta/i.test(tf.title) && heardF, JSON.stringify(tf));

    // ---------- guitarra
    await p.evaluate(() => window.__mpc.A['open-piece']({ dataset: { id: 'canon' } }));
    await p.waitForSelector('#score svg', { timeout: 20000 });
    await act(p, 'pz-inst', 'guitarra');
    await waitFor(p, () => window.__mpc.S.instrument === 'guitarra' && !!document.querySelector('#score .abcjs-tabNumber'), 15000);
    await p.waitForSelector('.chord-card', { timeout: 10000 });
    const gt = await scoreInfo();
    rec(F, 'Guitarra: partitura escrita una octava por encima de lo que suena, en tono fácil, y debajo la tablatura con un número por nota',
      gt.same && gt.T.length === 1 && gt.T[0] === 12 && ['C', 'G', 'D', 'A', 'E', 'Am', 'Em', 'Dm'].includes(gt.key) && gt.lo >= 52 && gt.hi <= 84 && gt.tab === gt.n && /guitarra/.test(gt.keyTxt), JSON.stringify(gt));
    const gc = await S(p, () => ({ chip: [...document.querySelectorAll('[data-act=sc-opt][data-id=fingers]')].map((x) => x.textContent.trim())[0], cards: [...document.querySelectorAll('.chord-card b')].map((x) => x.textContent), dots: document.querySelectorAll('.chord-card .gtr-chord .dot').length, names: [...document.querySelectorAll('#score .abcjs-chord')].length }));
    await p.screenshot({ path: join(shots, 'inst_guitarra_pieza.png'), fullPage: true });
    rec(F, 'Guitarra: los acordes de la canción con su dibujo (dónde van los dedos) y escritos encima de la partitura',
      /Tablatura y acordes/.test(gc.chip) && gc.cards.length >= 3 && gc.dots > 8 && gc.names > 4, JSON.stringify(gc));

    const lsG = await openAtrilEspera();
    const sideG = await S(p, () => ({ onScore: document.querySelectorAll('#atril-score .abcjs-chord').length, note: !!document.querySelector('.at-side .gtr-note'), chord: document.querySelector('.at-chord b')?.textContent || '', pos: [...document.querySelectorAll('.at-side .at-extra')].map((x) => x.textContent).join(' · ') }));
    await p.screenshot({ path: join(shots, 'inst_guitarra_atril.png') });
    const posG = await playAlong(6);
    rec(F, 'Guitarra en el atril: acordes encima de la partitura y, al lado, en qué cuerda y traste va la nota y el acorde de ese compás; tocando sus notas, avanza',
      lsG && sideG.onScore > 4 && sideG.note && sideG.chord.length > 0 && /cuerda/.test(sideG.pos) && posG >= 5, JSON.stringify({ ...sideG, posG }));
    await act(p, 'atril-exit');
    await p.waitForFunction(() => window.__mpc.S.screen === 'pieza');

    await S(p, () => window.__mpc.A['go-afinador']());
    await p.waitForSelector('.tuner-fing', { timeout: 5000 });
    const heardG = await waitFor(p, () => (document.getElementById('tn')?.textContent || '—') !== '—', 15000);
    const tg = await S(p, () => ({ title: document.querySelector('.topbar h1')?.textContent.trim() || '', refs: [...document.querySelectorAll('[data-act=tune-ref]')].map((x) => x.textContent), fing: !!document.querySelector('.tuner-fing .gtr-note'), tip: document.body.textContent.includes('clavija') }));
    await act(p, 'tune-ref', '76');
    const g1 = await S(p, () => document.querySelector('.tuner-fing b')?.textContent || '');
    await p.screenshot({ path: join(shots, 'inst_guitarra_afinador.png'), fullPage: true });
    rec(F, 'Afinador de la guitarra: las seis cuerdas al aire (6ª Mi … 1ª Mi), con la clavija como consejo',
      tg.refs.length === 6 && /^6ª/.test(tg.refs[0]) && /^1ª/.test(tg.refs[5]) && tg.fing && tg.tip && /guitarra/i.test(tg.title) && /^1ª cuerda · Mi/.test(g1) && heardG, JSON.stringify({ ...tg, g1 }));

    // ---------- escribir una melodía con la flauta
    await p.evaluate(() => { window.__mpc.S.instrument = 'flauta'; window.__mpc.go('home'); });
    await p.waitForSelector('[data-act=go-repertorio]', { timeout: 5000 });
    await act(p, 'go-repertorio');
    await act(p, 'rep-cat', 'mias');
    await act(p, 'ed-new');
    await p.waitForSelector('#kb .w');
    const edTxt = await S(p, () => document.querySelector('.ed-top, #ed-title')?.closest('main, body')?.textContent.includes('tu flauta'));
    await p.fill('#ed-title', 'Mi canción de flauta');
    const keys = p.locator('#kb .w');
    for (const k of [1, 2, 3, 4, 3, 2, 1]) await keys.nth(k).click();
    await act(p, 'ed-save');
    await waitFor(p, () => window.__mpc.S.screen === 'pieza' && !!document.querySelector('#score svg'), 15000);
    const ed = await S(p, async () => {
      const l = await window.__mpc.db.getMeta('myPieces'), S0 = window.__mpc.S;
      const real = S0.pieceParsed.order.filter((n) => !n.rest).map((n) => n.midi), written = S0.pieceShowParsed.order.filter((n) => !n.rest).map((n) => n.midi);
      return { for: l[0].writtenFor, inst: S0.instrument, notes: l[0].notes.length, minus12: written.every((m, i) => m === real[i] - 12) };
    });
    rec(F, 'Escribir mi melodía en notas de flauta: se guarda escrita para flauta y suena una octava más aguda', edTxt && ed.for === 'flauta' && ed.inst === 'flauta' && ed.notes === 7 && ed.minus12, JSON.stringify({ edTxt, ...ed }));

    const kinds = await S(p, async () => { const { KIND } = await import('./js/song/song.js'); return Object.keys(KIND); });
    rec(F, 'Crear una canción: se pueden grabar pistas de flauta dulce y de guitarra', kinds.includes('flauta') && kinds.includes('guitarra'), kinds.join(' · '));
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Excepción', false, e.message.split('\n')[0]);
    await p.screenshot({ path: join(shots, 'fallo_instrumentos.png') }).catch(() => {});
  } finally { await b.close(); }
}

// ------------------------------------------------------------------ la profe (voz que guía, anima y corrige)
async function flowProfe() {
  const F = 'Chromium · La profe';
  const fake = join(ROOT, 'tests', 'fixtures', 'sax_take.wav');
  const PORT_VOZ = 41994;
  const KEY = 'clave-de-prueba-' + 'v'.repeat(24);
  const { readFileSync } = await import('node:fs');
  // ordenador de casa de imitación: solo las frases con nombre (dos)
  const named = { hola_manana: readFileSync(join(ROOT, 'app', 'voz', 'hola_manana.mp3')), fin_3: readFileSync(join(ROOT, 'app', 'voz', 'fin_3.mp3')) };
  const casa = createServer((q, r) => {
    const cors = { 'Access-Control-Allow-Origin': q.headers.origin || '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, OPTIONS', 'Access-Control-Allow-Private-Network': 'true' };
    if (q.method === 'OPTIONS') { r.writeHead(204, cors); r.end(); return; }
    if (q.headers.authorization !== `Bearer ${KEY}`) { r.writeHead(401, { ...cors, 'Content-Type': 'application/json' }); r.end('{}'); return; }
    if (q.url === '/api/voz') { r.writeHead(200, { ...cors, 'Content-Type': 'application/json' }); r.end(JSON.stringify({ nombre: 'Lucia', version: 't1', dur: { hola_manana: 1.5, fin_3: 3 } })); return; }
    const id = q.url.split('/').pop();
    if (named[id]) { r.writeHead(200, { ...cors, 'Content-Type': 'audio/mpeg' }); r.end(named[id]); return; }
    r.writeHead(404, cors); r.end();
  }).listen(PORT_VOZ, '127.0.0.1');
  const extra = REMOTE ? ['--disable-features=LocalNetworkAccessChecks'] : [];
  const { b, ctx, p, errors } = await newPage(chromium, devices['Galaxy Tab S4 landscape'], ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${fake}`, '--autoplay-policy=no-user-gesture-required', ...extra]);
  try {
    // la profe encendida en esta prueba; se apunta cada frase que empieza a sonar
    await ctx.addInitScript(() => {
      window.__profeOn = true; window.__said = []; window.__maxAt = 0; const els = new Set();
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () { const s = String(this.src || ''); if (/voz\/|^blob:/.test(s)) { els.add(this); const on = [...els].filter((e) => e !== this && !e.paused && !e.ended); if (on.length) (window.__overlap ||= []).push(on.map((e) => String(e.src).split('/').pop().slice(0, 30)).join('+') + ' ← ' + s.split('/').pop().slice(0, 30) + ' @' + (window.__mpc?.S?.screen || '')); window.__maxAt = Math.max(window.__maxAt, on.length + 1); } if (/voz\/|^blob:/.test(s)) window.__said.push(s.startsWith('blob:') ? 'blob:' + (window.__mpc?.profe?.cur?.id || '') : s.split('/').pop().split('?')[0].replace('.mp3', '')); return play.call(this); };
    });
    const said = () => S(p, () => window.__said.slice());
    const waitSaid = (id, ms = 20000) => waitFor(p, (x) => window.__said.includes(x), ms, id);
    await p.goto(URL0);
    await p.waitForSelector('#hello-name');
    await waitFor(p, () => Object.keys(window.__mpc.profe.dur || {}).length > 0, 10000);
    const ix = await S(p, async () => { const P = window.__mpc.profe; const ids = Object.keys(P.dur); const miss = []; for (const id of ids) { const r = await fetch(P.url(id)); if (!r.ok || (r.headers.get('content-type') || '').indexOf('audio') < 0) miss.push(id); } return { n: ids.length, miss, on: P.on, v: P.v }; });
    rec(F, 'Las frases de la profe vienen con la app (índice y audio de cada una)', ix.on && ix.n >= 140 && ix.miss.length === 0 && !!ix.v, JSON.stringify({ n: ix.n, faltan: ix.miss.slice(0, 5), v: ix.v }));

    // no habla antes del primer toque; al tocar, se presenta y luego explica la portada
    await p.mouse.click(8, 8); // un toque sin nombre escrito: espera al nombre para presentarse
    await p.waitForTimeout(1500);
    const before = (await said()).length;
    await p.fill('#hello-name', 'Lucía');
    await act(p, 'hello-ok');
    const intro = await waitSaid('hola_primera', 8000);
    const guide = await waitSaid('guia_home', 40000);
    const fab = await S(p, () => !!document.querySelector('.profe-fab'));
    rec(F, 'Sin nombre no habla aunque se toque; al escribirlo se presenta y explica la portada; hay botón 🗣️ para repetir', before === 0 && intro && guide && fab, JSON.stringify(await said()));

    // cambiar el nombre: vuelve a presentarse con el nombre nuevo (el mismo nombre no la repite)
    await S(p, () => { window.__mpc.profe.stop(); window.__said.length = 0; });
    await act(p, 'hello-edit');
    await p.fill('.modal input.textin', 'Lucía');
    await p.click('.modal [data-ok]');
    await p.waitForTimeout(1200);
    const same = (await said()).length;
    await act(p, 'hello-edit');
    await p.fill('.modal input.textin', 'Marta');
    await p.click('.modal [data-ok]');
    const again = await waitSaid('hola_primera', 8000);
    await S(p, () => window.__mpc.profe.stop());
    await act(p, 'hello-edit');
    await p.fill('.modal input.textin', 'Lucía');
    await p.click('.modal [data-ok]');
    await p.waitForTimeout(500);
    await S(p, () => window.__mpc.profe.stop());
    rec(F, 'Al poner otro nombre vuelve a presentarse; con el mismo nombre no', same === 0 && again, JSON.stringify({ same, said: await said() }));

    // nunca dos voces a la vez: una frase sin nombre y, enseguida, otra con nombre (que tarda más en cargar de la memoria)
    await S(p, () => { window.__mpc.profe.stop(); window.__said.length = 0; window.__maxAt = 0; });
    const race = await S(p, async () => {
      const P = window.__mpc.profe; const out = {};
      // la del nombre todavía no está guardada en esta prueba: se usa una frase sin nombre que carga igual de despacio
      const slow = P._src.bind(P); P._src = async (id) => { if (id === 'fin_3') await new Promise((r) => setTimeout(r, 400)); return slow(id); };
      P.say('guia_home'); P.say('fin_3', { prio: 3 }); // la importante corta a la que cargaba
      await new Promise((r) => setTimeout(r, 1500)); out.a = P.cur?.id;
      P.stop(); await new Promise((r) => setTimeout(r, 300));
      P.say('fin_3'); P.say('guia_home'); // misma importancia: la segunda no se pisa con la primera
      await new Promise((r) => setTimeout(r, 1500)); out.b = P.cur?.id;
      P.stop(); await new Promise((r) => setTimeout(r, 300));
      // el aviso de seguridad da una frase por acabada antes de tiempo (como en una tablet lenta): debe callarla
      P._src = async (id) => { const r = await slow(id); return id === 'guia_home' ? { ...r, dur: 0.3 } : r; };
      P.say('guia_home');
      await new Promise((r) => setTimeout(r, 3600));
      out.c = P.cur?.id || null;
      P.say('fin_3');
      await new Promise((r) => setTimeout(r, 1200)); out.d = P.cur?.id;
      P.stop(); P._src = slow;
      return { ...out, maxAt: window.__maxAt, said: window.__said.slice() };
    });
    rec(F, 'Nunca suenan dos frases a la vez, aunque una tarde más en cargar (la importante corta a la otra)', race.a === 'fin_3' && race.b === 'fin_3' && race.c === null && race.d === 'fin_3' && race.maxAt === 1 && race.said.join() === 'fin_3,fin_3,guia_home,fin_3', JSON.stringify(race));

    // apagar y encender la voz (se guarda)
    await act(p, 'profe-toggle');
    const off = await S(p, async () => ({ on: window.__mpc.profe.on, meta: await window.__mpc.db.getMeta('profe'), fab: !!document.querySelector('.profe-fab'), btn: document.querySelector('.profe-toggle')?.textContent.trim() }));
    await act(p, 'profe-toggle');
    const back = await waitSaid('voz_activada', 5000);
    rec(F, 'Se puede apagar (se guarda y desaparece el botón) y al encenderla saluda', !off.on && off.meta?.on === false && !off.fab && /no/.test(off.btn) && back, JSON.stringify({ ...off, back }));

    // atril «Te espero»: prepara, corrige la nota equivocada por su nombre y no se oye a sí misma
    await act(p, 'go-repertorio');
    await p.waitForSelector('.piece-card');
    await act(p, 'open-piece', 'luces');
    await p.waitForSelector('#score svg');
    await act(p, 'atril');
    await p.waitForSelector('.at-mode', { timeout: 20000 });
    await S(p, () => { window.__mpc.AT.sim = true; }); // lo que «oye» lo pone la prueba, no el micrófono de imitación
    await act(p, 'atril-go', 'espera');
    await p.waitForTimeout(600);
    if (await p.locator('.modal [data-ok]').count()) await p.click('.modal [data-ok]');
    const prep = await waitSaid('prep_saxo', 15000);
    const listening = await waitFor(p, () => window.__mpc.AT.state === 'play' && !!window.__mpc.AT.f && !window.__mpc.profe.speaking(), 30000);
    if (!listening) throw new Error('el atril no llega a escuchar: ' + JSON.stringify(await S(p, () => ({ st: window.__mpc.AT.state, f: !!window.__mpc.AT.f, said: window.__said, modal: document.querySelector('.modal')?.textContent?.slice(0, 80) }))));
    // la profe no corrige justo después de hablar ni antes de la pista de «atascada»: se adelanta su reloj
    await S(p, () => { window.__mpc.profe.lastEnd = 0; window.__mpc.AT.hintAt = performance.now() + 60000; });
    const wrong = await S(p, async () => {
      const M = window.__mpc; M.AT.sim = true;
      const want = M.AT.f.current.midi;
      for (let t = 0; t < 40 && !M.profe.speaking(); t++) { M.atrilFeed({ midi: want + 2, rms: 0.2, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
      const speaking = M.profe.speaking();
      // mientras habla, aunque suene la nota buena no avanza (es la profe, no ella)
      for (let t = 0; t < 14; t++) { M.atrilFeed({ midi: want, rms: 0.2, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
      return { speaking, pos: M.AT.f.pos, cur: M.profe.cur?.id || '', name: M.S.pieceShowParsed.order[M.AT.f.current.i].name };
    });
    rec(F, '«Te espero»: la profe prepara («coge el saxo»), dice qué nota buscar cuando se equivoca y, mientras habla, no se confunde con el saxo',
      prep && listening && wrong.speaking && wrong.pos === 0 && wrong.cur.startsWith('mal_'), JSON.stringify({ prep, listening, ...wrong, said: (await said()).slice(-4) }));

    // tocar toda la canción un poco alta (+25 cents): al final felicita y da el consejo de no morder
    const fin = await S(p, async () => {
      const M = window.__mpc;
      while (M.profe.speaking()) await new Promise((r) => setTimeout(r, 50));
      let n = 0;
      while (M.AT.f && !M.AT.f.done && n < 400) {
        if (M.profe.speaking()) { await new Promise((r) => setTimeout(r, 50)); continue; }
        const m = M.AT.f.current.midi;
        for (let t = 0; t < 14; t++) { M.atrilFeed({ midi: m + 0.25, rms: 0.2, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
        for (let t = 0; t < 4; t++) { M.atrilFeed({ midi: null, rms: 0, t: performance.now() }); await new Promise((r) => setTimeout(r, 16)); }
        n++;
      }
      return { n, state: M.AT.state, stars: M.AT.stars };
    });
    const praised = await waitFor(p, () => window.__said.some((s) => /^fin_/.test(s)), 15000);
    const advice = await waitSaid('nota_alta_saxo', 30000);
    const hito = await waitSaid('hito_primera', 30000);
    rec(F, 'Al acabar felicita según las estrellas, le da un consejo con lo medido (notas altas → no morder) y celebra su primera estrella',
      fin.state === 'done' && praised && advice && hito, JSON.stringify({ ...fin, said: (await said()).slice(-5) }));

    // las frases con su nombre vienen del ordenador de casa (con la clave) y se usan si el nombre coincide
    await act(p, 'atril-exit');
    const sync = await p.evaluate(async ({ u, k }) => {
      const M = window.__mpc;
      M.S.srv = { u, k };
      const r = await M.profeSync();
      const named = M.profe.namedOk();
      M.profe.stop();
      const ok = await M.profe.say('hola_manana', { prio: 3 });
      const src = window.__said[window.__said.length - 1];
      M.profe.setKid('Otra'); const other = M.profe.namedOk(); M.profe.setKid('Lucía');
      return { r, named, ok, src, other, stored: !!(await M.db.getMeta('voz:hola_manana'))?.data };
    }, { u: `http://127.0.0.1:${PORT_VOZ}`, k: KEY }).catch((e) => ({ err: e.message }));
    rec(F, 'Las frases con su nombre las da el ordenador de casa con la clave, se guardan en la tablet y solo se usan si el nombre coincide (Lucía = Lucia)',
      sync.r?.ok && sync.r.n === 2 && sync.named && sync.ok && sync.src === 'blob:hola_manana' && !sync.other && sync.stored, JSON.stringify(sync));

    // afinador: dice el consejo en voz alta
    const maxBefore = await S(p, () => window.__maxAt); // al recargar la página el contador vuelve a cero
    const overBefore = await S(p, () => window.__overlap || []); if (overBefore.length) console.log('solapes antes de recargar:', JSON.stringify(overBefore));
    await p.goto(URL0);
    await p.waitForSelector('[data-act="go-afinador"]');
    await p.mouse.click(8, 8); // primer toque (en una esquina vacía)
    await act(p, 'go-afinador');
    const tuned = await waitFor(p, () => window.__said.some((s) => /^afin_/.test(s)), 30000);
    rec(F, 'Afinador: la profe dice el consejo (más alta, más baja, afinado)', tuned, JSON.stringify((await said()).filter((s) => /^afin_|guia_afin/.test(s))));
    const maxAll = Math.max(maxBefore, await S(p, () => window.__maxAt));
    rec(F, 'En todo el recorrido (presentación, atril, felicitación, afinador…) nunca sonaron dos frases a la vez', maxAll === 1, 'máximo a la vez: ' + maxAll + ' ' + JSON.stringify(await S(p, () => window.__overlap || [])));
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Recorrido completo', false, e.message.split('\n')[0]);
    await p.screenshot({ path: join(ROOT, 'test-results', 'fallo_profe.png') }).catch(() => {});
  } finally { await b.close(); casa.close(); }
}

async function flowCorchi() {
  const F = 'Chromium · Corchi escucha';
  // micrófono falso: «Corchi, ¿cómo afino el saxo?» con voz sintética acelerada (imita una niña), en bucle
  const fake = join(ROOT, 'tests', 'fixtures', 'corchi_afinar.wav');
  const { b, ctx, p, errors } = await newPage(chromium, devices['Galaxy Tab S4 landscape'], ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${fake}`, '--autoplay-policy=no-user-gesture-required']);
  try {
    await ctx.addInitScript(() => {
      window.__profeOn = true; window.__corchiOn = true; window.__said = [];
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () { const s = String(this.src || ''); if (/voz\/|^blob:/.test(s)) window.__said.push(s.split('/').pop().split('?')[0].replace('.mp3', '')); return play.call(this); };
    });
    const said = () => S(p, () => window.__said.slice());
    const st = () => S(p, () => ({ st: window.__mpc.corchi.state, mic: !!window.__mpc.corchi.stream, heard: window.__mpc.corchi.heard, screen: window.__mpc.S.screen }));
    await p.goto(URL0);
    await p.waitForSelector('#hello-name');
    await waitFor(p, () => Object.keys(window.__mpc.profe.dur || {}).length > 0, 10000);
    const before = await st();
    await p.fill('#hello-name', 'Lucía');
    await act(p, 'hello-ok'); // primer toque
    await p.waitForTimeout(800);
    await S(p, () => window.__mpc.profe.stop());
    const t0 = Date.now();
    const listening = await waitFor(p, () => ['escucha', 'atento'].includes(window.__mpc.corchi.state), 90000);
    // (Playwright da la página por «tocada» al navegar, así que aquí no se puede imitar el «antes del primer toque»)
    rec(F, 'Carga el reconocedor dentro del navegador y escucha en la portada (con permiso de micrófono); no abre el micrófono antes de estar listo', !before.mic && listening, JSON.stringify({ antes: before, ahora: await st(), cargaMs: Date.now() - t0 }));

    const answered = await waitFor(p, () => window.__said.includes('r_afinar'), 60000);
    const info = { ...(await st()), brilla: await S(p, () => !!document.querySelector('[data-act="go-afinador"].corchi-mira')), boton: await S(p, () => document.querySelector('.profe-fab')?.dataset.corchi) };
    rec(F, 'Oye por el micrófono «Corchi, ¿cómo afino el saxo?», contesta cómo hacerlo y hace brillar el botón', answered && info.brilla && /corcho/.test(info.heard), JSON.stringify(info));

    await waitFor(p, () => !window.__mpc.profe.speaking(), 20000);
    await S(p, () => window.__mpc.corchi.heardText('vamos'));
    const went = await waitFor(p, () => window.__mpc.S.screen === 'afinador', 5000);
    await p.waitForTimeout(600);
    const inTuner = await st();
    rec(F, 'Si después dice «vamos» (sin repetir su nombre), la lleva al afinador; allí suelta el micrófono para el saxo', went && !inTuner.mic && inTuner.st === 'off' && (await said()).includes('corchi_vamos'), JSON.stringify(inTuner));

    await S(p, () => { window.__mpc.profe.stop(); history.back(); });
    const back = await waitFor(p, () => window.__mpc.S.screen === 'home' && ['escucha', 'atento'].includes(window.__mpc.corchi.state), 20000);
    rec(F, 'Al volver a un menú vuelve a escuchar', back, JSON.stringify(await st()));

    // más cosas que entiende (se le dan como las devuelve el reconocedor)
    const r = await S(p, async () => {
      const C = window.__mpc.corchi, P = window.__mpc.profe;
      C.pause(); P.stop(); window.__said.length = 0;
      const quiet = async () => { for (let i = 0; i < 300 && P.speaking(); i++) await new Promise((ok) => setTimeout(ok, 100)); C.atentoHasta = 0; };
      const out = {};
      out.mama = C.heardText('hola mamá que hay de comer'); await quiet();
      out.gracias = C.heardText('corcho gracias'); await quiet();
      out.hice = C.heardText('corcho cómo lo he hecho'); await quiet();
      out.vamosSinOferta = C.heardText('corcho vamos'); await quiet();
      P.say('guia_home', { prio: 3 }); await new Promise((ok) => setTimeout(ok, 600));
      out.calla = C.heardText('corcho calla'); await quiet();
      out.mias = C.heardText('corcho dónde están mis canciones');
      out.brillaMias = !!document.querySelector('[data-act="go-canciones"].corchi-mira'); await quiet();
      out.said = window.__said.slice();
      return out;
    });
    const okR = r.mama === null && r.gracias === 'gracias' && r.hice === 'comolohice' && r.vamosSinOferta === 'llevame' && r.calla === 'callar' && r.mias === 'mias' && r.brillaMias
      && r.said.join() === 'corchi_gracias,corchi_nohice,corchi_no_entiendo,guia_home,corchi_vale,r_mias';
    rec(F, 'No se activa si no la llaman; «gracias», «¿cómo lo he hecho?», «calla» (corta lo que dice) y «¿dónde están mis canciones?»', okR, JSON.stringify(r));

    // lo que le han dicho, en «Para mayores» (para ajustarla a la voz de la niña): solo lo que iba para ella
    await S(p, async () => { const C = window.__mpc.corchi; C.heardText('corcho [unk] papá [unk]'); for (let i = 0; i < 300 && window.__mpc.profe.speaking(); i++) await new Promise((ok) => setTimeout(ok, 100)); C.atentoHasta = 0; });
    await p.waitForTimeout(1300);
    await act(p, 'adults');
    await p.waitForSelector('.modal .corchi-log');
    const lg = await S(p, async () => {
      const d = document.querySelector('.modal .corchi-log');
      const items = [...d.querySelectorAll('li')].map((li) => li.textContent.replace(/^\S+ \S+ /, ''));
      return { summary: d.querySelector('summary').textContent, items, no: d.querySelectorAll('li.no').length, saved: (await window.__mpc.db.getMeta('corchiOido'))?.length, txt: d.textContent };
    });
    const okLog = lg.items.length === 8 && lg.saved === 8 && lg.no === 1 && /8 veces, entendió 7/.test(lg.summary) && /«Corchi … papá …» → ❓ no lo entendió/.test(lg.items[0])
      && lg.items.some((x) => /«Corchi dónde están mis canciones» → sus canciones/.test(x)) && !/mamá/.test(lg.txt);
    await p.click('.modal .corchi-log summary');
    await p.click('.modal [data-corchi-borrar]');
    await p.waitForTimeout(300);
    const borrado = await S(p, async () => ({ list: !!document.querySelector('.modal .corchi-log'), saved: (await window.__mpc.db.getMeta('corchiOido'))?.length, mem: window.__mpc.corchi.log.length }));
    rec(F, '«Para mayores» enseña lo que le dijeron a Corchi y qué entendió (marca lo que no; nunca lo que no iba para ella), se guarda en la tablet y se puede borrar',
      okLog && !borrado.list && borrado.saved === 0 && borrado.mem === 0, JSON.stringify({ ...lg, txt: undefined, borrado }));
    await p.click('.modal [data-close]');
    await p.waitForTimeout(300);

    // apagarla desde «Para mayores»
    await act(p, 'adults');
    await p.waitForSelector('.modal [data-corchi]');
    await p.click('.modal [data-corchi]');
    await p.waitForTimeout(500);
    const offState = { ...(await st()), on: await S(p, () => window.__mpc.corchi.on), meta: await S(p, () => window.__mpc.db.getMeta('corchi')), fab: await S(p, () => document.querySelector('.profe-fab')?.dataset.corchi) };
    rec(F, 'Se puede apagar en «Para mayores»: suelta el micrófono y se guarda', !offState.on && !offState.mic && offState.meta?.on === false && offState.fab === 'off', JSON.stringify(offState));
    rec(F, 'Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) {
    rec(F, 'Recorrido', false, e.message.split('\n')[0]);
  } finally { await b.close(); }
}

const flows = { profe: flowProfe, corchi: flowCorchi, sync: flowSync, pelicula: flowPelicula, partituras: flowPartituras, sacar: flowSacar, compartir: flowCompartir, casa: flowCasa, buscar: flowBuscar, atril: flowAtril, instrumentos: flowInstrumentos, webkit: flowWebkit, bases: flowBases, mezcla: flowMix };
for (const [k, f] of Object.entries(flows)) if (!only || only === k) await f();
srv.close();

const ok = results.filter((r) => r.ok).length;
let md = `# Pruebas de punta a punta (navegadores de escritorio con perfil de móvil)\n\nGenerado: ${new Date().toISOString()} · \`${REMOTE ? 'E2E_URL=' + REMOTE + ' ' : ''}node tests/e2e/run.mjs${only ? ' ' + only : ''}\`\n\n`;
md += `**${ok} de ${results.length} comprobaciones superadas.** Chromium emula un Pixel 7 (motor de Chrome para Android); WebKit emula un iPhone 13 (motor de Safari). No sustituyen a los móviles reales.\n\n| Recorrido | Comprobación | Resultado | Detalle |\n|---|---|---|---|\n`;
for (const r of results) md += `| ${r.flow} | ${r.name} | ${r.ok ? '✅' : '❌'} | ${String(r.detail).replace(/\|/g, '/')} |\n`;
if (REMOTE) writeFileSync(join(ROOT, 'docs', 'pruebas', 'e2e_publicado.md'), md);
else if (!only) writeFileSync(join(ROOT, 'docs', 'pruebas', 'e2e.md'), md);
console.log(`\n${ok}/${results.length}`);
process.exit(ok === results.length ? 0 : 1);

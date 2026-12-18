import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STYLES, barEvents, endingEvents } from '../../app/js/music/styles.js';
import { parseChord, chordNameEs } from '../../app/js/music/theory.js';
import { stateAt } from '../../app/js/audio/mix.js';
import { createSong, addTrack, addTake, setPart, setRhythm, History, fitLength } from '../../app/js/song/song.js';
import { encodeWav, decodeWav } from '../../app/js/dsp/wav.js';
import { denoise, PRESETS, enhance, softLimit } from '../../app/js/dsp/enhance.js';
import { micCheck, yin, findIssues, measureLoopback, StableTuner, tunerHint, activeLoudness } from '../../app/js/dsp/analysis.js';

const manifest = JSON.parse(readFileSync(new URL('../../app/samples/manifest.json', import.meta.url)));
const SR = 48000;

test('acordes en español', () => {
  assert.equal(chordNameEs('Bm'), 'Si menor');
  assert.deepEqual(parseChord('A/C#').pcs, [9, 1, 4]);
  assert.equal(parseChord('A/C#').bass, 1);
});

test('las seis bases existen con su arreglo pedido', () => {
  const want = { pelicula: ['piano', 'chelo', 'cuerdas', 'ritmo'], tranquilo: ['piano', 'guitarra', 'bajo'], pop: ['ritmo', 'bajo', 'guitarra', 'palmas'], vals: ['piano', 'cuerdas'], acustica: ['guitarra', 'ritmo', 'bajo'], latina: ['piano', 'bajo', 'ritmo', 'palmas'] };
  assert.equal(STYLES.length, 6);
  for (const [id, parts] of Object.entries(want)) assert.deepEqual(STYLES.find((s) => s.id === id).on, parts, id);
  assert.equal(STYLES.find((s) => s.id === 'vals').meter, 3);
});

test('todas las notas caen dentro del compás, encajan en el registro de las muestras y son deterministas', () => {
  for (const s of STYLES) for (const pid of Object.keys(s.parts)) for (const energy of [0, 1]) for (let bar = 0; bar < 16; bar++) for (const rhythm of [0, 1, 2]) {
    const ev = barEvents(s, pid, bar, { energy, rhythm });
    const ev2 = barEvents(s, pid, bar, { energy, rhythm });
    assert.deepEqual(ev, ev2, 'determinista');
    for (const e of ev) {
      assert.ok(e.t >= -0.05 && e.t < s.meter, `${s.id}/${pid} t=${e.t}`);
      assert.ok(e.v > 0 && e.v <= 1, 'intensidad');
      if (e.i === 'perc') { assert.ok(manifest.perc[e.n], `percusión ${e.n}`); continue; }
      const layers = Object.values(manifest.instruments[e.i].layers).flat().map((x) => x.midi);
      const lo = Math.min(...layers), hi = Math.max(...layers);
      assert.ok(e.n >= lo - 5 && e.n <= hi + 5, `${s.id}/${pid} ${e.i} nota ${e.n} fuera de ${lo}-${hi}`);
    }
  }
});

test('las partes armónicas tocan notas del acorde del compás (salvo notas de paso)', () => {
  for (const s of STYLES) for (const pid of ['piano', 'cuerdas', 'coros', 'guitarra']) {
    if (!s.parts[pid]) continue;
    for (let bar = 0; bar < 8; bar++) {
      const pcs = parseChord(s.chords[bar]).pcs;
      const ev = barEvents(s, pid, bar, { energy: 1 });
      const out = ev.filter((e) => !pcs.includes(e.n % 12));
      assert.equal(out.length, 0, `${s.id}/${pid} compás ${bar}: ${out.map((e) => e.n)}`);
    }
  }
});

test('las capas entran en el compás indicado (automatización)', () => {
  const song = createSong({ styleId: 'pelicula' });
  setPart(song, 'coros', true, 3);
  setRhythm(song, 2, 5);
  assert.ok(!stateAt(song.arr, 2).parts.has('coros'));
  assert.ok(stateAt(song.arr, 3).parts.has('coros'));
  assert.equal(stateAt(song.arr, 4).rhythm, 0);
  assert.equal(stateAt(song.arr, 5).rhythm, 2);
  assert.ok(endingEvents(STYLES[0], 'piano').length > 0);
});

test('versiones, deshacer y rehacer conservan las tomas anteriores', () => {
  const song = createSong({ styleId: 'pelicula' });
  const h = new History(song);
  const t = addTrack(song, 'violin');
  addTake(t, { audioId: 'a1', startSec: 0, durSec: 10 });
  h.push(song);
  addTake(t, { audioId: 'a2', startSec: 0, durSec: 30 });
  h.push(song);
  assert.equal(t.takes.length, 2);
  assert.equal(t.takes[0].audioId, 'a1');
  assert.equal(fitLength(song), Math.ceil(30 / (4 * 60 / 76)));
  const prev = h.undo();
  assert.equal(prev.tracks[0].takes.length, 1);
  const next = h.redo();
  assert.equal(next.tracks[0].takes.length, 2);
});

test('WAV de ida y vuelta', () => {
  const x = Float32Array.from({ length: 1000 }, (_, i) => Math.sin(i / 10) * 0.5);
  const d = decodeWav(encodeWav([x, x], 44100, 16));
  assert.equal(d.sampleRate, 44100);
  assert.equal(d.channels.length, 2);
  assert.ok(Math.max(...d.channels[0].map((v, i) => Math.abs(v - x[i]))) < 2e-4);
});

const tone = (f, sec, amp = 0.3) => Float32Array.from({ length: Math.round(sec * SR) }, (_, i) => amp * Math.sin((2 * Math.PI * f * i) / SR));
const noise = (sec, amp, seed = 1) => { let s = seed; return Float32Array.from({ length: Math.round(sec * SR) }, () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296 * 2 - 1) * amp); };

test('reducción de ruido: sin ruido, la señal queda intacta', () => {
  const x = tone(440, 2, 0.3);
  const { y } = denoise(x, SR, PRESETS.violin);
  let err = 0, pow = 0;
  for (let i = 2000; i < x.length - 2000; i++) { err += (x[i] - y[i]) ** 2; pow += x[i] ** 2; }
  assert.ok(10 * Math.log10(pow / err) > 30, 'reconstrucción casi perfecta');
});

test('mejorar sonido no cambia la afinación ni el volumen percibido', () => {
  const nz = noise(3, 0.01);
  const x = tone(392, 3, 0.2).map((v, i) => v + nz[i]);
  const { y } = enhance(x, SR, 'violin');
  const a = yin(x.subarray(48000, 52096), SR), b = yin(y.subarray(48000, 52096), SR);
  assert.ok(Math.abs(1200 * Math.log2(b.freq / a.freq)) < 2);
  assert.ok(Math.abs(20 * Math.log10(activeLoudness(y, SR) / activeLoudness(x, SR))) < 1);
});

test('limitador: nada pasa del techo', () => {
  const y = softLimit(tone(200, 1, 1.5), SR, 0.89);
  assert.ok(Math.max(...y.map(Math.abs)) <= 0.89 + 1e-6);
});

test('prueba de micro: detecta bajo, saturado, ruido y bien', () => {
  const quiet = noise(1, 0.0005);
  assert.equal(micCheck(quiet, tone(440, 2, 0.004), SR).status, 'baja');
  assert.equal(micCheck(quiet, tone(440, 2, 1.2).map((v) => Math.max(-1, Math.min(1, v))), SR).status, 'saturada');
  const n2 = noise(2, 0.05);
  assert.equal(micCheck(noise(1, 0.05), tone(440, 2, 0.2).map((v, i) => v + n2[i]), SR).status, 'ruido');
  assert.equal(micCheck(quiet, tone(440, 2, 0.2), SR).status, 'ok');
});

test('afinador: YIN preciso en las cuatro cuerdas y consejo solo con nota estable', () => {
  for (const f of [196, 293.66, 440, 659.26]) {
    const r = yin(tone(f * Math.pow(2, 8 / 1200), 0.1), SR, { fmin: 150, fmax: 900 });
    assert.ok(Math.abs(1200 * Math.log2(r.freq / f) - 8) < 1.5, `f=${f}`);
  }
  const st = new StableTuner();
  let out = null;
  for (let i = 0; i < 40; i++) out = st.push(-12 + (i % 2), i * 0.02) ?? out;
  assert.ok(out !== null && out < 0);
  assert.match(tunerHint(out).text, /aguda/);
  assert.ok(tunerHint(3).ok);
});

test('detecta el compás con saturación o con un golpe de ruido', () => {
  const bs = 2;
  const x = tone(440, 8, 0.2);
  for (let i = Math.round(2.2 * SR); i < Math.round(2.6 * SR); i++) x[i] = Math.max(-1, Math.min(1, x[i] * 8));
  const n = noise(0.3, 0.6, 9);
  for (let i = 0; i < n.length; i++) x[Math.round(6.3 * SR) + i] += n[i];
  const issues = findIssues(x, SR, { startSec: 0, barSec: bs, kind: 'violin' });
  assert.deepEqual(issues.map((i) => [i.bar, i.type]), [[1, 'saturada'], [3, 'ruido']]);
});

test('sincronía por altavoz: mide la latencia de ida y vuelta', () => {
  const lat = 0.087;
  const x = noise(3, 0.001);
  const clicks = [0.3, 0.75, 1.2, 1.65];
  for (const c of clicks) { const s = Math.round((c + lat) * SR); for (let i = 0; i < 300; i++) x[s + i] += 0.5 * Math.sin(i / 3) * Math.exp(-i / 80); }
  const m = measureLoopback(x, SR, 0, clicks);
  assert.ok(Math.abs(m - lat) < 0.003, `medida ${m}`);
  assert.equal(measureLoopback(noise(3, 0.001), SR, 0, clicks), null, 'con auriculares no hay clics: null');
});

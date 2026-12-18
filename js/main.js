// Mi Primera Canción · controlador de pantallas.
import { STYLES, getStyle, customStyle } from './music/styles.js';
import { parseChord, chordNameEs, NOTE_NAMES } from './music/theory.js';
import { MixGraph, TEMPOS, barSeconds, stateAt } from './audio/mix.js';
import { toBuffer, prepareTracks, renderSong, bufferToWav } from './audio/render.js';
import { audio, ensureAudio, loadStyleSounds, latencySec, runEnhance, setSession } from './app/engine.js';
import { ensureMic, micTest, headphonesHint, measureSync, deniedHelpHtml } from './app/micflow.js';
import { keyboardHtml, mountKeyboard } from './app/keyboard.js';
import { esc, toast, clearToast, modal, confirmBox, askText, closeAllModals, sleep } from './app/ui.js';
import * as db from './store/db.js';
import { createSong, songStyle, barSec, fitLength, addTrack, addTake, activeTake, setPart, setRhythm, setEnergy, History, KIND } from './song/song.js';
import { activeLoudness, findIssues, melodyNotes, yin, VIOLIN_STRINGS, StableTuner, tunerHint } from './dsp/analysis.js';
import { harmonize, proposals } from './music/accompany.js';

const app = document.getElementById('app');
const S = {
  screen: 'home', mode: 'ensayar', instrument: 'violin', styleId: null, previewId: null, loading: null,
  p: { tempo: 'normal', loopBars: 4, part: 0, baseMode: 'base', metronome: true, energy: 0, rhythm: 0, parts: null, take: null, listened: false },
  song: null, history: null, kbLo: 60, hints: true, micChecked: false,
};
let kb = null; // teclado montado
let kbNotes = null; // notas en grabación
let liveRec = null; // grabación en curso
const TARGET_LOUD = 0.2; // sonoridad (antes del bus maestro) a la que se igualan las tomas

// ============================================================ navegación
function go(screen) {
  stopAll();
  clearToast();
  S.screen = screen;
  render();
  window.scrollTo(0, 0);
  history.pushState({ screen }, '');
}
window.addEventListener('popstate', () => { stopAll(); closeAllModals(); S.screen = backOf(S.screen); render(); });
const backOf = (s) => ({ instrumento: 'home', bases: S.mode === 'ensayar' ? 'instrumento' : 'home', ensayo: 'bases', cancion: 'home', canciones: 'home', afinador: 'ensayo' }[s] || 'home');

function stopAll() {
  audio.transport?.stop();
  if (liveRec) cancelLiveRec();
  S.previewId = null;
  kb?.destroy(); kb = null;
}

function render() {
  const f = { home, instrumento, bases, ensayo, cancion, canciones, afinador }[S.screen] || home;
  app.innerHTML = f();
  after[S.screen]?.();
}
const after = {};

// ============================================================ portada
function home() {
  return `<div class="home-hero"><div class="notes">🎻🎹🎤</div><h1>Mi Primera Canción</h1><p class="sub">¿Qué te apetece hoy?</p></div>
  <div class="home-big">
    <button class="btn primary" data-act="go-ensayar"><span class="ico">🎻</span>Ensayar<small>Toca con una base y escúchate</small></button>
    <button class="btn" data-act="go-crear"><span class="ico">✨</span>Crear una canción<small>Graba, añade instrumentos y guárdala</small></button>
  </div>
  <div class="home-links"><button class="btn quiet" data-act="go-canciones"><span class="ico">📁</span> Mis canciones</button></div>
  <button class="adult-link" data-act="adults">Para mayores: ajustes y ayuda</button>`;
}

// ============================================================ ensayar: instrumento
const INSTRUMENTS = [
  { id: 'violin', emoji: '🎻', name: 'Violín' },
  { id: 'piano', emoji: '🎹', name: 'Piano', sub: 'el de verdad' },
  { id: 'teclado', emoji: '📱', name: 'Piano en el móvil' },
  { id: 'voz', emoji: '🎤', name: 'Voz', sub: 'cantar' },
];
function instrumento() {
  return `${top('¿Qué vas a tocar?')}
  <div class="choices">${INSTRUMENTS.map((i) => `<button class="choice" data-act="pick-inst" data-id="${i.id}"><span class="ico">${i.emoji}</span>${i.name}${i.sub ? `<small>${i.sub}</small>` : ''}</button>`).join('')}</div>`;
}

function top(title, extra = '') {
  return `<div class="topbar"><button class="back" data-act="back" aria-label="Volver">←</button><h1>${esc(title)}</h1>${extra}</div>`;
}

// ============================================================ elegir base
function bases() {
  const sel = S.styleId;
  const st = sel && sel !== 'none' ? getStyle(sel) : null;
  const label = S.mode === 'ensayar' ? 'Ensayar con' : 'Crear con';
  return `${top('Elige una base')}
  <p class="sub" style="margin:0 4px 12px">Toca una para escucharla. Vuelve a tocar para pararla.</p>
  <div class="choices">${STYLES.map((s) => `<button class="choice base-card ${sel === s.id ? 'sel' : ''} ${S.previewId === s.id ? 'playing' : ''}" style="--c:${s.color}" data-act="preview" data-id="${s.id}">
      ${S.previewId === s.id ? '<span class="badge">▶ suena</span>' : ''}${S.loading === s.id ? '<span class="badge">cargando…</span>' : ''}
      <span class="ico">${s.emoji}</span>${s.name}<small>${s.desc}</small></button>`).join('')}
    ${S.mode === 'crear' ? `<button class="choice ${sel === 'none' ? 'sel' : ''}" data-act="pick-none"><span class="ico">🎙️</span>Empezar sin base<small>Tú sola con el metrónomo</small></button>` : ''}
  </div>
  <div style="position:sticky;bottom:calc(10px + var(--safe-b));margin-top:16px">
    <button class="btn primary" data-act="bases-go" ${sel ? '' : 'disabled'}>${sel === 'none' ? '<span class="ico">🎙️</span> Empezar sin base' : sel ? `<span class="ico">${st.emoji}</span> ${label} ${esc(st.name)}` : 'Elige una base'}</button>
  </div>`;
}

async function previewStyle(id) {
  await ensureAudio();
  const t = audio.transport;
  if (S.previewId === id) { t.stop(); S.previewId = null; render(); return; }
  t.stop();
  S.styleId = id;
  S.previewId = null;
  const style = getStyle(id);
  S.loading = id; render();
  try { await loadStyleSounds(style); } catch (e) { S.loading = null; render(); toast('No se han podido cargar los sonidos. ¿Hay conexión?'); return; }
  S.loading = null;
  if (S.screen !== 'bases' || S.styleId !== id) return;
  S.previewId = id;
  const graph = new MixGraph(audio.ctx, style);
  graph.output.connect(audio.ctx.destination);
  t.start({ graph, style, arr: { parts: style.on, energy: 0, rhythm: 0, automation: [] }, bpm: style.bpm, fromBar: 0, loop: { start: 0, end: 8 } });
  render();
}

// ============================================================ ensayo
function practiceStyle() { return getStyle(S.styleId); }
function practiceBpm() { return Math.round(practiceStyle().bpm * TEMPOS[S.p.tempo]); }
function practiceArr() {
  const st = practiceStyle();
  if (!S.p.parts) {
    S.p.parts = [...st.on];
  }
  const parts = S.p.baseMode === 'base' ? S.p.parts : S.p.baseMode === 'ritmo' ? ['ritmo', ...(st.parts.palmas ? ['palmas'] : [])] : [];
  return { parts, energy: S.p.energy, rhythm: S.p.rhythm, automation: [] };
}
function loopRange() {
  const start = S.p.loopBars === 8 ? 0 : S.p.part * 4;
  return { start, end: start + S.p.loopBars };
}

function ensayo() {
  const st = practiceStyle();
  const inst = INSTRUMENTS.find((i) => i.id === S.instrument);
  const playing = audio.transport?.playing && !liveRec;
  const lr = loopRange();
  const p = S.p;
  const partsChips = Object.entries(st.parts).filter(([id]) => S.p.baseMode === 'base' || id === 'ritmo').map(([id, pt]) => {
    const on = practiceArr().parts.includes(id);
    return `<button class="chip ${on ? 'on' : 'off'}" data-act="p-part" data-id="${id}" aria-pressed="${on}">${pt.emoji} ${pt.label}</button>`;
  }).join('');
  return `${top(`${inst.emoji} ${st.name}`, S.instrument === 'violin' ? '<button class="iconbtn" data-act="go-afinador">🎯 Afinar</button>' : '')}
  <div class="card stage">
    <div class="count" id="count">${inst.emoji}</div>
    <div class="chord" id="chord">${chordHtml(st.chords[lr.start])}</div>
    <div class="beats" id="beats">${'<span></span>'.repeat(st.meter)}</div>
    <div class="barinfo" id="barinfo">Compases ${lr.start + 1}–${lr.end} · ${{ lento: '🐢 Más lento', normal: '🙂 Normal', rapido: '🐇 Más rápido' }[p.tempo] || ''}</div>
  </div>
  ${S.instrument === 'teclado' ? keyboardHtml(S.kbLo) : ''}
  <div class="stack" style="margin-top:14px">
    <button class="btn primary" data-act="p-play" id="playbtn">${playing ? '<span class="ico">■</span> Parar' : '<span class="ico">▶</span> Empezar'}</button>
    ${p.take ? takeCardHtml() : `<button class="btn rec" data-act="p-rec"><span class="ico">🔴</span> Grabarme <small style="font-weight:500">(${lr.end - lr.start} compases)</small></button>`}
  </div>
  <div class="label">Velocidad</div>
  <div class="seg">${[['lento', '🐢', 'Más lento'], ['normal', '🙂', 'Normal'], ['rapido', '🐇', 'Más rápido']].map(([k, e, l]) => `<button class="${p.tempo === k ? 'sel' : ''}" data-act="p-tempo" data-id="${k}"><span class="ico">${e}</span>${l}</button>`).join('')}</div>
  <details class="more" id="p-more" ${p.moreOpen ? 'open' : ''}><summary>⚙️ Más opciones</summary>
  <div class="label">Repetir</div>
  <div class="seg">${[4, 8].map((n) => `<button class="${p.loopBars === n ? 'sel' : ''}" data-act="p-loop" data-id="${n}">${n} compases</button>`).join('')}</div>
  ${p.loopBars === 4 ? `<div class="seg" style="margin-top:8px">${[0, 1].map((k) => `<button class="${p.part === k ? 'sel' : ''}" data-act="p-section" data-id="${k}">Compases ${k * 4 + 1}–${k * 4 + 4}</button>`).join('')}</div>` : ''}
  <div class="label">¿Qué suena contigo?</div>
  <div class="seg">${[['base', '🎶', 'Base'], ['ritmo', '🥁', 'Solo ritmo'], ['metro', '⏱️', 'Solo metrónomo']].map(([k, e, l]) => `<button class="${p.baseMode === k ? 'sel' : ''}" data-act="p-mode" data-id="${k}"><span class="ico">${e}</span>${l}</button>`).join('')}</div>
  ${p.baseMode !== 'metro' ? `<div class="label">Instrumentos de la base</div><div class="chips">${partsChips}</div>` : ''}
  <div class="label">Otros</div>
  <div class="chips">
    <button class="chip ${p.metronome ? 'on' : 'off'}" data-act="p-metro">⏱️ Metrónomo</button>
    ${p.baseMode === 'base' ? `<button class="chip ${p.energy ? 'on' : ''}" data-act="p-energy">${p.energy ? '⚡ Con más energía' : '🌙 Suave'}</button>` : ''}
    ${p.baseMode !== 'metro' && st.parts.ritmo ? `<button class="chip" data-act="p-rhythm">🥁 Otro ritmo</button>` : ''}
  </div></details>`;
}

function chordHtml(sym) {
  const c = parseChord(sym);
  return `${chordNameEs(sym)}<small>${c.pcs.map((pc) => NOTE_NAMES[pc]).join(' · ')}</small>`;
}

function takeCardHtml() {
  const t = S.p.take;
  return `<div class="card"><h3>🎧 Tu grabación</h3><p class="sub">Compases ${t.loop.start + 1}–${t.loop.end} · ${t.bpm} pulsos/min</p>
    <div class="stack" style="margin-top:10px">
      <button class="btn ${S.p.listened ? 'quiet' : 'primary'}" data-act="p-listen" id="listenbtn"><span class="ico">▶</span> Escucharme</button>
      <div class="row"><button class="btn quiet" data-act="p-rec"><span class="ico">🔁</span> Grabar otra vez</button>
      <button class="btn ${S.p.listened ? 'primary' : 'ok'}" data-act="p-use"><span class="ico">✨</span> Usar en mi canción</button></div>
    </div></div>`;
}

after.ensayo = () => {
  const st = practiceStyle();
  document.getElementById('p-more')?.addEventListener('toggle', (e) => { S.p.moreOpen = e.target.open; });
  if (S.instrument === 'teclado') mountKb(st);
};

function mountKb(style) {
  const el = document.getElementById('kb');
  if (!el) return;
  kb = mountKeyboard(el, S.kbLo, {
    onDown: (m, v) => {
      ensureAudio();
      const t = audio.ctx.currentTime;
      const src = audio.bank.play(audio.ctx, audio.liveOut, 'piano', m, t, 6, v, { release: 0.5 });
      kbHeld.set(m, { src, t, v });
    },
    onUp: (m) => {
      const h = kbHeld.get(m);
      if (!h) return;
      kbHeld.delete(m);
      const t = audio.ctx.currentTime;
      try { h.src?.stop(t + 0.6); } catch { /* ya parado */ }
      if (kbNotes) kbNotes.push({ ct: h.t, d: Math.max(0.08, t - h.t), n: m, v: h.v });
    },
  });
  ensureAudio().then(() => audio.bank.load(audio.ctx, ['piano']));
  updateHints(style, null);
}
const kbHeld = new Map();

function updateHints(style, bar, chords) {
  if (!kb) return;
  if (!S.hints) { kb.setHints(null); return; }
  const prog = chords || style.chords;
  const sym = prog[((bar ?? loopRange().start) % prog.length + prog.length) % prog.length];
  kb.setHints(new Set(parseChord(sym).pcs));
}

/** Pantalla visual sincronizada con lo que suena. */
let lastBeatKey = '';
function onPos(ev, style, chords) {
  if (ev.type !== 'pos' || ev.waiting) return;
  // con la ventana de grabación abierta, se actualiza la de la ventana (la pantalla de detrás tiene los mismos id)
  const $ = (id) => recOverlay?.el.querySelector('#' + id) || document.getElementById(id);
  const count = $('count');
  const beats = $('beats');
  const chord = $('chord');
  const info = $('barinfo');
  const key = `${ev.bar}:${ev.beat}`;
  if (key === lastBeatKey) return;
  lastBeatKey = key;
  if (beats) [...beats.children].forEach((s, i) => { s.className = i === ev.beat ? (i === 0 ? 'now one' : 'now') : ''; });
  if (ev.countIn) {
    if (count) count.textContent = String(ev.beat + 1);
    if (info) info.textContent = 'Prepárate…';
    return;
  }
  const prog = chords || style.chords;
  const sym = prog[ev.bar % prog.length];
  if (count) count.textContent = liveRec ? '🔴' : '🎵';
  const rt = document.getElementById('rectitle');
  if (rt && liveRec && !rt.dataset.live) { rt.dataset.live = '1'; rt.innerHTML = `<span class="recdot"></span> ${esc(recTitle)}`; }
  if (chord && !ev.ending) chord.innerHTML = chordHtml(sym);
  if (info) info.textContent = ev.ending ? 'Final' : `Compás ${ev.bar + 1}`;
  updateHints(style, ev.bar, chords);
  const head = document.getElementById('tl-head');
  if (head && S.song) head.style.left = Math.min(100, ((ev.songTime !== undefined ? (ev.bar + (ev.beat + ev.frac) / ev.meter) : 0) / Math.max(1, S.song.bars)) * 100) + '%';
}

async function practicePlay() {
  await ensureAudio();
  const t = audio.transport;
  if (t.playing) { t.stop(); render(); return; }
  const style = practiceStyle();
  await loadStyleSounds(style);
  const graph = new MixGraph(audio.ctx, style);
  graph.output.connect(audio.ctx.destination);
  const lr = loopRange();
  S.p.arr = practiceArr();
  t.start({ graph, style, arr: S.p.arr, bpm: practiceBpm(), fromBar: lr.start, loop: lr, countIn: 1, metronome: S.p.metronome || S.p.baseMode === 'metro' });
  bindPos(style);
  render();
}

let unbindPos = null;
function bindPos(style, chords) {
  unbindPos?.();
  unbindPos = audio.transport.on((ev) => {
    onPos(ev, style, chords);
    if (ev.type === 'stop' || ev.type === 'ended') {
      lastBeatKey = '';
      const btn = document.getElementById('playbtn');
      if (btn && S.screen === 'ensayo') btn.innerHTML = '<span class="ico">▶</span> Empezar';
      const pb = document.getElementById('songplay');
      if (pb) pb.textContent = '▶';
      const lb = document.getElementById('listenbtn');
      if (lb) lb.innerHTML = '<span class="ico">▶</span> Escucharme';
    }
  });
}

/** Grabar una vuelta en el ensayo (con cuenta de entrada). */
async function practiceRecord() {
  await ensureAudio();
  audio.transport.stop();
  const style = practiceStyle();
  await loadStyleSounds(style);
  const lr = loopRange();
  const bpm = practiceBpm();
  const arr = practiceArr();
  const withBase = arr.parts.length > 0;
  if (S.instrument !== 'teclado') {
    if (!(await ensureMic())) return;
    if (!S.micChecked) { await micTest({ kind: KIND[S.instrument].dsp }); S.micChecked = true; }
    if (withBase) {
      const go = await headphonesHint(() => quickSample(style, arr, bpm));
      if (!go) return;
    }
  }
  const graph = new MixGraph(audio.ctx, style);
  graph.output.connect(audio.ctx.destination);
  const metro = S.p.metronome || S.p.baseMode === 'metro';
  liveRec = { kind: S.instrument, style, startBar: lr.start, bs: barSeconds(style, bpm) };
  if (S.instrument === 'teclado') kbNotes = [];
  else audio.recorder.start();
  const firstBar = audio.transport.start({ graph, style, arr, bpm, fromBar: lr.start, endBar: lr.end, ending: false, countIn: 1, metronome: metro });
  liveRec.firstBar = firstBar;
  bindPos(style);
  showRecOverlay('Grabando una vuelta', () => finishPractice(true));
  const off = audio.transport.on((ev) => { if (ev.type === 'ended') { off(); finishPractice(false); } });
  liveRec.off = off;
}

function quickSample(style, arr, bpm) {
  const g = new MixGraph(audio.ctx, style);
  g.output.connect(audio.ctx.destination);
  audio.transport.start({ graph: g, style, arr, bpm, fromBar: 0, endBar: 2, ending: false });
}

let recOverlay = null;
let recTitle = '';
function showRecOverlay(title, onStop) {
  recOverlay?.close();
  recTitle = title;
  recOverlay = modal(`<h2 class="center" id="rectitle">⏳ Prepárate…</h2>
    <div class="stage"><div class="count" id="count">…</div><div class="chord" id="chord"></div><div class="beats" id="beats">${'<span></span>'.repeat(liveRec?.style?.meter || 4)}</div><div class="barinfo" id="barinfo">Prepárate…</div></div>
    <div class="meter"><i id="reclvl"></i></div>
    ${liveRec?.kind === 'teclado' ? keyboardHtml(S.kbLo) : ''}
    <button class="btn rec" data-stop><span class="ico">■</span> Parar</button>`, { dismissable: false });
  recOverlay.el.querySelector('[data-stop]').onclick = onStop;
  if (liveRec?.kind === 'teclado') { kb?.destroy(); mountKb(liveRec.style); }
  const tick = () => {
    if (!liveRec || !recOverlay) return;
    const l = audio.recorder?.capturing ? audio.recorder.level() : null;
    const el = document.getElementById('reclvl');
    if (el && l) el.style.width = Math.min(100, Math.max(0, (20 * Math.log10(l.rms + 1e-6) + 60) * 1.8)) + '%';
    if (audio.recorder?.interrupted) { toast('El micrófono se ha cortado. Guardamos lo grabado.'); onStop(); return; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function hideRecOverlay() { recOverlay?.close(); recOverlay = null; }

function cancelLiveRec() {
  if (!liveRec) return;
  liveRec.off?.();
  if (audio.recorder?.capturing) audio.recorder.stop();
  kbNotes = null;
  liveRec = null;
  hideRecOverlay();
}

/** Convierte lo capturado en una toma alineada con la canción (descontando la latencia). */
async function collectTake(rec) {
  const lat = latencySec();
  if (rec.kind === 'teclado') {
    const outLat = (audio.ctx.outputLatency || 0) + (audio.ctx.baseLatency || 0);
    const notes = (kbNotes || []).map((n) => ({ t: rec.startBar * rec.bs + (n.ct - outLat - rec.firstBar), d: n.d, n: n.n, v: n.v })).filter((n) => n.t > -0.5);
    kbNotes = null;
    return notes.length ? { notes, startSec: rec.startBar * rec.bs, durSec: Math.max(...notes.map((n) => n.t + n.d)) - rec.startBar * rec.bs } : null;
  }
  const cap = await audio.recorder.stop();
  if (!cap.data.length) return null;
  const sr = cap.sampleRate;
  let startSec = rec.startBar * rec.bs + (cap.startTime - lat - rec.firstBar);
  // fuera la cuenta de entrada: se guarda desde 0,3 s antes del primer compás
  const keepFrom = rec.startBar * rec.bs - 0.3;
  let data = cap.data;
  if (startSec < keepFrom) {
    const cut = Math.round((keepFrom - startSec) * sr);
    data = data.slice(Math.min(cut, data.length));
    startSec = keepFrom;
  }
  if (data.length < sr * 0.2) return null;
  return { data, sr, startSec, durSec: data.length / sr };
}

async function finishPractice(manual) {
  const rec = liveRec;
  if (!rec) return;
  rec.off?.();
  liveRec = null;
  audio.transport.stop();
  hideRecOverlay();
  const take = await collectTake(rec);
  if (!take) { toast('No se ha grabado nada. ¡Prueba otra vez!'); render(); return; }
  const lr = loopRange();
  S.p.take = { ...take, kind: rec.kind, styleId: S.styleId, bpm: practiceBpm(), tempo: S.p.tempo, loop: lr, arr: practiceArr() };
  S.p.listened = false;
  render();
  toast(manual ? 'Grabación guardada. ¡Escúchate!' : '¡Vuelta grabada! Escúchate.');
}

async function practiceListen() {
  const t = audio.transport;
  if (t.playing) { t.stop(); return; }
  const tk = S.p.take;
  const style = getStyle(tk.styleId);
  await loadStyleSounds(style);
  const graph = new MixGraph(audio.ctx, style);
  graph.output.connect(audio.ctx.destination);
  const fake = { tracks: [{ id: 'x', kind: tk.kind, volume: 1, muted: false, pan: 0, reverb: tk.kind !== 'voz', takes: [{ id: 'k', audioId: 'mem', notes: tk.notes, startSec: tk.startSec, durSec: tk.durSec, matchGain: matchGain(tk) }], activeTake: 'k' }] };
  const { tracks, noteTracks } = await prepareTracks(audio.ctx, fake, graph, async () => ({ sr: tk.sr, data: tk.data }));
  t.start({ graph, style, arr: tk.arr, bpm: tk.bpm, fromBar: tk.loop.start, endBar: tk.loop.end, ending: false, tracks, noteTracks, countIn: 0 });
  bindPos(style);
  S.p.listened = true;
  const lb = document.getElementById('listenbtn');
  if (lb) lb.innerHTML = '<span class="ico">■</span> Parar';
}

function matchGain(tk) {
  if (tk.notes) return 1;
  const l = activeLoudness(tk.data, tk.sr);
  return l > 0 ? Math.max(0.3, Math.min(6, TARGET_LOUD / l)) : 1;
}

/** "Usar en mi canción": crea la canción con la toma, la base, la velocidad y el punto de inicio. */
async function useTake() {
  audio.transport.stop();
  const tk = S.p.take;
  const style = getStyle(tk.styleId);
  const song = createSong({ styleId: tk.styleId, bpm: tk.bpm, energy: tk.arr.energy, rhythm: tk.arr.rhythm, parts: tk.arr.parts.length ? [...tk.arr.parts] : [...style.on] });
  song.bars = Math.max(8, tk.loop.end);
  await addRecordedTake(song, tk.kind, tk);
  fitLength(song);
  await db.putSong(song);
  S.song = song;
  S.history = new History(song);
  S.p.take = null;
  go('cancion');
  toast('¡Tu grabación ya está en tu canción! 🎉');
}

async function addRecordedTake(song, kind, tk, track = null) {
  const t = track || addTrack(song, kind);
  if (tk.notes) {
    addTake(t, { notes: tk.notes, startSec: tk.startSec, durSec: tk.durSec });
    return t;
  }
  const audioId = db.uid('a');
  await db.putAudio(audioId, tk.sr, tk.data);
  const issues = findIssues(tk.data, tk.sr, { startSec: tk.startSec, barSec: barSec(song), kind }).filter((i) => i.bar >= 0);
  addTake(t, { audioId, startSec: tk.startSec, durSec: tk.durSec, sr: tk.sr, matchGain: matchGain(tk), issues, ...(tk.extra || {}) });
  return t;
}

// ============================================================ afinador
function afinador() {
  return `${top('🎯 Afinar el violín')}
  <p class="sub center">Elige la cuerda y tócala sin poner los dedos, despacito.</p>
  <div class="seg" style="margin:12px 0">${VIOLIN_STRINGS.map((s) => `<button class="${tunerString === s.id ? 'sel' : ''}" data-act="tune-string" data-id="${s.id}"><span class="ico">${s.name}</span></button>`).join('')}</div>
  <div class="card">
    <div class="tuner-note" id="tn">${VIOLIN_STRINGS.find((s) => s.id === tunerString).name}</div>
    <div class="tuner-needle"><div class="scale"></div><div class="mid"></div><div class="mark" id="tm"></div></div>
    <div class="tuner-labels"><span>⬅ más grave</span><span>más agudo ➡</span></div>
    <div class="status warn" id="th">Toca la cuerda para empezar 🎻</div>
  </div>
  <button class="btn primary" style="margin-top:14px" data-act="ref-tone"><span class="ico">🔔</span> Escuchar la nota</button>
  <p class="sub center" style="margin-top:12px">Si la raya queda muy lejos del centro, pide a un mayor que te ayude a girar la clavija.</p>`;
}
let tunerString = 'A';
let tunerRaf = null;
after.afinador = async () => {
  if (!(await ensureMic())) { S.screen = 'ensayo'; render(); return; }
  const tuner = new StableTuner();
  const buf = new Float32Array(4096);
  const an = audio.ctx.createAnalyser();
  an.fftSize = 4096;
  audio.recorder.source.connect(an);
  const loop = () => {
    if (S.screen !== 'afinador') { an.disconnect(); return; }
    an.getFloatTimeDomainData(buf);
    const s = VIOLIN_STRINGS.find((x) => x.id === tunerString);
    const r = yin(buf, audio.ctx.sampleRate, { fmin: 150, fmax: 900, threshold: 0.12 });
    const mark = document.getElementById('tm'), hint = document.getElementById('th');
    if (r && r.clarity > 0.85 && mark) {
      let cents = 1200 * Math.log2(r.freq / s.freq);
      if (Math.abs(cents) > 350) { tuner.reset(); hint.className = 'status warn'; hint.textContent = `Eso parece otra cuerda. Toca la de ${s.name}.`; }
      else {
        mark.style.left = 50 + Math.max(-48, Math.min(48, cents / 1)) + '%';
        const stable = tuner.push(cents, audio.ctx.currentTime);
        if (stable !== null) { const h = tunerHint(stable); hint.className = 'status ' + (h.ok ? 'ok' : 'warn'); hint.textContent = h.text; }
        else { hint.className = 'status warn'; hint.textContent = 'Sigue tocando, te estoy escuchando… 🎻'; }
      }
    }
    tunerRaf = requestAnimationFrame(loop);
  };
  loop();
};

// ============================================================ canción
function cancion() {
  const song = S.song;
  const style = songStyle(song);
  const playing = audio.transport?.playing && !liveRec;
  const hasAudio = song.tracks.some((t) => t.takes.length);
  const st = stateAt(song.arr, 0);
  const on = (p) => song.arr.parts.includes(p) || song.arr.automation.some((a) => a.part === p && a.on);
  const layers = song.noBase ? '' : `<div class="label">Probar sonidos · entran en el siguiente compás</div>
    <div class="grid2">
      ${style.parts.chelo ? `<button class="btn ${on('chelo') ? 'on' : ''}" data-act="layer" data-id="chelo"><span class="ico">🎻</span>${on('chelo') ? 'Quitar chelo' : 'Añadir chelo'}</button>` : ''}
      <button class="btn ${on('ritmo') ? 'on' : ''}" data-act="rhythm"><span class="ico">🥁</span>${on('ritmo') ? 'Otro ritmo' : 'Poner ritmo'}</button>
      <button class="btn ${on('coros') ? 'on' : ''}" data-act="layer" data-id="coros"><span class="ico">👄</span>${on('coros') ? 'Quitar coros' : 'Añadir coros'}</button>
      <button class="btn ${st.energy ? 'on' : ''}" data-act="energy"><span class="ico">${st.energy ? '🌙' : '⚡'}</span>${st.energy ? 'Más suave' : 'Con más energía'}</button>
    </div>`;
  return `<div class="topbar"><button class="back" data-act="back" aria-label="Volver">←</button>
      <button class="titlebtn" data-act="rename" aria-label="Cambiar el título">${esc(song.title)} ✏️</button><span class="saved" id="saved">Se guarda sola ✓</span></div>
  <div class="card">
    <div class="transport">
      <button class="playbig" data-act="song-play" id="songplay" aria-label="Escuchar mi canción">${playing ? '■' : '▶'}</button>
      <div class="timeline"><div class="tl">${'<span></span>'.repeat(song.bars)}<i class="head" id="tl-head"></i></div>
        <div class="barinfo" id="barinfo" style="margin-top:6px">${song.bars} compases · ${song.noBase ? 'sin base' : style.emoji + ' ' + esc(style.name) + ' · ' + ({ lento: '🐢 más lento', normal: '🙂 normal', rapido: '🐇 más rápido' }[Object.keys(TEMPOS).find((k) => Math.round(style.bpm * TEMPOS[k]) === song.bpm)] || song.bpm + ' pulsos/min')}</div>
        <div class="hidden"><div id="count"></div><div id="chord"></div><div id="beats"></div></div></div>
    </div>
  </div>
  <div class="label">${hasAudio ? 'Grabar otra pista' : 'Grabar'}</div>
  <div class="grid2">
    <button class="btn ${hasAudio ? 'quiet' : 'rec'}" data-act="song-rec" data-id="violin"><span class="ico">🎻</span>Violín</button>
    <button class="btn ${hasAudio ? 'quiet' : 'rec'}" data-act="song-rec" data-id="voz"><span class="ico">🎤</span>Cantar</button>
    <button class="btn ${hasAudio ? 'quiet' : 'rec'}" data-act="song-rec" data-id="piano"><span class="ico">🎹</span>Piano</button>
    <button class="btn ${hasAudio ? 'quiet' : 'rec'}" data-act="song-rec" data-id="teclado"><span class="ico">📱</span>Piano en el móvil</button>
  </div>
  ${layers}
  ${song.tracks.length ? `<div class="label">Tus pistas</div>${song.tracks.map(trackHtml).join('')}` : `<p class="sub center" style="margin-top:14px">Aún no hay grabaciones. ¡Toca un botón rojo para grabar!</p>`}
  ${song.noBase && song.tracks.some((t) => (t.kind === 'violin' || t.kind === 'voz') && t.takes.length) ? `<button class="btn ok" style="margin-top:14px" data-act="accompany"><span class="ico">🪄</span> Acompaña mi melodía</button>` : ''}
  <div class="label">La base</div>
  <div class="card">
    ${song.noBase ? '<p>Sin base: solo tus grabaciones.</p>' : `<div class="chips">${Object.entries(style.parts).filter(([id]) => id !== 'chelo' && id !== 'coros').map(([id, pt]) => `<button class="chip ${on(id) ? 'on' : 'off'}" data-act="song-part" data-id="${id}">${pt.emoji} ${pt.label}</button>`).join('')}</div>`}
    ${!hasAudio ? `<div class="seg" style="margin-top:12px">${[['lento', '🐢', 'Más lento'], ['normal', '🙂', 'Normal'], ['rapido', '🐇', 'Más rápido']].map(([k, e, l]) => `<button class="${Math.round(style.bpm * TEMPOS[k]) === song.bpm ? 'sel' : ''}" data-act="song-tempo" data-id="${k}"><span class="ico">${e}</span>${l}</button>`).join('')}</div>` : ''}
    <button class="btn quiet small" style="margin-top:10px" data-act="change-base">🔄 Cambiar a otra base</button>
  </div>
  <div class="footer-actions">
    <button class="btn quiet" data-act="undo" ${S.history?.canUndo ? '' : 'disabled'}>↶ Deshacer</button>
    <button class="btn quiet" data-act="redo" ${S.history?.canRedo ? '' : 'disabled'}>↷ Rehacer</button>
  </div>
  <div class="stack" style="margin-top:12px">
    <button class="btn ok" data-act="save"><span class="ico">💾</span> Guardar con un título</button>
    <button class="btn quiet" data-act="export"><span class="ico">⬇️</span> Descargar mi canción</button>
  </div>`;
}

function trackHtml(t) {
  const k = activeTake(t);
  const kind = KIND[t.kind];
  const issues = k?.issues || [];
  return `<div class="card" data-track="${t.id}">
    <div class="track"><div class="em">${kind.emoji}</div>
      <div><div class="name">${esc(t.name)}</div><div class="meta">${k ? esc(k.label) : 'sin grabar'}${t.useEnhanced ? ' · ✨ mejorado' : ''}${t.reverb && t.kind === 'voz' ? ' · ambiente' : ''}</div></div>
      <button class="chip ${t.muted ? '' : 'on'}" data-act="t-mute" data-id="${t.id}" aria-label="${t.muted ? 'Activar' : 'Silenciar'} ${esc(t.name)}">${t.muted ? '🔇' : '🔊'}</button></div>
    <input type="range" min="0" max="1.6" step="0.05" value="${t.volume}" data-act-input="t-vol" data-id="${t.id}" aria-label="Volumen de ${esc(t.name)}">
    <div class="track-actions">
      ${t.takes.length > 1 ? `<button class="chip" data-act="t-version" data-id="${t.id}">🔀 ${esc(k.label)} (${t.takes.length})</button>` : ''}
      <button class="chip" data-act="t-again" data-id="${t.id}">🔁 Otra versión</button>
      ${kind.dsp && k && !k.notes ? `<button class="chip" data-act="t-enhance" data-id="${t.id}">✨ Mejorar sonido</button>` : ''}
      <button class="chip" style="margin-left:auto" data-act="t-del" data-id="${t.id}" aria-label="Quitar ${esc(t.name)}">🗑️ Quitar</button>
    </div>
    ${issues.slice(0, 2).map((i) => `<div class="issue"><span>${i.type === 'saturada' ? '⚠️ En el compás ' + (i.bar + 1) + ' sonó demasiado fuerte' : '⚠️ En el compás ' + (i.bar + 1) + ' se oye un ruido'}</span><button class="btn small primary" style="width:auto" data-act="t-fix" data-id="${t.id}" data-bar="${i.bar}">🔁 Repetir ese trozo</button></div>`).join('')}
  </div>`;
}

let saveTimer = null;
function changed({ rerender = true } = {}) {
  S.song.updatedAt = Date.now();
  S.history.push(S.song);
  const el = document.getElementById('saved');
  if (el) el.textContent = 'Guardando…';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    await db.putSong(S.song);
    const e2 = document.getElementById('saved');
    if (e2) e2.textContent = 'Se guarda sola ✓';
  }, 300);
  if (rerender) render();
}

async function loadAudio(id) { return db.getAudio(id); }

async function songPlay({ fromBar = 0, exclude = null, endBar } = {}) {
  await ensureAudio();
  const song = S.song;
  const style = songStyle(song);
  if (!song.noBase) await loadStyleSounds(style); else await audio.bank.load(audio.ctx, ['piano']);
  const graph = new MixGraph(audio.ctx, style);
  graph.output.connect(audio.ctx.destination);
  const view = exclude ? { ...song, tracks: song.tracks.filter((t) => t.id !== exclude) } : song;
  const { tracks, noteTracks } = await prepareTracks(audio.ctx, view, graph, loadAudio);
  bindPos(style, song.arr.chords);
  return { graph, style, tracks, noteTracks, opts: { graph, style, arr: song.arr, noBase: song.noBase, bpm: song.bpm, fromBar, endBar: endBar ?? song.bars, ending: !song.noBase, tracks, noteTracks, metronome: false } };
}

async function toggleSongPlay() {
  await ensureAudio();
  if (audio.transport.playing) { audio.transport.stop(); render(); return; }
  const { opts } = await songPlay();
  audio.transport.start(opts);
  const pb = document.getElementById('songplay');
  if (pb) pb.textContent = '■';
}

/** Grabar una pista nueva (o una versión nueva, o repetir un trozo). */
async function songRecord(kind, { track = null, fixBar = null } = {}) {
  await ensureAudio();
  audio.transport.stop();
  const song = S.song;
  const style = songStyle(song);
  if (kind !== 'teclado') {
    if (!(await ensureMic())) return;
    if (!S.micChecked) { await micTest({ kind: KIND[kind].dsp }); S.micChecked = true; }
    if (!song.noBase || song.tracks.some((t) => t.takes.length && !t.muted)) {
      const go = await headphonesHint(async () => { const { opts } = await songPlay({ endBar: 2 }); audio.transport.start({ ...opts, ending: false }); });
      if (!go) return;
    }
  }
  const fromBar = fixBar !== null ? Math.max(0, fixBar - 1) : 0;
  const endBar = fixBar !== null ? fixBar + 1 : undefined;
  const { opts } = await songPlay({ fromBar, exclude: fixBar !== null ? null : track?.id, endBar });
  const metro = song.noBase || song.metronome;
  const bs = barSec(song);
  liveRec = { kind, style, startBar: fromBar, bs, track, fixBar };
  if (kind === 'teclado') kbNotes = []; else audio.recorder.start();
  const firstBar = audio.transport.start({ ...opts, endBar, ending: false, countIn: 1, metronome: metro });
  liveRec.firstBar = firstBar;
  showRecOverlay(fixBar !== null ? `Repite el compás ${fixBar + 1}` : `Grabando ${KIND[kind].label.toLowerCase()}`, () => finishSongRec());
  if (endBar !== undefined) {
    const off = audio.transport.on((ev) => { if (ev.type === 'ended') { off(); finishSongRec(); } });
    liveRec.off = off;
  }
}

async function finishSongRec() {
  const rec = liveRec;
  if (!rec) return;
  rec.off?.();
  liveRec = null;
  audio.transport.stop();
  hideRecOverlay();
  const tk = await collectTake(rec);
  if (!tk) { toast('No se ha grabado nada. ¡Prueba otra vez!'); render(); return; }
  const song = S.song;
  if (rec.fixBar !== null && rec.fixBar !== undefined && !tk.notes) {
    const base = activeTake(rec.track);
    const orig = await db.getAudio(base.audioId);
    const spliced = spliceTake(orig, base.startSec, tk, rec.fixBar * rec.bs, (rec.fixBar + 1) * rec.bs);
    await addRecordedTake(song, rec.kind, { ...spliced, sr: orig.sr, extra: {} }, rec.track);
    activeTake(rec.track).label += ' (trozo repetido)';
    toast('Trozo cambiado. La versión anterior sigue guardada.');
  } else {
    await addRecordedTake(song, rec.kind, tk, rec.track);
    toast(rec.track ? 'Nueva versión guardada. La anterior sigue ahí.' : '¡Grabación añadida!');
  }
  fitLength(song);
  changed();
}

/** Sustituye [t0, t1) de la toma original por la nueva, con fundidos de 25 ms. */
function spliceTake(orig, origStart, neu, t0, t1) {
  const sr = orig.sr;
  const out = orig.data.slice();
  const fade = Math.round(0.025 * sr);
  const a = Math.max(0, Math.round((t0 - origStart) * sr));
  const b = Math.min(out.length, Math.round((t1 - origStart) * sr));
  for (let i = a - fade; i < b + fade; i++) {
    if (i < 0 || i >= out.length) continue;
    const j = Math.round(i + (origStart - neu.startSec) * sr);
    const nv = j >= 0 && j < neu.data.length ? neu.data[j] : 0;
    let w = 1;
    if (i < a) w = (i - (a - fade)) / fade;
    else if (i >= b) w = 1 - (i - b) / fade;
    out[i] = out[i] * (1 - w) + nv * w;
  }
  return { data: out, startSec: origStart, durSec: out.length / sr };
}

async function toggleLayer(part) {
  const song = S.song;
  const playing = audio.transport.playing;
  const on = song.arr.parts.includes(part) || song.arr.automation.some((a) => a.part === part && a.on);
  if (playing) {
    const bar = audio.transport.nextBar;
    const cur = stateAt(song.arr, bar).parts.has(part);
    setPart(song, part, !cur, bar);
    toast(!cur ? `Entra en el compás ${bar + 1} 🎶` : `Sale en el compás ${bar + 1}`);
    changed({ rerender: false });
    rerenderKeepPlaying();
  } else {
    setPart(song, part, !on);
    changed();
    previewBars();
  }
}

/** Repintar sin parar la música (los cambios se leen compás a compás). */
function rerenderKeepPlaying() {
  const y = window.scrollY;
  app.innerHTML = cancion();
  window.scrollTo(0, y);
}

/** Tras un cambio con la música parada, dos compases de muestra para escucharlo. */
async function previewBars() {
  const { opts } = await songPlay({ fromBar: 0, endBar: 2 });
  audio.transport.start({ ...opts, ending: false, tracks: opts.tracks, noteTracks: opts.noteTracks });
  const pb = document.getElementById('songplay');
  if (pb) pb.textContent = '■';
}

// ---------------------------------------------------------------- mejorar sonido (A/B)
async function enhanceDialog(track) {
  await ensureAudio();
  audio.transport.stop();
  const k = activeTake(track);
  const orig = await db.getAudio(k.audioId);
  const m = modal(`<div class="big-ico">✨</div><h2 class="center">Mejorar sonido</h2><p class="center sub" id="en-msg">Preparando la versión mejorada…</p><div class="meter"><i id="en-bar" style="width:30%"></i></div>`, { dismissable: false });
  let enh = k.enhancedId ? await db.getAudio(k.enhancedId) : null;
  let report = k.enhanceReport;
  if (!enh) {
    try {
      const r = await runEnhance(orig.data, orig.sr, KIND[track.kind].dsp);
      enh = { sr: orig.sr, data: r.y };
      report = r.report;
      const id = db.uid('e');
      await db.putAudio(id, orig.sr, r.y);
      k.enhancedId = id;
      k.enhanceReport = report;
      changed({ rerender: false });
    } catch (e) { m.close(); toast('No se ha podido mejorar: ' + e.message); return; }
  }
  m.close();
  const ctx = audio.ctx;
  const ga = ctx.createGain(), gb = ctx.createGain();
  const room = new MixGraph(ctx, songStyle(S.song));
  room.output.connect(ctx.destination);
  const chain = room.trackChain({ ...track, matchGain: k.matchGain, volume: 1, reverb: track.kind === 'voz' ? track.reverb : track.reverb });
  ga.connect(chain); gb.connect(chain);
  let which = track.useEnhanced ? 'b' : 'a';
  ga.gain.value = which === 'a' ? 1 : 0; gb.gain.value = which === 'b' ? 1 : 0;
  let srcs = [];
  const start = () => {
    srcs.forEach((s) => { try { s.stop(); } catch { /* nada */ } });
    const at = ctx.currentTime + 0.05;
    srcs = [[orig, ga], [enh, gb]].map(([a, g]) => { const s = ctx.createBufferSource(); s.buffer = toBuffer(ctx, a); s.loop = true; s.connect(g); s.start(at); return s; });
  };
  const set = (w) => {
    which = w;
    const t = ctx.currentTime;
    ga.gain.setTargetAtTime(w === 'a' ? 1 : 0, t, 0.02);
    gb.gain.setTargetAtTime(w === 'b' ? 1 : 0, t, 0.02);
    d.el.querySelectorAll('[data-ab]').forEach((b) => b.classList.toggle('sel', b.dataset.ab === w));
  };
  const d = modal(`<div class="big-ico">✨</div><h2 class="center">Escucha la diferencia</h2>
    <p class="center sub">Toca una y otra para comparar 👂 Suenan al mismo volumen.</p>
    <div class="ab" style="margin:14px 0"><button class="btn ${which === 'a' ? 'sel' : ''}" data-ab="a"><span class="ico">🎙️</span>Original</button><button class="btn ${which === 'b' ? 'sel' : ''}" data-ab="b"><span class="ico">✨</span>Mejorado</button></div>
    ${track.kind === 'voz' ? `<button class="chip ${track.reverb ? 'on' : ''}" data-amb style="margin:0 auto 12px">🏛️ Ambiente suave ${track.reverb ? 'sí' : 'no'}</button>` : ''}
    ${report?.steps?.length ? `<details class="more small"><summary>Para mayores: qué se ha hecho</summary><p class="sub" style="font-size:14px">${esc(report.steps.join(' · '))}</p></details>` : ''}
    <div class="stack" style="margin-top:12px"><button class="btn primary" data-use>✨ Usar el sonido mejorado</button><button class="btn quiet" data-keep>Dejar el original</button></div>`, { onClose: () => { srcs.forEach((s) => { try { s.stop(); } catch { /* nada */ } }); room.master.disconnect(); } });
  d.el.querySelectorAll('[data-ab]').forEach((b) => { b.onclick = () => set(b.dataset.ab); });
  const amb = d.el.querySelector('[data-amb]');
  if (amb) amb.onclick = () => { track.reverb = !track.reverb; amb.classList.toggle('on', track.reverb); amb.textContent = `🏛️ Ambiente suave ${track.reverb ? 'sí' : 'no'}`; changed({ rerender: false }); d.close(); enhanceDialog(track); };
  d.el.querySelector('[data-use]').onclick = () => { track.useEnhanced = true; d.close(); changed(); toast('Usando el sonido mejorado ✨'); };
  d.el.querySelector('[data-keep]').onclick = () => { track.useEnhanced = false; d.close(); changed(); };
  start();
}

// ---------------------------------------------------------------- exportar
async function exportSong() {
  await ensureAudio();
  audio.transport.stop();
  const song = S.song;
  const m = modal(`<div class="big-ico">🎧</div><h2 class="center">Preparando tu canción…</h2><div class="meter"><i id="ex-bar" style="width:10%"></i></div>`, { dismissable: false });
  try {
    const buf = await renderSong(song, audio.bank, loadAudio, { onProgress: (p) => { const b = document.getElementById('ex-bar'); if (b) b.style.width = 10 + p * 60 + '%'; } });
    const { wav, peak } = bufferToWav(buf);
    const name = (song.title || 'Mi canción').replace(/[\\/:*?"<>|]+/g, '').trim() + '.wav';
    const blob = new Blob([wav], { type: 'audio/wav' });
    const file = typeof File !== 'undefined' ? new File([blob], name, { type: 'audio/wav' }) : null;
    window.__lastExport = { blob, name, peak, seconds: buf.duration };
    m.close();
    const url = URL.createObjectURL(blob);
    const canShare = file && navigator.canShare && navigator.canShare({ files: [file] });
    const d = modal(`<div class="big-ico">🎉</div><h2 class="center">¡Tu canción está lista!</h2>
      <p class="center sub">Escúchala aquí. Descárgala para tener una copia fuera de la app.</p>
      <audio controls src="${url}" style="width:100%;margin:10px 0"></audio>
      <div class="stack"><a class="btn primary" href="${url}" download="${esc(name)}" data-dl><span class="ico">⬇️</span> Descargar</a>
      ${canShare ? '<button class="btn quiet" data-share><span class="ico">📤</span> Guardar en Archivos o enviar</button>' : ''}
      <button class="btn quiet" data-close>Cerrar</button></div>`, { onClose: () => setTimeout(() => URL.revokeObjectURL(url), 60000) });
    d.el.querySelector('[data-close]').onclick = () => d.close();
    const sh = d.el.querySelector('[data-share]');
    if (sh) sh.onclick = async () => { try { await navigator.share({ files: [file], title: song.title }); } catch { /* cancelado */ } };
  } catch (e) {
    m.close();
    toast('No se ha podido preparar: ' + e.message, 4000);
  }
}

// ---------------------------------------------------------------- acompaña mi melodía
async function accompany() {
  const song = S.song;
  const t = song.tracks.find((x) => (x.kind === 'violin' || x.kind === 'voz') && x.takes.length && !x.muted);
  const k = activeTake(t);
  const a = await db.getAudio(t.useEnhanced && k.enhancedId ? k.enhancedId : k.audioId);
  const m = modal(`<div class="big-ico">🪄</div><h2 class="center">Escuchando tu melodía…</h2>`, { dismissable: false });
  await sleep(50);
  const notes = melodyNotes(a.data, a.sr).map((n) => ({ ...n, t: n.t + k.startSec }));
  m.close();
  if (notes.length < 4) { toast('Necesito una frase un poco más larga, de una nota cada vez.', 3500); return; }
  const h = harmonize(notes, { bpm: song.bpm, meter: song.meter, bars: song.bars });
  if (h.confidence < 0.5) { toast('No he encontrado acordes que encajen bien. Prueba con una frase más clara.', 4000); return; }
  const props = proposals(h, { bpm: song.bpm, meter: song.meter });
  const d = modal(`<div class="big-ico">🪄</div><h2 class="center">Tu melodía está en ${esc(h.keyName)}</h2>
    <p class="center sub">He buscado acordes que encajan: ${h.chords.slice(0, 8).map(chordNameEs).join(' · ')}</p>
    <div class="stack" style="margin-top:12px">${props.map((p, i) => `<button class="btn ${i === 0 ? 'primary' : ''}" data-p="${i}"><span class="ico">${getStyle(p.from).emoji}</span> ${esc(p.name)}</button>`).join('')}
    <button class="btn quiet" data-no>Ahora no</button></div>`);
  d.el.querySelectorAll('[data-p]').forEach((b) => {
    b.onclick = async () => {
      const p = props[Number(b.dataset.p)];
      const style = getStyle(p.from);
      song.custom = { from: p.from, chords: h.chords, bpm: song.bpm, meter: song.meter, name: p.name };
      song.styleId = 'custom:' + p.from;
      song.noBase = false;
      song.arr = { parts: [...style.on].filter((x) => x !== 'guia'), energy: p.energy, rhythm: 0, automation: [], chords: h.chords };
      song.bars = Math.max(song.bars, h.bars);
      d.close();
      changed();
      toast('¡Acompañamiento listo! Dale a ▶');
    };
  });
  d.el.querySelector('[data-no]').onclick = () => d.close();
}

// ============================================================ mis canciones
let songsCache = [];
function canciones() {
  return `${top('📁 Mis canciones')}
  <div id="songlist"><p class="sub center">Cargando…</p></div>
  <p class="sub" style="margin-top:20px;font-size:14px">⚠️ Tus canciones se guardan solo en este móvil. Si alguien borra los datos del navegador o de esta página, se borran también. Para guardar una copia, ábrela y toca «Descargar mi canción».</p>`;
}
after.canciones = async () => {
  songsCache = await db.listSongs();
  const el = document.getElementById('songlist');
  if (!el) return;
  el.innerHTML = songsCache.length ? songsCache.map((s) => {
    const st = songStyle(s);
    return `<div class="card"><div class="track"><div class="em">${s.noBase ? '🎙️' : st?.emoji || '🎵'}</div>
      <div><div class="name">${esc(s.title)}</div><div class="meta">${s.noBase ? 'Sin base' : esc(st?.name || '')} · ${s.tracks.length} pista${s.tracks.length === 1 ? '' : 's'} · ${s.updatedAt ? new Date(s.updatedAt).toLocaleDateString('es-ES') : 'ejemplo'}</div></div>
      <button class="btn small primary" style="width:auto" data-act="open-song" data-id="${s.id}">Abrir</button></div>
      <div class="track-actions"><button class="chip" data-act="dup-song" data-id="${s.id}">📄 Hacer otra versión</button><button class="chip" style="margin-left:auto" data-act="del-song" data-id="${s.id}">🗑️ Borrar</button></div></div>`;
  }).join('') : '<p class="center sub">Todavía no hay canciones. ¡Crea la primera!</p>';
};

async function openSong(id) {
  const s = await db.getSong(id);
  if (!s) return;
  S.song = s;
  S.history = new History(s);
  go('cancion');
}

// ============================================================ para mayores
async function adults() {
  await ensureAudio();
  const perm = await (await import('./audio/recorder.js')).Recorder.permissionState();
  const persisted = navigator.storage?.persisted ? await navigator.storage.persisted() : false;
  const est = await db.usage();
  const rep = audio.recorder?.report;
  const lat = audio.latency;
  const m = modal(`<h2>Para mayores</h2>
    <p><b>Privacidad.</b> No hay cuentas, anuncios ni perfiles. Las grabaciones se procesan y se guardan solo en este móvil.</p>
    <p><b>Guardado.</b> ${persisted ? 'El navegador ha concedido guardado persistente.' : 'El navegador podría borrar los datos si le falta espacio.'} Borrar los datos del sitio elimina las canciones. ${est ? `Ocupado: ${(est.usage / 1e6).toFixed(1)} MB.` : ''}</p>
    <p><b>Micrófono:</b> permiso ${{ granted: 'concedido', denied: 'denegado', prompt: 'sin pedir todavía', unknown: 'no se puede consultar en este navegador' }[perm]}.</p>
    ${rep ? `<div class="tech">Procesado real del micrófono (lo que el navegador ha aplicado):
cancelación de eco: ${fmt(rep.echoCancellation)}   supresión de ruido: ${fmt(rep.noiseSuppression)}   control de ganancia: ${fmt(rep.autoGainControl)}
frecuencia: ${rep.sampleRate || '¿?'} Hz · canales: ${rep.channelCount || '¿?'} · latencia entrada: ${rep.latency !== undefined ? (rep.latency * 1000).toFixed(0) + ' ms' : 'no informada'}
salida: ${((audio.ctx.outputLatency || 0) * 1000).toFixed(0)} ms + base ${((audio.ctx.baseLatency || 0) * 1000).toFixed(0)} ms</div>` : '<p class="sub">El informe del micrófono aparece después de grabar por primera vez.</p>'}
    <p><b>Sincronía:</b> ${lat ? `${(lat.value * 1000).toFixed(0)} ms (${lat.source})` : 'se estimará al grabar'}.</p>
    ${perm === 'denied' ? deniedHelpHtml() : ''}
    <div class="stack" style="margin-top:12px">
      <button class="btn quiet" data-sync>⏱️ Volver a medir la sincronía (sin auriculares)</button>
      <button class="btn quiet" data-mic>🎙️ Repetir la prueba del micro</button>
      <a class="btn quiet" href="creditos.html" target="_blank" rel="noopener">📜 Sonidos, licencias y créditos</a>
      <button class="btn primary" data-close>Cerrar</button>
    </div>`);
  m.el.querySelector('[data-close]').onclick = () => m.close();
  m.el.querySelector('[data-sync]').onclick = async () => { if (!(await ensureMic())) return; const l = await measureSync(); toast(l ? `Sincronía medida: ${(l * 1000).toFixed(0)} ms` : 'No se oyeron los toques (¿auriculares puestos?). Se usa la estimación.', 4000); m.close(); };
  m.el.querySelector('[data-mic]').onclick = async () => { m.close(); if (await ensureMic()) { await micTest({}); S.micChecked = true; } };
}
const fmt = (v) => (v === undefined ? 'no informado' : v ? 'SÍ' : 'no');

// ============================================================ acciones
const A = {
  back: () => history.back(),
  'go-ensayar': () => { S.mode = 'ensayar'; ensureAudio().catch(() => {}); go('instrumento'); },
  'go-crear': () => { S.mode = 'crear'; S.styleId = null; ensureAudio().catch(() => {}); go('bases'); },
  'go-canciones': () => go('canciones'),
  adults,
  'pick-inst': (el) => { S.instrument = el.dataset.id; S.styleId = null; go('bases'); },
  preview: (el) => previewStyle(el.dataset.id),
  'pick-none': () => { audio.transport?.stop(); S.previewId = null; S.styleId = 'none'; render(); },
  'bases-go': async () => {
    audio.transport?.stop();
    if (S.mode === 'ensayar') {
      S.p = { ...S.p, parts: null, take: null, energy: 0, rhythm: 0, part: 0 };
      const st = getStyle(S.styleId);
      // silenciar de entrada el instrumento que ella va a tocar
      const mine = { piano: 'piano', teclado: 'piano' }[S.instrument];
      S.p.parts = st.on.filter((p) => p !== mine);
      go('ensayo');
    } else {
      const song = S.styleId === 'none' ? createSong({ noBase: true, styleId: 'pelicula', bpm: 90 }) : createSong({ styleId: S.styleId });
      if (song.noBase) song.title = 'Mi melodía';
      await db.putSong(song);
      S.song = song; S.history = new History(song);
      go('cancion');
    }
  },
  'p-play': practicePlay,
  'p-rec': practiceRecord,
  'p-listen': practiceListen,
  'p-use': useTake,
  'p-tempo': (el) => { S.p.tempo = el.dataset.id; if (audio.transport.playing) audio.transport.setBpm(practiceBpm()); rerenderPractice(); },
  'p-loop': (el) => { S.p.loopBars = Number(el.dataset.id); restartPractice(); },
  'p-section': (el) => { S.p.part = Number(el.dataset.id); restartPractice(); },
  'p-mode': (el) => { S.p.baseMode = el.dataset.id; liveArr(); rerenderPractice(); },
  'p-part': (el) => { const id = el.dataset.id; const ps = new Set(S.p.parts); if (S.p.baseMode !== 'base') { S.p.baseMode = 'base'; } ps.has(id) ? ps.delete(id) : ps.add(id); S.p.parts = [...ps]; liveArr(); rerenderPractice(); },
  'p-metro': () => { S.p.metronome = !S.p.metronome; audio.transport?.setMetronome(S.p.metronome || S.p.baseMode === 'metro'); rerenderPractice(); },
  'p-energy': () => { S.p.energy = S.p.energy ? 0 : 1; liveArr(); rerenderPractice(); },
  'p-rhythm': () => { S.p.rhythm++; liveArr(); rerenderPractice(); },
  'go-afinador': () => { audio.transport.stop(); go('afinador'); },
  'tune-string': (el) => { tunerString = el.dataset.id; const n = document.getElementById('tn'); if (n) n.textContent = VIOLIN_STRINGS.find((s) => s.id === tunerString).name; document.querySelectorAll('[data-act=tune-string]').forEach((b) => b.classList.toggle('sel', b.dataset.id === tunerString)); },
  'ref-tone': async () => { await ensureAudio(); await audio.bank.load(audio.ctx, ['violin']); const s = VIOLIN_STRINGS.find((x) => x.id === tunerString); audio.bank.play(audio.ctx, audio.liveOut, 'violin', s.midi, audio.ctx.currentTime + 0.02, 1.8, 0.6); },
  'kb-up': () => { S.kbLo = Math.min(72, S.kbLo + 12); remountKb(); },
  'kb-down': () => { S.kbLo = Math.max(48, S.kbLo - 12); remountKb(); },
  'kb-hints': () => { S.hints = !S.hints; const st = S.screen === 'cancion' ? songStyle(S.song) : practiceStyle(); updateHints(st, null, S.song?.arr?.chords); toast(S.hints ? 'Notas que encajan: encendidas 💡' : 'Notas que encajan: apagadas'); },
  'song-play': toggleSongPlay,
  'song-rec': (el) => songRecord(el.dataset.id),
  layer: (el) => toggleLayer(el.dataset.id),
  'song-part': (el) => toggleLayer(el.dataset.id),
  rhythm: () => {
    const song = S.song;
    const playing = audio.transport.playing;
    const bar = playing ? audio.transport.nextBar : null;
    const st = stateAt(song.arr, bar ?? 0);
    if (!st.parts.has('ritmo')) setPart(song, 'ritmo', true, bar);
    else setRhythm(song, (st.rhythm + 1) % (songStyle(song).parts.ritmo.rhythms || 1), bar);
    if (playing) toast(`Nuevo ritmo en el compás ${bar + 1} 🥁`);
    changed({ rerender: !playing });
    if (playing) rerenderKeepPlaying(); else previewBars();
  },
  energy: () => {
    const song = S.song;
    const playing = audio.transport.playing;
    const bar = playing ? audio.transport.nextBar : null;
    const st = stateAt(song.arr, bar ?? 0);
    setEnergy(song, st.energy ? 0 : 1, bar);
    changed({ rerender: !playing });
    if (playing) rerenderKeepPlaying(); else previewBars();
  },
  'song-tempo': (el) => { const st = songStyle(S.song); S.song.bpm = Math.round(st.bpm * TEMPOS[el.dataset.id]); changed(); },
  'change-base': () => changeBase(),
  rename: async () => { const v = await askText({ title: '¿Cómo se llama tu canción?', value: S.song.title }); if (v) { S.song.title = v; changed(); } },
  save: async () => { const v = await askText({ title: '¿Cómo se llama tu canción?', value: S.song.title === 'Mi canción' ? '' : S.song.title, placeholder: 'Mi canción', ok: '💾 Guardar', icon: '💾' }); if (v) { S.song.title = v; changed(); await db.putSong(S.song); toast(`«${v}» guardada en Mis canciones 💾`); } },
  export: exportSong,
  undo: () => { const s = S.history.undo(); if (s) { audio.transport.stop(); S.song = s; db.putSong(s); render(); } },
  redo: () => { const s = S.history.redo(); if (s) { audio.transport.stop(); S.song = s; db.putSong(s); render(); } },
  't-mute': (el) => { const t = trackById(el.dataset.id); t.muted = !t.muted; changed(); },
  't-again': (el) => { const t = trackById(el.dataset.id); songRecord(t.kind, { track: t }); },
  't-version': (el) => { const t = trackById(el.dataset.id); const i = t.takes.findIndex((k) => k.id === t.activeTake); t.activeTake = t.takes[(i + 1) % t.takes.length].id; fitLength(S.song); changed(); toast(`Ahora suena: ${activeTake(t).label}`); },
  't-enhance': (el) => enhanceDialog(trackById(el.dataset.id)),
  't-fix': (el) => { const t = trackById(el.dataset.id); songRecord(t.kind, { track: t, fixBar: Number(el.dataset.bar) }); },
  't-del': async (el) => { const t = trackById(el.dataset.id); if (await confirmBox({ icon: '🗑️', title: `¿Quitar ${t.name}?`, text: 'Puedes recuperarla con Deshacer.', yes: 'Quitar', no: 'No', danger: true })) { S.song.tracks = S.song.tracks.filter((x) => x !== t); changed(); } },
  accompany,
  'open-song': (el) => openSong(el.dataset.id),
  'dup-song': async (el) => { const s = await db.getSong(el.dataset.id); const c = { ...JSON.parse(JSON.stringify(s)), id: db.uid('c'), title: s.title + ' (otra versión)', createdAt: Date.now(), updatedAt: Date.now() }; await db.putSong(c); toast('Copia creada. La original no cambia.'); render(); },
  'del-song': async (el) => { const s = songsCache.find((x) => x.id === el.dataset.id); if (await confirmBox({ icon: '🗑️', title: `¿Borrar «${s.title}»?`, text: 'No se puede deshacer.', yes: 'Borrar', no: 'No', danger: true })) { await db.deleteSong(s.id); render(); } },
};

const trackById = (id) => S.song.tracks.find((t) => t.id === id);

function liveArr() {
  // la base del ensayo cambia en el siguiente compás sin parar la música
  if (audio.transport?.playing && S.p.arr) Object.assign(S.p.arr, practiceArr());
}
function rerenderPractice() {
  const y = window.scrollY;
  kb?.destroy(); kb = null;
  render();
  window.scrollTo(0, y);
}
function restartPractice() {
  const was = audio.transport?.playing;
  audio.transport?.stop();
  rerenderPractice();
  if (was) practicePlay();
}
function remountKb() {
  kb?.destroy(); kb = null;
  const el = document.getElementById('kb');
  if (!el) return;
  el.dataset.lo = S.kbLo;
  const st = S.screen === 'cancion' ? songStyle(S.song) : practiceStyle();
  mountKb(st);
}

async function changeBase() {
  const d = modal(`<h2 class="center">Probar otra base</h2><p class="center sub">Tus grabaciones se quedan; cambia el acompañamiento.</p>
    <div class="choices">${STYLES.filter((s) => s.meter === S.song.meter).map((s) => `<button class="choice base-card" style="--c:${s.color}" data-s="${s.id}"><span class="ico">${s.emoji}</span>${s.name}<small>${s.desc}</small></button>`).join('')}</div>
    <button class="btn quiet" style="margin-top:12px" data-no>Cancelar</button>`);
  d.el.querySelectorAll('[data-s]').forEach((b) => {
    b.onclick = () => {
      const st = getStyle(b.dataset.s);
      const song = S.song;
      if (song.custom) song.custom = { ...song.custom, from: st.id };
      song.styleId = song.custom ? 'custom:' + st.id : st.id;
      song.noBase = false;
      song.arr = { ...song.arr, parts: [...st.on], automation: [] };
      d.close();
      changed();
      previewBars();
    };
  });
  d.el.querySelector('[data-no]').onclick = () => d.close();
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const f = A[el.dataset.act];
  if (f) {
    e.preventDefault();
    Promise.resolve(f(el, e)).catch((err) => {
      if (err.code === 'noaudio') { S.loading = null; modal(`<div class="big-ico">🔇</div><h2 class="center">Aquí no puede sonar</h2><p class="center">${esc(err.message)}</p>`); return; }
      console.error(err); toast('Ups: ' + err.message, 4000);
    });
  }
});
document.addEventListener('input', (e) => {
  const el = e.target.closest('[data-act-input=t-vol]');
  if (!el) return;
  const t = trackById(el.dataset.id);
  t.volume = Number(el.value);
  clearTimeout(volTimer);
  volTimer = setTimeout(() => changed({ rerender: false }), 400);
});
let volTimer = null;

// Una interrupción (llamada, cambio de app) para la grabación y guarda lo que había.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && liveRec) {
    if (S.screen === 'cancion') finishSongRec(); else finishPractice(true);
  }
  if (document.hidden && audio.transport?.playing) audio.transport.stop();
});
window.addEventListener('mpc:output-changed', () => toast('Has cambiado la salida de sonido. La sincronía se volverá a ajustar.', 3500));

// ============================================================ inicio
async function firstRun() {
  db.persist();
  const done = await db.getMeta('exampleCreated');
  if (done) return;
  try {
    const res = await fetch('example/ejemplo.json');
    const ex = await res.json();
    const ar = await fetch('example/' + ex.audio).then((r) => r.arrayBuffer());
    const AC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!AC) return; // navegador sin audio: no hay canción de ejemplo que decodificar
    const tmp = new AC(1, 1, 44100);
    const buf = await new Promise((ok, ko) => { const p = tmp.decodeAudioData(ar, ok, ko); if (p?.then) p.then(ok, ko); });
    let data = new Float32Array(buf.getChannelData(0));
    // alinear sin depender del códec: la primera nota está exactamente en ex.lead
    let pk = 0;
    for (const v of data) pk = Math.max(pk, Math.abs(v));
    let on = 0;
    while (on < data.length && Math.abs(data[on]) < pk * 0.05) on++;
    const shift = Math.round((on / buf.sampleRate - ex.lead) * buf.sampleRate);
    if (shift > 0) data = data.slice(shift);
    const song = createSong({ styleId: ex.styleId, title: ex.title, parts: ex.parts });
    song.bars = ex.bars;
    const t = addTrack(song, 'violin');
    const audioId = db.uid('a');
    await db.putAudio(audioId, buf.sampleRate, data);
    const l = activeLoudness(data, buf.sampleRate);
    addTake(t, { audioId, startSec: ex.startSec, durSec: data.length / buf.sampleRate, sr: buf.sampleRate, matchGain: l ? Math.max(0.3, Math.min(6, TARGET_LOUD / l)) : 1, issues: [] });
    song.updatedAt = 0;
    await db.putSong(song);
    await db.setMeta('exampleCreated', true);
  } catch (e) { console.warn('Sin canción de ejemplo', e); }
}

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
history.replaceState({ screen: 'home' }, '');
render();
firstRun();
// Ganchos para las pruebas automáticas
window.__mpc = { S, audio, db, A, render, go, songRecord, finishSongRec, practiceRecord, openSong };

// Mi Primera Canción · controlador de pantallas.
import { STYLES, getStyle, customStyle, chordOf } from './music/styles.js';
import { PIECES, CATEGORIES, LEVELS, getPiece } from './music/repertoire.js';
import { transcribe, transcribeSong, beatClock, simplifyNotes } from './music/transcribe.js';
import { forSax, transposePiece, keyAfter, ALTO_SAX } from './music/transpose.js';
import { fingeringCard, saxFingering, fingeringSvg } from './app/saxfinger.js';
import { INST, instSpec, forInst, instSample } from './music/instruments.js';
import { recorderFingering, recorderSvg, recorderExtras, recorderCard } from './app/recorderfinger.js';
import { tabPos, posText, noteSvg, chordShape, chordSvg, OPEN, STRING_NAME } from './app/guitar.js';
import { mascot } from './app/art.js';
import { NoteFollower, followTargets, hzToMidi } from './app/follow.js';
import { monoSlice, detectNotes } from './app/transcriber.js';
import { parseShared, findLink, tidyTitle, SERVICE_NAME } from './app/songlink.js';
import { decodePair, srvCall, srvBlob, clipRange, sliceNotes, sungIn, bestWindow } from './app/homeserver.js';
import { searchPieces } from './app/search.js';
import { parseAbc, notesToAbc, keySignature } from './music/abc.js';
import { mountScore, noteColor } from './app/score.js';
import { parseChord, chordNameEs, NOTE_NAMES } from './music/theory.js';
import { MixGraph, TEMPOS, barSeconds, stateAt } from './audio/mix.js';
import { toBuffer, prepareTracks, renderSong, bufferToWav } from './audio/render.js';
import { audio, ensureAudio, loadStyleSounds, latencySec, runEnhance, setSession } from './app/engine.js';
import { ensureMic, micTest, headphonesHint, measureSync, deniedHelpHtml } from './app/micflow.js';
import { keyboardHtml, mountKeyboard } from './app/keyboard.js';
import { esc, toast, clearToast, modal, confirmBox, askText, closeAllModals, sleep, devText, IS_TABLET } from './app/ui.js';
import * as db from './store/db.js';
import { createSong, songStyle, barSec, fitLength, addTrack, addTake, activeTake, setPart, setRhythm, setEnergy, History, KIND } from './song/song.js';
import { activeLoudness, findIssues, melodyNotes, yin, StableTuner } from './dsp/analysis.js';
import { harmonize, proposals } from './music/accompany.js';
import { profe, noteKey, greetingId, feedbackIds } from './app/profe.js';
import { corchi } from './app/corchi.js';

const app = document.getElementById('app');
const S = {
  screen: 'home', mode: 'ensayar', instrument: 'saxo', styleId: null, previewId: null, loading: null,
  p: { tempo: 'normal', loopBars: 4, part: 0, baseMode: 'base', metronome: true, energy: 0, rhythm: 0, parts: null, take: null, listened: false },
  song: null, history: null, kbLo: 60, hints: true, micChecked: false,
  piece: null, pieceParsed: null, pieceOrig: null, pieceShow: null, pieceShowParsed: null, custom: null, repCat: 'todas', myPieces: null, ed: null, tunerFrom: 'ensayo', trSong: null, srv: null, repQ: '', repWeb: null, afterPair: null,
  scoreOpts: { names: true, fingers: true, chords: false, big: true, colors: true },
  kid: { name: '', stars: {} },
};
let pzScore = null; // partitura montada
let kb = null; // teclado montado
let kbNotes = null; // notas en grabación
let liveRec = null; // grabación en curso
const TARGET_LOUD = 0.2; // sonoridad (antes del bus maestro) a la que se igualan las tomas

// ============================================================ navegación
const COUNT_IN = 2; // compases de entrada al pulsar «Empezar» o «Grabarme»: tiempo de coger el instrumento y mirar cómo empieza
function go(screen) {
  corchi.pause(); // suelta el micrófono antes de que la pantalla nueva lo pida
  stopAll();
  clearToast();
  S.screen = screen;
  render();
  enter();
  window.scrollTo(0, 0);
  history.pushState({ screen }, '');
  profeScreen(screen);
  corchi.update();
}
/** Entrada suave de la pantalla nueva (solo opacidad y un poco de desplazamiento). */
function enter(back = false) {
  app.classList.remove('enter', 'enter-back');
  void app.offsetWidth;
  app.classList.add(back ? 'enter-back' : 'enter');
}
app.addEventListener('animationend', (e) => { if (e.target === app) app.classList.remove('enter', 'enter-back'); });
window.addEventListener('popstate', () => { corchi.pause(); stopAll(); closeAllModals(); S.screen = backOf(S.screen); render(); enter(true); corchi.update(); });
const backOf = (s) => ({ instrumento: 'home', bases: S.mode === 'ensayar' ? 'instrumento' : 'home', ensayo: 'bases', cancion: 'home', canciones: 'home', afinador: S.tunerFrom, repertorio: 'home', pieza: 'repertorio', atril: 'pieza', editor: 'repertorio', sacar: 'repertorio' }[s] || 'home');

function stopAll() {
  atrilStop(true);
  audio.transport?.stop();
  if (liveRec) cancelLiveRec();
  S.previewId = null;
  kb?.destroy(); kb = null;
  trStopPreview();
  if (trTimer) { clearInterval(trTimer); trTimer = null; audio.recorder?.stop().catch(() => {}); S.tr = { step: 'pick' }; }
  trJob++;
}

function render() {
  pzScore = null;
  const f = { home, instrumento, bases, ensayo, cancion, canciones, afinador, repertorio, pieza, editor, sacar, atril }[S.screen] || home;
  app.dataset.screen = S.screen in { home: 1, instrumento: 1, bases: 1, canciones: 1, repertorio: 1, pieza: 1, atril: 1 } ? S.screen : 'otra';
  app.innerHTML = devText(f()) + (profe.on && S.screen !== 'atril' && PROFE_GUIA[S.screen] ? `<button class="profe-fab" data-act="profe-help" data-corchi="${corchi.on ? corchi.state : 'off'}" aria-label="La profe te lo explica"><span aria-hidden="true">🗣️</span></button>` : '');
  after[S.screen]?.();
}
const after = {};

// ============================================================ portada
const totalStars = () => Object.values(S.kid.stars || {}).reduce((a, b) => a + b, 0);
function home() {
  const nm = S.kid.name;
  const stars = totalStars();
  return `<div class="home-hero">
    <div class="hero-mascot">${mascot(118, 'hola')}<span class="bubble-say">${nm ? '¡Vamos a tocar! 🎶' : '¡Hola! Soy Corchi'}</span></div>
    <div class="hero-text">${nm ? `<button class="hello-name" data-act="hello-edit"><h1>¡Hola, ${esc(nm)}!</h1></button>` : '<h1>Mi Primera Canción</h1>'}
      <p class="sub">${nm ? '¿Qué tocamos hoy?' : '¿Qué te apetece hoy?'}</p>
      ${stars ? `<button class="star-chip" data-act="go-repertorio">⭐ ${stars} ${stars === 1 ? 'estrella' : 'estrellas'}</button>` : ''}</div></div>
  ${nm ? '' : `<div class="card hello-card"><label for="hello-name"><b>¿Cómo te llamas?</b> <span class="sub">Así te saludo cada vez.</span></label>
    <div class="hello-row"><input id="hello-name" class="textin" maxlength="20" autocomplete="off" enterkeyhint="done" placeholder="Tu nombre"><button class="btn primary" data-act="hello-ok">¡Hola!</button></div></div>`}
  <button class="search search-fake" data-act="go-buscar"><span class="search-ico" aria-hidden="true">🔍</span><span>Busca una canción</span></button>
  <div class="home-big">
    <button class="tile t-play" data-act="go-repertorio"><span class="tile-art">🎼</span><b>Tocar canciones</b><small>La partitura avanza sola</small></button>
    <button class="tile t-rehearse" data-act="go-ensayar"><span class="tile-art">🎷</span><b>Ensayar</b><small>Toca con una base y escúchate</small></button>
    <button class="tile t-create" data-act="go-crear"><span class="tile-art">✨</span><b>Crear una canción</b><small>Graba, añade instrumentos y guárdala</small></button>
  </div>
  <div class="home-links">
    <button class="btn quiet" data-act="go-canciones"><span class="ico">📁</span> Mis canciones</button>
    <button class="btn quiet" data-act="go-afinador"><span class="ico">🎯</span> Afinar ${INST_TXT[tunerInst()].art}</button>
    <button class="btn quiet profe-toggle" data-act="profe-toggle" aria-pressed="${profe.on}"><span class="ico">${profe.on ? '🗣️' : '🔇'}</span> Profe: ${profe.on ? 'sí' : 'no'}</button>
  </div>
  <button class="adult-link" data-act="adults">Para mayores: ajustes y ayuda</button>`;
}

// ============================================================ ensayar: instrumento
const INSTRUMENTS = [
  { id: 'saxo', emoji: '🎷', name: 'Saxofón', sub: 'alto' },
  { id: 'flauta', emoji: '🪈', name: 'Flauta dulce', sub: 'la del cole' },
  { id: 'guitarra', emoji: '🎸', name: 'Guitarra', sub: 'notas y acordes' },
  { id: 'piano', emoji: '🎹', name: 'Piano', sub: 'el de verdad' },
  { id: 'teclado', emoji: '📱', name: 'Piano en el móvil' },
  { id: 'voz', emoji: '🎤', name: 'Voz', sub: 'cantar' },
];
/** Instrumentos que leen en notas escritas (saxo, flauta, guitarra): cómo nombrarlos. */
const INST_TXT = {
  saxo: { art: 'el saxo', tu: 'tu saxo', coge: '¡Coge tu saxo! 🎷', emoji: '🎷', full: 'saxofón alto' },
  flauta: { art: 'la flauta', tu: 'tu flauta', coge: '¡Coge tu flauta! 🪈', emoji: '🪈', full: 'flauta dulce' },
  guitarra: { art: 'la guitarra', tu: 'tu guitarra', coge: '¡Coge tu guitarra! 🎸', emoji: '🎸', full: 'guitarra' },
};
/** El instrumento elegido si lee en notas escritas; null con piano, voz o el piano del móvil. */
const curSpec = () => instSpec(S.instrument);
const curTxt = () => INST_TXT[S.instrument] || null;
/** Semitonos de lo escrito sobre lo que suena en la partitura que se ve. */
const showT = () => (S.pieceShow && curSpec() ? curSpec().T : 0);
/** Flauta dulce: digitación barroca o alemana (se recuerda en este aparato). */
let recSys = (() => { try { return localStorage.getItem('mpc.flauta') === 'alemana' ? 'alemana' : 'barroca'; } catch { return 'barroca'; } })();
/** Qué afinador abrir: el del instrumento elegido, o el del saxo. */
const tunerInst = () => (curSpec() ? S.instrument : 'saxo');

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
function practiceStyle() { return S.piece ? getStyle(S.styleId, S.custom) : getStyle(S.styleId); }
function practiceBpm() { return Math.round(practiceStyle().bpm * TEMPOS[S.p.tempo]); }
function practiceArr() {
  const st = practiceStyle();
  if (!S.p.parts) {
    S.p.parts = [...st.on];
  }
  const parts = S.p.baseMode === 'base' ? [...S.p.parts] : S.p.baseMode === 'ritmo' ? ['ritmo', ...(st.parts.palmas ? ['palmas'] : [])] : [];
  if (S.piece && S.p.guide && !parts.includes('guia')) parts.push('guia');
  return { parts, energy: S.p.energy, rhythm: S.p.rhythm, automation: [] };
}
function loopRange() {
  if (S.piece) {
    const n = S.pieceParsed.bars.length;
    return S.p.sel ? { start: S.p.sel.start, end: Math.min(n, S.p.sel.end) } : { start: 0, end: n };
  }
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
  return `${top(`${inst.emoji} ${st.name}`, curSpec() ? '<button class="iconbtn" data-act="go-afinador">🎯 Afinar</button>' : '')}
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
  if (S.screen === 'pieza') return; // en las piezas se ilumina la nota de la melodía (onPos)
  const sym = chordOf(prog[((bar ?? loopRange().start) % prog.length + prog.length) % prog.length], 0);
  kb.setHints(sym ? new Set(parseChord(sym).pcs) : null);
}

/** Pantalla visual sincronizada con lo que suena. */
let lastBeatKey = '';
function onPos(ev, style, chords) {
  if (ev.type !== 'pos' || ev.waiting) return;
  if (S.screen === 'pieza' && !ev.countIn && !ev.ending) pieceCursor(ev.bar, ev.beat + ev.frac);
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
    // cuenta atrás hasta la primera nota (dos compases: 8, 7… 1), y la primera nota marcada y a la vista
    const m = ev.meter || 4;
    const left = (-ev.bar - 1) * m + (m - ev.beat);
    if (count) count.textContent = String(left);
    if (info) info.textContent = 'Prepárate…';
    const rt = recOverlay?.el.querySelector('#rectitle');
    if (rt && !rt.dataset.live) rt.textContent = `⏳ Empieza en ${left}`;
    const pb = document.getElementById('playbtn');
    if (pb && !liveRec && (S.screen === 'pieza' || S.screen === 'ensayo')) pb.innerHTML = `<span class="ico">■</span> Empieza en ${left}`;
    if (S.screen === 'pieza') {
      pieceCursor(loopRange().start, 0);
      if (ev.beat === 0) document.querySelector('#score .now')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    return;
  }
  { const pb = document.getElementById('playbtn'); if (pb && /Empieza en/.test(pb.textContent)) pb.innerHTML = '<span class="ico">■</span> Parar'; }
  const prog = chords || style.chords;
  const sym = chordOf(prog[ev.bar % prog.length], ev.beat);
  if (count) count.textContent = liveRec ? '🔴' : '🎵';
  const rt = document.getElementById('rectitle');
  if (rt && liveRec && !rt.dataset.live) { rt.dataset.live = '1'; rt.innerHTML = `<span class="recdot"></span> ${esc(recTitle)}`; }
  if (chord && !ev.ending && sym) chord.innerHTML = chordHtml(sym);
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
  t.start({ graph, style, arr: S.p.arr, bpm: practiceBpm(), fromBar: lr.start, loop: lr, countIn: COUNT_IN, metronome: S.p.metronome || S.p.baseMode === 'metro' });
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
      if (btn && (S.screen === 'ensayo' || S.screen === 'pieza')) btn.innerHTML = '<span class="ico">▶</span> Empezar';
      pzScore?.clear();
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
  const firstBar = audio.transport.start({ graph, style, arr, bpm, fromBar: lr.start, endBar: lr.end, ending: false, countIn: COUNT_IN, metronome: metro });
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
  const compact = S.screen === 'pieza' && liveRec?.kind !== 'teclado';
  recOverlay = modal(`<h2 class="center" id="rectitle">⏳ Prepárate…</h2>
    <div class="stage" ${compact ? 'hidden' : ''}><div class="count" id="count">…</div><div class="chord" id="chord"></div><div class="beats" id="beats">${'<span></span>'.repeat(liveRec?.style?.meter || 4)}</div><div class="barinfo" id="barinfo">Prepárate…</div></div>
    <div class="meter"><i id="reclvl"></i></div>
    ${liveRec?.kind === 'teclado' ? keyboardHtml(S.kbLo) : ''}
    <button class="btn rec" data-stop><span class="ico">■</span> Parar</button>`, { dismissable: false });
  recOverlay.el.querySelector('[data-stop]').onclick = onStop;
  if (compact) recOverlay.el.parentElement.classList.add('see-through');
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
  S.p.take = { ...take, kind: rec.kind, styleId: S.styleId, custom: S.piece ? S.custom : null, bpm: practiceBpm(), tempo: S.p.tempo, loop: lr, arr: practiceArr() };
  S.p.listened = false;
  render();
  toast(manual ? 'Grabación guardada. ¡Escúchate!' : '¡Vuelta grabada! Escúchate.');
  profe.say('grabada', { gap: 20000 });
}

async function practiceListen() {
  const t = audio.transport;
  if (t.playing) { t.stop(); return; }
  const tk = S.p.take;
  const style = getStyle(tk.styleId, tk.custom);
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
  const style = getStyle(tk.styleId, tk.custom);
  const parts = (tk.arr.parts.length ? [...tk.arr.parts] : [...style.on]).filter((x) => x !== 'guia');
  const song = createSong({ styleId: tk.styleId, custom: tk.custom || null, bpm: tk.bpm, energy: tk.arr.energy, rhythm: tk.arr.rhythm, parts });
  song.bars = Math.max(tk.custom ? tk.custom.chords.length : 8, tk.loop.end);
  if (tk.custom?.pieceId) song.title = tk.custom.name;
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

// ============================================================ canciones con partitura
const B3 = ['vals', 'tranquilo', 'pelicula'];
const B4 = ['tranquilo', 'pelicula', 'pop', 'acustica', 'latina'];
const findPiece = (id) => getPiece(id) || (S.myPieces || []).find((p) => p.id === id);
const catOf = (p) => CATEGORIES.find((c) => c.id === p.cat) || { emoji: '✏️' };

function repertorio() {
  const cats = [{ id: 'todas', name: 'Todas', emoji: '🎵' }, ...CATEGORIES, { id: 'mias', name: 'Mis melodías', emoji: '✏️' }];
  const q = S.repQ.trim();
  return `${top('🎼 Tocar canciones')}
  <div class="search"><span class="search-ico" aria-hidden="true">🔍</span>
    <input id="rep-q" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="60" placeholder="Busca una canción" aria-label="Busca una canción" value="${esc(S.repQ)}">
    <button class="search-x" data-act="rep-clear" aria-label="Borrar la búsqueda" ${q ? '' : 'hidden'}>✕</button></div>
  <div id="rep-browse" ${q ? 'hidden' : ''}>
  <div class="chips cat-chips">${cats.map((c) => `<button class="chip ${S.repCat === c.id ? 'on' : ''}" data-act="rep-cat" data-id="${c.id}">${c.emoji} ${c.name}</button>`).join('')}</div>
  ${S.repCat === 'mias' ? `<div class="card"><p style="margin:0 0 10px">Sácalas de una canción que te guste o escríbelas nota a nota. Se guardan en este móvil.</p>
    <div class="stack"><button class="btn primary" data-act="go-sacar"><span class="ico">🎧</span> Sacar la partitura de una canción</button>
    <button class="btn" data-act="ed-new"><span class="ico">✏️</span> Escribir una melodía</button></div></div>`
    : `<button class="tr-banner" data-act="go-sacar"><span class="ico">🎧</span><span><b>¿Te gusta una canción que no está?</b><small>Sácale la partitura en un momento.</small></span><span aria-hidden="true">›</span></button>`}
  </div>
  <div id="rep-results">${repListHtml()}</div>`;
}

function pieceCardHtml(p) {
  return `<button class="piece-card" data-act="open-piece" data-id="${esc(p.id)}">
      <span class="pc-emoji">${p.mine ? '✏️' : catOf(p).emoji}</span>
      <span class="pc-main"><b>${esc(p.title)}</b><small>${esc(p.origin || p.from?.song?.artist || 'Mi melodía')}</small></span>
      ${pieceStarsHtml(p)}<span class="pc-level lv${p.level || 1}">${['', 'Fácil', 'Media', 'Reto'][p.level || 1]}</span></button>`;
}

/** Estrellas ganadas en el atril con esa canción (de 0 a 3). */
function pieceStarsHtml(p) {
  const n = S.kid.stars?.[p.id] || 0;
  return n ? `<span class="pc-won" aria-label="${n} de 3 estrellas">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>` : '';
}

/** Lista del repertorio: la categoría elegida o, si hay algo escrito, lo que se encuentra en todas. */
function repListHtml() {
  const q = S.repQ.trim();
  if (!q) {
    const mine = S.repCat === 'mias';
    const list = mine ? (S.myPieces || []) : PIECES.filter((p) => S.repCat === 'todas' || p.cat === S.repCat).sort((a, b) => a.level - b.level);
    return `<div class="piece-list">${list.map(pieceCardHtml).join('') || (mine && S.myPieces ? '<p class="sub center">Todavía no has escrito ninguna.</p>' : '')}</div>`;
  }
  const found = searchPieces([...(S.myPieces || []).map((p) => ({ ...p, mine: true })), ...PIECES], q);
  const w = S.repWeb && S.repWeb.q === q ? S.repWeb : null;
  return `${found.length ? `<div class="piece-list">${found.map(pieceCardHtml).join('')}</div>`
    : `<p class="search-none">No tengo «${esc(q)}» todavía.</p>`}
  <div class="card search-more">
    <p class="search-more-t">${found.length ? '¿Buscas otra? En YouTube Music:' : '🎧 La busco en YouTube Music'}</p>
    ${S.srv ? (w?.state === 'ok' ? webResultsHtml(w)
      : w?.state === 'err' ? `<p class="piece-note" style="margin:0 0 10px">⚠️ ${esc(w.err)}</p><button class="btn" data-act="rep-web"><span class="ico">🔎</span> Volver a buscar</button>`
      : q.length < 3 ? '<p class="sub" style="margin:0">Escribe un poco más del nombre…</p>'
      : `<p class="web-wait"><span class="spinner dark" aria-hidden="true"></span> Buscando «${esc(q.slice(0, 30))}»…</p>`)
    : `<button class="btn ${found.length ? '' : 'primary'}" data-act="rep-web"><span class="ico">🔎</span> Buscar «${esc(q.slice(0, 30))}» en YouTube Music</button>
      <p class="sub" style="margin:8px 0">Hace falta conectar este móvil con el ordenador de casa (solo una vez).</p>
      <button class="btn quiet" data-act="go-sacar"><span class="ico">🎧</span> Otras formas de sacar la partitura</button>`}
  </div>`;
}

/** Portadas solo de los servidores de imágenes de YouTube Music / YouTube. */
const safeCover = (u) => /^https:\/\/(lh3|yt3)\.googleusercontent\.com\/[\w\-/=.]+$|^https:\/\/i\.ytimg\.com\/vi\/[\w-]{11}\/\w+\.jpg$/.test(String(u || ''));
const ytUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
/** La canción que ya sacó de este vídeo (para no repetirla). */
const havePiece = (url) => (S.myPieces || []).find((p) => p.from?.song?.url === url);

function webResultsHtml(w) {
  if (!w.items.length) return '<p class="sub" style="margin:0">No la he encontrado. Prueba con el nombre y el artista, por ejemplo «Soltera Shakira».</p>';
  return `<p class="sub" style="margin:0 0 8px">Toca la tuya y te escribo la partitura ✨</p>
  <div class="piece-list web-list">${w.items.map((r) => `<button class="piece-card" data-act="rep-web-pick" data-id="${esc(r.id)}">
    ${safeCover(r.portada) ? `<img class="pc-cover" src="${esc(r.portada)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.visibility='hidden'">` : '<span class="pc-emoji">🎵</span>'}<span class="pc-main"><b>${esc(r.titulo)}</b><small>${esc(r.artista || r.canal)}${r.segundos ? ` · ${mmss(r.segundos)}` : ''}</small></span>${havePiece(ytUrl(r.id)) ? '<span class="pc-have">✓ Ya la tienes</span>' : '<span class="pc-go" aria-hidden="true">›</span>'}</button>`).join('')}</div>`;
}

function repRefresh() {
  const q = S.repQ.trim();
  const r = document.getElementById('rep-results'); if (r) r.innerHTML = repListHtml();
  const b = document.getElementById('rep-browse'); if (b) b.hidden = !!q;
  const x = document.querySelector('[data-act=rep-clear]'); if (x) x.hidden = !q;
}

async function repWebSearch() {
  const q = S.repQ.trim();
  if (!q || !S.srv) return;
  S.repWeb = { q, state: 'loading' };
  repRefresh();
  try {
    const r = await srvCall(S.srv, '/api/buscar?q=' + encodeURIComponent(q), { timeout: 30000 });
    if (S.repWeb?.q === q) S.repWeb = { q, state: 'ok', items: (r.resultados || []).filter((x) => /^[A-Za-z0-9_-]{11}$/.test(x.id)) };
  } catch (e) {
    if (S.repWeb?.q === q) S.repWeb = { q, state: 'err', err: e.message };
  }
  if (S.screen === 'repertorio') repRefresh();
}

/** Con el ordenador de casa conectado, busca en YouTube Music solo, al dejar de escribir. */
let repWebTimer = 0;
function repWebSoon(now) {
  clearTimeout(repWebTimer);
  const q = S.repQ.trim();
  if (!S.srv || q.length < 3 || (S.repWeb?.q === q && S.repWeb.state !== 'err')) return;
  repWebTimer = setTimeout(() => {
    if (S.screen !== 'repertorio' || S.repQ.trim() !== q || (S.repWeb?.q === q && S.repWeb.state !== 'err')) return; // ya buscada o buscándose
    repWebSearch();
  }, now ? 0 : 900);
}

after.repertorio = async () => {
  const inp = document.getElementById('rep-q');
  inp?.addEventListener('input', () => { S.repQ = inp.value.slice(0, 60); repRefresh(); repWebSoon(); });
  inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); repWebSoon(true); } });
  if (S.repQ.trim()) repWebSoon();
  if (!S.myPieces) { S.myPieces = (await db.getMeta('myPieces')) || []; if (S.screen === 'repertorio' && (S.repCat === 'mias' || S.repQ.trim())) repRefresh(); }
};

function setPieceStyle() {
  const pc = S.piece, r = S.pieceParsed;
  const sp = curSpec();
  const voice = sp && sp.id !== 'saxo' ? { sample: sp.sample, lo: sp.sLo, hi: sp.sHi } : null;
  S.custom = { from: S.p.base, chords: r.chords, bpm: pc.bpm, meter: r.meter, key: { tonic: r.key.tonicPc, minor: r.key.minor }, name: pc.title, melody: r.melody, pieceId: pc.id, bases: pc.bases, voice };
  S.styleId = 'custom:' + S.p.base;
  const st = practiceStyle();
  const mine = { piano: 'piano', teclado: 'piano' }[S.instrument];
  S.p.parts = st.on.filter((x) => x !== mine);
}

/**
 * La versión fácil de una canción sacada: los mismos compases y golpes (sigue a la grabación), sin semicorcheas.
 * null si no se puede o si ya era igual de fácil. counts = [notas de la completa, notas de la fácil].
 */
const EASY = new WeakMap();
function easyOf(pc) {
  if (!pc?.from || !pc.notes?.length) return null;
  if (EASY.has(pc)) return EASY.get(pc);
  let v = null;
  try {
    const notes = simplifyNotes(pc.notes);
    const n0 = pc.notes.filter((n) => n.midi !== null).length, n1 = notes.filter((n) => n.midi !== null).length;
    if (n1 < n0) {
      const meter = Number(String(pc.meter).split('/')[0]) || 4;
      const chords = (parseAbc({ ...pc }).chords || []).map((c) => (Array.isArray(c) ? c[0].c : c));
      v = { ...pc, notes, abc: notesToAbc(notes, { meter, key: pc.key, chords }), easy: true, counts: [n0, n1] };
      parseAbc(v);
    }
  } catch (e) { console.warn('versión fácil:', e.message); v = null; }
  EASY.set(pc, v);
  return v;
}
const pieceVer = () => (S.pieceOrig?.ver === 'facil' && easyOf(S.pieceOrig) ? 'facil' : 'completa');
const VERS = [['completa', '🎼', 'Completa'], ['facil', '🌱', 'Más fácil']];

/** Ella elige la versión y se recuerda con la pieza. */
function setPieceVer(v) {
  const pc = S.pieceOrig;
  if (!pc) return;
  pc.ver = v === 'facil' ? 'facil' : 'completa';
  db.getMeta('myPieces').then((l) => {
    if (!l?.some((x) => x.id === pc.id)) return;
    const list = l.map((x) => (x.id === pc.id ? { ...x, ver: pc.ver } : x));
    S.myPieces = list;
    return db.setMeta('myPieces', list);
  }).catch((e) => console.warn('versión:', e.message));
}

/**
 * La canción para el instrumento elegido. Con el saxo alto suena en un tono cómodo (S.piece) y la
 * partitura se dibuja en notas de saxo alto (S.pieceShow); las melodías escritas para saxo no se mueven.
 */
function applyPieceInstrument() {
  const pc = (pieceVer() === 'facil' && easyOf(S.pieceOrig)) || S.pieceOrig;
  S.piece = pc; S.pieceShow = null; S.pieceShowParsed = null; S.pieceMove = 0;
  const sp = curSpec();
  if (sp) {
    try {
      // con la grabación de la canción debajo, solo tonos que el ordenador de casa puede mover (±4 semitonos en total)
      const f = pc.from;
      const v = forInst(pc, S.instrument, f?.clip && f.beats?.length ? { clip: true, semis: f.semis || 0 } : {});
      S.piece = v.play;
      S.pieceShow = v.show;
      S.pieceShowParsed = parseAbc(v.show);
      S.pieceMove = v.plan?.move || 0;
    } catch (e) { console.warn('Sin versión para ' + sp.name, e); S.piece = pc; S.pieceShow = null; S.pieceShowParsed = null; }
  }
  S.pieceParsed = parseAbc(S.piece);
}

function openPiece(pc) {
  if (!pc) return;
  audio.transport?.stop();
  S.pieceOrig = pc;
  if (!INSTRUMENTS.some((i) => i.id === S.instrument)) S.instrument = 'saxo';
  applyPieceInstrument();
  S.p = { ...S.p, tempo: 'normal', base: pc.bases[0], guide: true, sel: null, take: null, parts: null, energy: 0, rhythm: 0, baseMode: 'base', listened: false, metronome: false };
  setPieceStyle();
  go('pieza');
}

function origLink(pc) {
  const l = pc.from?.song?.url && findLink(pc.from.song.url);
  return l ? `<p class="center orig-link"><a class="chip" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">🎧 Escuchar la original en ${SERVICE_NAME[l.service]}</a></p>` : '';
}
function pieza() {
  const pc = S.piece;
  const st = practiceStyle();
  const p = S.p;
  const o = S.scoreOpts;
  const playing = audio.transport?.playing && !liveRec;
  const lr = loopRange();
  const tempoBtns = [['lento', '🐢', 'Más lento'], ['normal', '🙂', 'Normal'], ['rapido', '🐇', 'Más rápido']];
  const partsChips = Object.entries(st.parts).filter(([id]) => id !== 'guia' && (p.baseMode === 'base' || id === 'ritmo')).map(([id, pt]) => {
    const on = practiceArr().parts.includes(id);
    return `<button class="chip ${on ? 'on' : 'off'}" data-act="p-part" data-id="${id}" aria-pressed="${on}">${pt.emoji} ${pt.label}</button>`;
  }).join('');
  return `${top(pc.title, curSpec() ? '<button class="iconbtn" data-act="go-afinador">🎯 Afinar</button>' : '')}
  <p class="sub piece-sub">${esc(pc.origin)} · ${LEVELS[pc.level]}${pc.mine ? ' · <button class="linkbtn" data-act="pz-edit">✏️ Editar</button>' : ''}${pc.from?.kind === 'servidor' && pc.from.song?.url && S.srv ? ' · <button class="linkbtn" data-act="pz-retrim">✂️ Otro trozo</button>' : ''}${pc.from?.kind === 'servidor' && pc.from.song?.url && S.srv && !pc.from.clip ? ' · <button class="linkbtn" data-act="pz-upgrade">🎤 Con la canción de verdad</button>' : ''}</p>
  ${origLink(pc)}
  ${pc.note ? `<p class="piece-note">💡 ${esc(pc.note)}</p>` : ''}
  <button class="atril-btn" data-act="atril"><span class="ico">🎼</span><span><b>Modo atril</b><small>${pc.from?.clip ? `Toca encima de la canción de verdad, ${curTxt() ? 'sin soltar ' + curTxt().art : 'sin usar las manos'} 🎤` : `Partitura grande que avanza sola: toca ${curTxt() ? 'sin soltar ' + curTxt().art : 'sin usar las manos'}`}</small></span><span class="go" aria-hidden="true">›</span></button>
  ${easyOf(S.pieceOrig) ? `<div class="label">Partitura</div><div class="seg ver-seg">${VERS.map(([k, e, l], i) => `<button class="${pieceVer() === k ? 'sel' : ''}" data-act="pz-ver" data-id="${k}" aria-pressed="${pieceVer() === k}"><span class="ico">${e}</span>${l}<small>${easyOf(S.pieceOrig).counts[i]} notas</small></button>`).join('')}</div>` : ''}
  <div class="seg inst-seg">${INSTRUMENTS.map((i) => `<button class="${S.instrument === i.id ? 'sel' : ''}" data-act="pz-inst" data-id="${i.id}"><span class="ico">${i.emoji}</span>${i.id === 'teclado' ? 'En el móvil' : i.name}</button>`).join('')}</div>
  <div class="chips score-tools">
    <button class="chip ${o.names ? 'on' : 'off'}" data-act="sc-opt" data-id="names">🔤 Nombres</button>
    ${curSpec() ? `<button class="chip ${o.fingers ? 'on' : 'off'}" data-act="sc-opt" data-id="fingers">${S.instrument === 'guitarra' ? '🎸 Tablatura y acordes' : curTxt().emoji + ' Digitaciones'}</button>` : ''}
    <button class="chip ${o.colors ? 'on' : 'off'}" data-act="sc-opt" data-id="colors">🌈 Colores</button>
    ${S.instrument === 'guitarra' ? '' : `<button class="chip ${o.chords ? 'on' : 'off'}" data-act="sc-opt" data-id="chords">🎸 Acordes</button>`}
    <button class="chip ${o.big ? 'on' : 'off'}" data-act="sc-opt" data-id="big">🔍 Grande</button>
  </div>
  <div class="card score-card"><div class="score" id="score"><p class="sub center">Cargando la partitura…</p></div>
    <p class="sub center score-hint">${p.sel ? `Repitiendo los compases ${lr.start + 1}–${lr.end}. <button class="linkbtn" data-act="pz-all">Tocar toda la canción</button>` : 'Toca una línea de la partitura para repetir solo ese trozo.'}</p>
    ${S.pieceShow ? `<p class="sub center sax-key">${S.instrument === 'saxo' ? `🎷 Escrita para saxofón alto${S.pieceShow.key !== S.piece.key ? ` · en tu saxo, ${esc(keyNameEs(S.pieceShow.key))}` : ''}` : `${curTxt().emoji} Escrita para ${curTxt().full} · en ${esc(keyNameEs(S.pieceShow.key))}`}${S.pieceMove ? ` · la canción suena ${Math.abs(S.pieceMove) === 1 ? 'un semitono' : Math.abs(S.pieceMove) + ' semitonos'} más ${S.pieceMove > 0 ? 'aguda' : 'grave'} para que sea fácil` : ''}</p>` : ''}</div>
  ${S.pieceShow && o.fingers ? fingeringStripHtml() : ''}
  ${p.take ? takeCardHtml() : ''}
  ${S.instrument === 'teclado' ? keyboardHtml(S.kbLo) : ''}
  <div class="label">Velocidad</div>
  <div class="seg">${tempoBtns.map(([k, e, l]) => `<button class="${p.tempo === k ? 'sel' : ''}" data-act="p-tempo" data-id="${k}"><span class="ico">${e}</span>${l}</button>`).join('')}</div>
  <div class="chips" style="margin-top:12px"><button class="chip ${p.guide ? 'on' : 'off'}" data-act="pz-guide" aria-pressed="${p.guide}">🎼 Oír la melodía</button>
    <button class="chip ${p.metronome ? 'on' : 'off'}" data-act="p-metro">⏱️ Metrónomo</button></div>
  <details class="more" id="p-more" ${p.moreOpen ? 'open' : ''}><summary>⚙️ Más opciones</summary>
    <div class="label">Acompañamiento</div>
    <div class="chips">${pc.bases.map((b) => { const s = STYLES.find((x) => x.id === b); return `<button class="chip ${p.base === b ? 'on' : ''}" data-act="pz-base" data-id="${b}">${s.emoji} ${s.name}</button>`; }).join('')}</div>
    <div class="label">¿Qué suena contigo?</div>
    <div class="seg">${[['base', '🎶', 'Base'], ['ritmo', '🥁', 'Solo ritmo'], ['metro', '⏱️', 'Nada']].map(([k, e, l]) => `<button class="${p.baseMode === k ? 'sel' : ''}" data-act="p-mode" data-id="${k}"><span class="ico">${e}</span>${l}</button>`).join('')}</div>
    ${p.baseMode !== 'metro' ? `<div class="label">Instrumentos de la base</div><div class="chips">${partsChips}</div>` : ''}
    ${p.baseMode === 'base' ? `<div class="chips" style="margin-top:8px"><button class="chip ${p.energy ? 'on' : ''}" data-act="p-energy">${p.energy ? '⚡ Con más energía' : '🌙 Suave'}</button>${st.parts.ritmo ? '<button class="chip" data-act="p-rhythm">🥁 Otro ritmo</button>' : ''}</div>` : ''}
  </details>
  <div class="sticky-actions">
    <button class="btn primary" data-act="p-play" id="playbtn">${playing ? '<span class="ico">■</span> Parar' : '<span class="ico">▶</span> Empezar'}</button>
    ${p.take ? '' : '<button class="btn rec" data-act="p-rec"><span class="ico">🔴</span> Grabarme</button>'}
  </div>`;
}

after.pieza = async () => {
  document.getElementById('p-more')?.addEventListener('toggle', (e) => { S.p.moreOpen = e.target.open; });
  if (S.instrument === 'teclado') mountKb(practiceStyle());
  const el = document.getElementById('score');
  if (!el) return;
  const pc = S.piece;
  el.innerHTML = '';
  try {
    const gtr = S.instrument === 'guitarra' && !!S.pieceShow;
    const handle = await mountScore(el, S.pieceShow || pc, S.pieceShowParsed || S.pieceParsed, {
      ...S.scoreOpts,
      fingers: false,
      chords: gtr || S.scoreOpts.chords,
      tab: gtr && S.scoreOpts.fingers,
      bubble: true,
      selected: S.p.sel,
      onLine: (k, bpl) => {
        if (liveRec) return;
        const start = k * bpl;
        S.p.sel = S.p.sel && S.p.sel.start === start ? null : { start, end: start + bpl };
        restartPractice();
      },
    });
    if (S.screen === 'pieza' && S.piece === pc) pzScore = handle;
  } catch (e) { el.innerHTML = `<p class="sub center">${esc(e.message)}</p>`; }
  // la grabación en el tono de este instrumento: se prepara ya, para tenerla también sin internet
  if (S.pieceMove && pc.from?.clip) songAudioFor(pc).catch(() => {});
};

/** Nombre en español de una tonalidad ABC: 'C' → 'Do mayor', 'F#m' → 'Fa♯ menor'. */
function keyNameEs(k) {
  const ks = keySignature(k);
  return `${NOTE_NAMES[ks.tonicPc]} ${ks.minor ? 'menor' : 'mayor'}`;
}

/** El acorde que suena en la nota n de la partitura (o null). */
function chordAt(parsed, n) {
  const c = parsed?.chords?.[n.bar];
  if (!c) return null;
  if (!Array.isArray(c)) return c;
  let cur = null;
  for (const seg of c) if (seg.at <= n.t + 1e-6) cur = seg.c;
  return cur || c[0].c;
}

/** Guitarra: los acordes de la canción, en el orden en que salen, con su dibujo. */
function guitarStripHtml() {
  const seen = [];
  for (const c of S.pieceShowParsed.chords || []) for (const x of Array.isArray(c) ? c.map((y) => y.c) : [c]) if (x && !seen.includes(x)) seen.push(x);
  return `<div class="card fing-wrap"><p class="fing-title"><b>🎸 Los acordes de esta canción</b><small>● dedo · ○ cuerda al aire · × no se toca · debajo de la partitura, la tablatura: en qué cuerda y traste va cada nota</small></p>
    <div class="fing-strip">${seen.map((c) => { const sh = chordShape(c); return sh ? `<div class="fing-card chord-card"><b>${esc(chordNameEs(c))}</b>${chordSvg(sh)}${sh.level === 2 ? '<small>con cejilla</small>' : sh.level === 1 ? '<small>versión fácil</small>' : ''}</div>` : ''; }).join('')}</div></div>`;
}

/** Digitaciones de las notas de la canción (escritas para el instrumento), de la más grave a la más aguda. */
function fingeringStripHtml() {
  const ms = [...new Set(S.pieceShowParsed.order.filter((n) => !n.rest).map((n) => n.midi))].sort((a, b) => a - b);
  if (S.instrument === 'guitarra') return guitarStripHtml();
  if (S.instrument === 'flauta') {
    return `<div class="card fing-wrap"><p class="fing-title"><b>🪈 Las notas de esta canción</b><small>● tapado · ○ destapado · ◐ a medias · el agujero de la izquierda es el del pulgar, por detrás</small></p>
    <div class="chips rec-sys"><span class="sub">Mi flauta es:</span>${[['barroca', 'Barroca (B)'], ['alemana', 'Alemana (G)']].map(([k, l]) => `<button class="chip ${recSys === k ? 'on' : ''}" data-act="rec-sys" data-id="${k}">${l}</button>`).join('')}</div>
    <div class="fing-strip">${ms.map((m) => recorderCard(m, recSys)).join('')}</div>
    <p class="sub" style="margin:6px 4px 0">¿Cuál es la tuya? Mira detrás, junto al agujero del pulgar: una <b>B</b> es barroca y una <b>G</b>, alemana. Solo cambian Fa y Fa♯.</p></div>`;
  }
  return `<div class="card fing-wrap"><p class="fing-title"><b>🎷 Las notas de esta canción</b><small>● tapado · ○ destapado · arriba la mano izquierda, abajo la derecha</small></p>
    <div class="fing-strip">${ms.map(fingeringCard).join('')}</div></div>`;
}

/** Marca la nota que suena y, en el piano del móvil, ilumina la tecla que toca. */
function pieceCursor(bar, beat) {
  const n = S.pieceParsed?.bars.length || 1;
  const b = ((bar % n) + n) % n;
  pzScore?.setPos(b, beat);
  if (kb && S.hints) {
    const ev = (S.pieceParsed.melody[b] || []).filter((e) => e[0] <= beat + 0.05 && beat < e[0] + e[1]).pop();
    kb.setHints(ev ? new Set([ev[2] % 12]) : null);
  }
}


// ============================================================ atril: tocar sin soltar el instrumento
// La tablet en el atril: partitura grande con dos líneas a la vista, la nota que toca resaltada,
// su digitación al lado y la línea siguiente siempre debajo (no hay que pasar página ni tocar la pantalla).
// «Te espero»: escucha por el micrófono y avanza cuando suena la nota buena (a su ritmo).
// «Con música»: suena la canción con la melodía guía y las notas avanzan solas.
const AT = { sim: false, mode: null, state: 'ready', f: null, raf: 0, an: null, wake: null, unbind: null, prepTimer: 0, size: 0, hintAt: 0, hinted: -1, muteUntil: 0, msgUntil: 0, stars: 0, again: null, idx: -1, song: null, el: null, url: '' };
// Qué suena en «Con música» si la pieza tiene su grabación guardada: la canción, sin voz o la base de la app
const AT_SRC = [['mix', '🎤', 'La canción'], ['inst', '🎷', 'Sin voz: tú cantas'], ['base', '🥁', 'Base de la app']];

function kidSave(patch) {
  S.kid = { ...S.kid, ...patch };
  if ('name' in patch) profe.setKid(S.kid.name); // las frases con su nombre valen en cuanto lo escribe
  db.setMeta('kid', S.kid).catch(() => {});
}

/** Compases por línea en el atril: pocos y grandes (se lee desde el atril, a un metro). */
function atrilBpl() {
  const w = document.getElementById('atril-scroll')?.clientWidth || innerWidth;
  const base = w < 1150 ? 2 : 3;
  return base + AT.size;
}

function atril() {
  const pc = S.piece;
  const o = S.scoreOpts;
  const sizeName = ['Gigante', 'Grande', 'Mediana'][AT.size];
  return `<div class="atril" id="atril">
  <div class="at-top">
    <button class="back" data-act="atril-exit" aria-label="Salir del atril">✕</button>
    <h1>${esc(pc.title)}</h1>
    <div class="at-tools">
      <button class="chip ${o.names ? 'on' : 'off'}" data-act="atril-opt" data-id="names">🔤 Nombres</button>
      <button class="chip ${o.colors ? 'on' : 'off'}" data-act="atril-opt" data-id="colors">🌈 Colores</button>
      <button class="chip on" data-act="atril-size">🔍 ${sizeName}</button>
    </div>
  </div>
  <div class="at-main">
    <div class="at-scroll" id="atril-scroll"><div class="score at-score" id="atril-score"></div></div>
    <aside class="at-side" id="at-side"></aside>
  </div>
  <div class="at-bottom">
    <div class="at-progress"><i id="at-prog"></i></div>
    <span class="at-status" id="at-status"></span>
    <button class="btn at-stop" data-act="atril-stop" id="at-stop" hidden><span class="ico">■</span> Parar</button>
  </div>
  <div class="at-ov" id="at-ov"></div>
  </div>`;
}

after.atril = async () => {
  AT.song = null; // la grabación del atril anterior podía estar en otro tono (otro instrumento u otra canción)
  const tok = (AT.songTok = {});
  const el = document.getElementById('atril-score');
  const sc = document.getElementById('atril-scroll');
  if (!el) return;
  try {
    const handle = await mountScore(el, S.pieceShow || S.piece, S.pieceShowParsed || S.pieceParsed, {
      // con la guitarra, los acordes encima (se rasguean mientras se lee); sin tablatura: el panel de al lado ya dice cuerda y traste
      names: S.scoreOpts.names, colors: S.scoreOpts.colors, chords: S.instrument === 'guitarra' && !!S.pieceShow, fingers: false, bpl: atrilBpl(), scrollEl: sc, bubble: true,
    });
    if (S.screen !== 'atril') return;
    pzScore = handle;
  } catch (e) { el.innerHTML = `<p class="sub center">${esc(e.message)}</p>`; }
  // la grabación de la canción, si se guardó al sacarla (para tocar encima)
  const pc = S.piece;
  const song = pc?.from?.clip && pc.from.beats?.length ? await songAudioFor(pc).catch(() => null) : null;
  if (S.screen !== 'atril' || AT.songTok !== tok) return;
  AT.song = song;
  if (AT.song && !S.p.src) S.p.src = 'mix';
  AT.idx = -1;
  atrilSide(-1);
  atrilUi();
};

/**
 * La grabación (la original y sin voz) en el tono en que se toca con el instrumento elegido. La que se guardó
 * al sacarla va en el tono de la partitura; si para la flauta o la guitarra la pieza se mueve, el ordenador de
 * casa da la grabación movida esos semitonos y se guarda aparte. Sin ordenador ni copia guardada: null (suena la base).
 */
async function songAudioFor(pc) {
  const f = pc.from, move = S.pieceMove || 0;
  if (!move) return db.getMeta('pzAudio:' + pc.id);
  const semis = (f.semis || 0) + move;
  const key = `pzAudio:${pc.id}:${semis}`;
  const have = await db.getMeta(key).catch(() => null);
  if (have?.mix || !S.srv || !f.audio) return have || null;
  const { start, dur } = f.clip;
  const q = (tipo) => `/api/audio/${encodeURIComponent(f.audio)}?tipo=${tipo}&inicio=${start}&dur=${dur}&semitonos=${semis}`;
  const [mix, inst] = await Promise.all([srvBlob(S.srv, q('mix')), srvBlob(S.srv, q('inst'))]);
  const rec = { mix: mix.data, inst: inst.data, type: mix.type, start, dur, semis };
  await db.setMeta(key, rec);
  return rec;
}

/** Panel de al lado: la nota que toca, en grande, con su color y su digitación; y la siguiente. */
function atrilSide(i) {
  const side = document.getElementById('at-side');
  if (!side) return;
  const show = (S.pieceShowParsed || S.pieceParsed).order;
  const first = show.findIndex((n) => !n.rest);
  const k = i < 0 ? first : i;
  const n = show[k];
  if (!n || n.rest) return;
  const nextK = show.findIndex((x, j) => j > k && !x.rest && !x.tiedFrom);
  const nx = nextK >= 0 ? show[nextK] : null;
  const id = S.pieceShow ? S.instrument : null;
  let oct = '', how = '';
  if (id === 'saxo') {
    const fg = saxFingering(n.midi);
    oct = n.midi >= 74 ? ' agudo' : n.midi < 62 ? ' grave' : '';
    if (fg) how = `<div class="at-fing">${fingeringSvg(fg, { size: 1.5 })}</div>${fg.octava ? '<small class="at-extra">+ llave de octava</small>' : ''}${fg.extra.map((e) => `<small class="at-extra">+ ${esc(e)}</small>`).join('')}`;
  } else if (id === 'flauta') {
    const fg = recorderFingering(n.midi, recSys);
    oct = n.midi >= 74 ? ' agudo' : '';
    if (fg) how = `<div class="at-fing">${recorderSvg(fg, { size: 1.25 })}</div>${recorderExtras(fg).map((e) => `<small class="at-extra">+ ${esc(e)}</small>`).join('')}`;
  } else if (id === 'guitarra') {
    const pos = tabPos(n.midi);
    if (pos) how = `<div class="at-fing">${noteSvg(pos, { size: 1.35 })}</div><small class="at-extra">${esc(posText(pos))}</small>`;
    const ch = chordAt(S.pieceShowParsed, n);
    const sh = ch && chordShape(ch);
    if (sh) how += `<div class="at-chord"><small>Acorde</small><b>${esc(chordNameEs(ch))}</b>${chordSvg(sh, { size: 0.95 })}</div>`;
  }
  side.innerHTML = `<div class="at-now-label">${i < 0 ? 'Primera nota' : 'Ahora'}</div>
    <div class="at-note" style="color:${noteColor(n)}">${esc(n.name)}<small>${oct}</small></div>
    ${how}
    ${nx ? `<div class="at-next">Después: <b style="color:${noteColor(nx)}">${esc(nx.name)}</b></div>` : '<div class="at-next">¡Es la última!</div>'}`;
}

function atrilStatus(text, cls = '') {
  const st = document.getElementById('at-status');
  if (st) { st.textContent = text; st.className = 'at-status ' + cls; }
}
function atrilProgress(x) {
  const p = document.getElementById('at-prog');
  if (p) p.style.width = Math.round(Math.max(0, Math.min(1, x)) * 100) + '%';
}

/** La capa de encima según el momento: elegir cómo, prepararse, o la fiesta del final. */
function atrilUi() {
  const ov = document.getElementById('at-ov');
  if (!ov) return;
  const stop = document.getElementById('at-stop');
  if (stop) stop.hidden = !(AT.state === 'play' || AT.state === 'prep');
  const name = S.kid.name;
  const sax = S.instrument === 'saxo';
  const txt = curTxt();
  ov.classList.toggle('prep', AT.state === 'prep');
  if (AT.state !== 'prep') ov.style.height = '';
  if (AT.state === 'play') { ov.hidden = true; ov.innerHTML = ''; return; }
  ov.hidden = false;
  if (AT.state === 'ready') {
    atrilStatus(sax ? 'Pon la tablet en el atril, a la altura de los ojos 👀' : 'Pon la tablet donde la veas bien 👀');
    atrilProgress(0);
    const tempoBtns = [['lento', '🐢', 'Lento'], ['normal', '🙂', 'Normal']];
    ov.innerHTML = `<div class="at-panel">
      <div class="at-panel-head">${mascot(92, 'hola')}<div><h2>¿Cómo quieres tocar${name ? ', ' + esc(name) : ''}?</h2>
      <p class="sub">Elige y tendrás tiempo de coger ${txt ? txt.art : 'el instrumento'}. Luego no hace falta tocar la pantalla.</p></div></div>
      <div class="at-modes">
        <button class="at-mode m-wait" data-act="atril-go" data-id="espera"><span class="tile-art">👂</span><b>Te espero</b><small>Escucho cada nota y avanzo cuando la toques bien. Sin prisa.</small></button>
        <button class="at-mode m-tempo" data-act="atril-go" data-id="tempo"><span class="tile-art">🎶</span><b>Con música</b><small>${AT.song && S.p.src !== 'base' ? (S.p.src === 'inst' ? 'Suena la canción de verdad sin la voz: ¡la voz eres tú!' : 'Suena la canción de verdad y las notas van con ella.') : 'Suena la canción y las notas avanzan solas.'}</small></button>
      </div>
      ${easyOf(S.pieceOrig) ? `<div class="at-tempo at-ver"><span class="sub">Partitura:</span>${VERS.map(([k, e, l]) => `<button class="chip ${pieceVer() === k ? 'on' : ''}" data-act="atril-ver" data-id="${k}">${e} ${l}</button>`).join('')}</div>` : ''}
      ${AT.song ? `<div class="at-tempo at-src"><span class="sub">Con música suena:</span>${AT_SRC.map(([k, e, l]) => `<button class="chip ${S.p.src === k ? 'on' : ''}" data-act="atril-src" data-id="${k}">${e} ${l}</button>`).join('')}</div>` : ''}
      <div class="at-tempo"><span class="sub">Velocidad con música:</span>${tempoBtns.map(([k, e, l]) => `<button class="chip ${S.p.tempo === k ? 'on' : ''}" data-act="atril-tempo" data-id="${k}">${e} ${l}</button>`).join('')}</div>
    </div>`;
    return;
  }
  if (AT.state === 'prep') {
    atrilStatus(AT.mode === 'espera' ? '👂 Preparada…' : '🎶 Preparada…');
    // una franja arriba (encima del título): la partitura y la primera nota se ven enteras mientras se prepara
    ov.style.height = (document.querySelector('.at-top')?.offsetHeight || 72) + 'px';
    ov.innerHTML = `<div class="at-prepbar">${mascot(54, 'escucha')}<div class="at-prep-txt"><b>${txt ? txt.coge : '¡Prepárate! 🎵'}</b>
      <span id="at-prep-t">${AT.mode === 'espera' ? 'Mira la primera nota: cuando acabe la cuenta, tócala.' : atrilSongOn() ? 'Mira cómo empieza. Luego suena la canción: cuenta los cuatro golpes y entra tú.' : 'Mira cómo empieza. Luego oirás cuatro golpes y empieza la canción.'}</span></div>
      <div class="at-count" id="at-count">${AT.prepN || 3}</div></div>`;
    return;
  }
  if (AT.state === 'done') {
    const n = AT.stars;
    atrilStatus('¡Canción terminada! 🎉', 'ok');
    atrilProgress(1);
    const conf = Array.from({ length: 36 }, (_, k) => `<i style="left:${(k * 37) % 100}%;background:${['#ff7aa2', '#ffc83d', '#5ad1b4', '#8b6bff', '#4fc3f7'][k % 5]};animation-delay:${(k % 9) * 0.12}s;animation-duration:${2.2 + (k % 5) * 0.35}s"></i>`).join('');
    ov.innerHTML = `<div class="confetti" aria-hidden="true">${conf}</div><div class="at-panel at-done">${mascot(120, 'fiesta')}
      <h2>${n >= 3 ? '¡Perfecta' : n === 2 ? '¡Muy bien' : '¡Lo has conseguido'}${name ? ', ' + esc(name) : ''}!</h2>
      <div class="stars-won">${[1, 2, 3].map((k) => `<span class="${k <= n ? 'on' : ''}" style="animation-delay:${0.2 + k * 0.25}s">★</span>`).join('')}</div>
      <p class="sub">${AT.mode === 'espera' ? (n >= 3 ? 'Casi sin fallos. ¡Eres una crack!' : n === 2 ? 'Unos pocos fallos. La próxima, tres estrellas.' : 'La has tocado entera. Cada vez saldrá mejor.') : 'Has tocado la canción entera con la música. Prueba «Te espero» para ganar más estrellas.'}</p>
      <div class="at-modes"><button class="btn primary" data-act="atril-again"><span class="ico">🔁</span> Otra vez</button><button class="btn" data-act="atril-exit"><span class="ico">🎼</span> Elegir otra</button></div>
      ${AT.mode === 'espera' ? '<p class="sub at-hint">…o toca una nota larga y empezamos otra vez 🎷</p>' : ''}</div>`;
  }
}

/** Que la pantalla no se apague mientras toca. */
async function atrilWake() {
  try { if (!AT.wake && navigator.wakeLock) { AT.wake = await navigator.wakeLock.request('screen'); AT.wake.addEventListener?.('release', () => { AT.wake = null; }); } } catch { AT.wake = null; }
}

async function atrilStart(mode) {
  atrilStop();
  AT.mode = mode;
  if (mode === 'espera' && !(await ensureMic())) { AT.state = 'ready'; atrilUi(); return; }
  await ensureAudio();
  atrilWake();
  pzScore?.clear(); pzScore?.clearMarks();
  AT.idx = -1; atrilSide(-1);
  // la primera nota ya marcada en la partitura (y a la vista) mientras se prepara
  const first = (S.pieceShowParsed || S.pieceParsed).order.findIndex((x) => !x.rest);
  if (first >= 0) pzScore?.setIndex(first);
  // con música hay que coger el instrumento y mirar cómo empieza: 5 s; «Te espero» espera a la primera nota: 3 s
  AT.prepN = mode === 'tempo' ? 5 : 3;
  AT.state = 'prep'; atrilUi();
  const run = (AT.run = (AT.run || 0) + 1);
  const said = `${S.pieceOrig?.id || S.piece?.id}:${mode}`;
  if (AT.prepSaid !== said) {
    AT.prepSaid = said;
    const id = mode === 'espera' ? (['saxo', 'flauta', 'guitarra'].includes(S.instrument) ? 'prep_' + S.instrument : 'prep_otro') : atrilSongOn() ? 'musica_empieza' : 'musica_base';
    profe.next = null; // lo que quedaba por explicar ya no toca: empieza a tocar
    for (let t0 = performance.now(); profe.speaking() && (profe.cur?.prio || 0) >= 2 && performance.now() - t0 < 8000;) await sleep(150);
    if (AT.run !== run || AT.state !== 'prep' || S.screen !== 'atril') return;
    await Promise.race([profe.say(id, { prio: 2 }), sleep(9000)]);
    if (AT.run !== run || AT.state !== 'prep' || S.screen !== 'atril') return;
  }
  let n = AT.prepN;
  AT.prepTimer = setInterval(() => {
    n--;
    const c = document.getElementById('at-count');
    if (n > 0) { if (c) { c.textContent = String(n); c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; } return; }
    clearInterval(AT.prepTimer); AT.prepTimer = 0;
    if (S.screen !== 'atril') return;
    if (mode === 'tempo') atrilTempoGo(); else atrilListenGo();
  }, 1000);
}

/** ¿«Con música» con la grabación de verdad? */
const atrilSongOn = () => !!(AT.song && S.p.src !== 'base' && S.piece?.from?.beats?.length);

/**
 * «Con música» con la grabación: suena el trozo de la canción (original o sin voz) y la partitura va con ella.
 * La burbuja se mueve con el segundo en que va la canción y sus golpes reales: lleva exactamente su ritmo.
 * «Lento» frena la grabación sin cambiarle el tono.
 */
async function atrilSongGo() {
  const f = S.piece.from, rec = AT.song;
  const clock = beatClock(f.beats);
  const meter = parseInt(S.piece.meter, 10) || 4;
  const total = f.beats.length - 1;
  const nb = S.pieceParsed.bars.length;
  const el = new Audio();
  AT.url = URL.createObjectURL(new Blob([S.p.src === 'inst' ? rec.inst : rec.mix], { type: rec.type || 'audio/mp4' }));
  el.src = AT.url;
  el.preservesPitch = true;
  el.playbackRate = S.p.tempo === 'lento' ? TEMPOS.lento : 1;
  AT.el = el;
  const pt = document.getElementById('at-prep-t');
  if (pt) pt.textContent = 'Escucha la canción… ¡y entra en el golpe 4!';
  try { await el.play(); } catch {
    if (AT.el !== el) return;
    atrilStop(); AT.state = 'ready'; atrilUi(); toast('No he podido poner la canción. Prueba con la base de la app.');
    return;
  }
  if (AT.el !== el) return;
  el.playbackRate = S.p.tempo === 'lento' ? TEMPOS.lento : 1; // algunos navegadores lo olvidan al empezar
  const finish = () => { if (AT.el === el && S.screen === 'atril') { atrilStop(); atrilDone(1); } };
  el.onended = finish;
  const tick = () => {
    if (AT.el !== el || S.screen !== 'atril') return;
    const b = clock.toBeat(rec.start + el.currentTime); // pulso de la partitura (0 = primera nota del primer compás)
    if (b < 0) {
      const c = document.getElementById('at-count');
      const k = String(Math.max(1, Math.min(meter, Math.floor(b + meter) + 1)));
      if (c && c.textContent !== k) c.textContent = k;
    } else if (b >= total) { finish(); return; } else {
      if (AT.state !== 'play') { AT.state = 'play'; atrilUi(); atrilStatus(S.p.src === 'inst' ? '🎷 ¡La voz eres tú!' : '🎶 ¡A tocar con la canción!'); }
      const bar = Math.floor(b / meter);
      pzScore?.setPos(Math.min(bar, nb - 1), b - bar * meter);
      const i = pzScore?.index ?? -1;
      if (i !== AT.idx && i >= 0) { AT.idx = i; atrilSide(i); }
      atrilProgress(b / total);
    }
    AT.raf = requestAnimationFrame(tick);
  };
  AT.raf = requestAnimationFrame(tick);
}

/** «Con música»: la canción suena una vez entera, con cuenta de entrada, y la partitura la sigue. */
async function atrilTempoGo() {
  profe.stop();
  if (atrilSongOn()) return atrilSongGo();
  const t = audio.transport;
  const style = practiceStyle();
  try { await loadStyleSounds(style); } catch {
    if (S.screen !== 'atril' || AT.state !== 'prep') return;
    atrilStop(); AT.state = 'ready'; atrilUi();
    const m = modal(`<div class="big-ico">📶</div><h2 class="center">Me faltan los sonidos</h2><p class="center sub">Sin internet todavía no tengo guardada la música. Elige <b>«Te espero»</b>, que funciona sin internet, o conecta el móvil al wifi un momento y los guardo para siempre.</p><div class="stack" style="margin-top:14px"><button class="btn primary" data-ok>Vale</button></div>`);
    m.el.querySelector('[data-ok]').onclick = () => m.close();
    return;
  }
  if (S.screen !== 'atril' || AT.state !== 'prep') return;
  const graph = new MixGraph(audio.ctx, style);
  graph.output.connect(audio.ctx.destination);
  const nb = S.pieceParsed.bars.length;
  S.p.arr = practiceArr();
  const pt = document.getElementById('at-prep-t');
  if (pt) pt.textContent = 'Escucha los golpes… ¡y a tocar!';
  t.start({ graph, style, arr: S.p.arr, bpm: practiceBpm(), fromBar: 0, endBar: nb, ending: true, countIn: 1, metronome: S.p.metronome || S.p.baseMode === 'metro' });
  AT.unbind = t.on((ev) => {
    if (S.screen !== 'atril') return;
    if (ev.type === 'pos' && !ev.waiting) {
      if (ev.countIn) { const c = document.getElementById('at-count'); if (c && c.textContent !== String(ev.beat + 1)) c.textContent = String(ev.beat + 1); return; }
      if (ev.ending) return;
      if (AT.state !== 'play') { AT.state = 'play'; atrilUi(); atrilStatus('🎶 ¡A tocar!'); }
      pzScore?.setPos(((ev.bar % nb) + nb) % nb, ev.beat + ev.frac);
      const i = pzScore?.index ?? -1;
      if (i !== AT.idx && i >= 0) { AT.idx = i; atrilSide(i); }
      atrilProgress((ev.bar + (ev.beat + ev.frac) / (ev.meter || 4)) / nb);
    }
    if (ev.type === 'ended') atrilDone(1);
  });
}

/** «Te espero»: escucha y avanza nota a nota cuando suena la buena (en cualquier octava). */
function atrilListenGo() {
  const order = S.pieceParsed.order;
  AT.f = new NoteFollower(followTargets(order));
  if (!AT.f.targets.length) return;
  AT.stat = AT.f.targets.map(() => ({ cents: [], wrongs: 0, ms: 0 }));
  AT.noteT0 = performance.now(); AT.streak = 0; AT.halfSaid = false; AT.wrongRun = 0;
  AT.state = 'play'; atrilUi();
  atrilFocus();
  atrilStatus('👂 Te escucho… toca la primera nota');
  AT.hintAt = performance.now() + 7000; AT.hinted = -1;
  atrilListen((fr) => atrilFeed(fr));
}

/** Pone el cursor en la nota que toca ahora y actualiza el panel. */
function atrilFocus() {
  const cur = AT.f?.current;
  if (!cur) return;
  pzScore?.setIndex(cur.i);
  AT.idx = cur.i;
  atrilSide(cur.i);
  atrilProgress(AT.f.pos / AT.f.targets.length);
}

/** Bucle del micrófono: tono (YIN) y volumen de cada trama. */
function atrilListen(onFrame) {
  if (!audio.recorder?.source) return;
  cancelAnimationFrame(AT.raf);
  AT.an?.disconnect();
  const an = audio.ctx.createAnalyser();
  an.fftSize = 2048;
  audio.recorder.source.connect(an);
  AT.an = an;
  const buf = new Float32Array(2048);
  const lo = curSpec()?.fmin || 75, hi = curSpec()?.fmax || 1400;
  const loop = () => {
    if (S.screen !== 'atril' || AT.an !== an) return;
    an.getFloatTimeDomainData(buf);
    let ss = 0;
    for (let k = 0; k < buf.length; k++) ss += buf[k] * buf[k];
    const rms = Math.sqrt(ss / buf.length);
    const r = rms > 0.006 ? yin(buf, audio.ctx.sampleRate, { fmin: lo, fmax: hi, threshold: 0.15 }) : null;
    const midi = r && r.clarity > 0.8 ? hzToMidi(r.freq) : null;
    if (!AT.sim) onFrame({ midi, rms, t: performance.now() }); // AT.sim: las pruebas simulan lo que se oye
    AT.raf = requestAnimationFrame(loop);
  };
  loop();
}

/** Una trama de lo que se oye (también la usan las pruebas automáticas para simular que toca). */
function atrilFeed(fr) {
  if (S.screen !== 'atril') return null;
  if (AT.state === 'done') { atrilAgainByNote(fr); return null; }
  if (AT.state !== 'play' || !AT.f) return null;
  const now = fr.t ?? performance.now();
  if (now < AT.muteUntil || profe.speaking()) return null; // está sonando la pista de ayuda o habla la profe: no es ella
  const st = AT.stat?.[AT.f.pos];
  if (st && fr.midi != null && st.cents.length < 400) {
    let d = (fr.midi - AT.f.current.midi) * 100;
    d = ((((d + 600) % 1200) + 1200) % 1200) - 600; // en cualquier octava
    if (Math.abs(d) <= 60) st.cents.push(d);
  }
  const ev = AT.f.push({ ...fr, t: now });
  const show = (S.pieceShowParsed || S.pieceParsed).order;
  if (fr.midi != null && now > AT.msgUntil) {
    const heard = fr.midi + showT();
    atrilStatus(`👂 Oigo: ${NOTE_NAMES[((Math.round(heard) % 12) + 12) % 12]}`);
  }
  if (!ev) {
    // atascada en una nota: la suena bajito y hace latir la digitación (una vez por nota)
    if (now > AT.hintAt && AT.hinted !== AT.f.pos) { AT.hinted = AT.f.pos; atrilHint(); }
    return null;
  }
  if (ev.type === 'hit') {
    pzScore?.mark(ev.i, 'done');
    AT.hintAt = now + 7000;
    if (AT.stat?.[ev.k]) AT.stat[ev.k].ms = now - (AT.noteT0 || now);
    AT.noteT0 = now; AT.wrongRun = 0; AT.streak = (AT.streak || 0) + 1;
    if (AT.f.done) { atrilDone(AT.f.stars()); return ev; }
    atrilFocus();
    if (!AT.halfSaid && AT.f.pos >= AT.f.targets.length / 2 && AT.f.targets.length >= 16) { AT.halfSaid = true; profe.say('mitad', { gap: 3000 }); }
    else if (AT.streak % 12 === 0) profe.say(['racha_1', 'racha_2', 'racha_3'], { gap: 8000 });
    return ev;
  }
  if (ev.type === 'wrong') {
    const want = show[AT.f.current.i];
    const heardPc = (((ev.pc + showT()) % 12) + 12) % 12;
    atrilStatus(`Esa es ${NOTE_NAMES[heardPc]}. Busca ${want.name} ${curTxt()?.emoji || '🎵'}`, 'warn');
    AT.msgUntil = now + 1600;
    if (AT.stat?.[AT.f.pos]) AT.stat[AT.f.pos].wrongs++;
    AT.streak = 0; AT.wrongRun = (AT.wrongRun || 0) + 1;
    if (AT.wrongRun >= 3 && AT.wrongRun % 3 === 0) profe.say(['animo_1', 'animo_2', 'animo_3'], { gap: 4000 });
    else profe.say('mal_' + noteKey(want.name), { gap: 4500 });
    document.getElementById('at-side')?.classList.add('pulse');
    setTimeout(() => document.getElementById('at-side')?.classList.remove('pulse'), 900);
  }
  return ev;
}

/** Ayuda: suena la nota que toca (bajito) y se ignora el micrófono mientras suena. */
async function atrilHint() {
  const cur = AT.f?.current;
  if (!cur) return;
  const want = (S.pieceShowParsed || S.pieceParsed).order[cur.i];
  const prev = AT.f.pos > 0 ? AT.f.targets[AT.f.pos - 1] : null;
  const repeated = prev && ((prev.midi - cur.midi) % 12 === 0);
  if (repeated && !AT.repSaid) { AT.repSaid = true; await profe.say(S.instrument === 'guitarra' ? 'repetida_guitarra' : 'repetida', { prio: 2 }); }
  else if (want) await profe.say('suena_' + noteKey(want.name), { prio: 2 });
  if (AT.f?.current !== cur || S.screen !== 'atril') return;
  const inst = curSpec() ? instSample(S.instrument, cur.midi) : 'piano';
  AT.muteUntil = performance.now() + 1800;
  document.getElementById('at-side')?.classList.add('pulse');
  setTimeout(() => document.getElementById('at-side')?.classList.remove('pulse'), 1600);
  atrilStatus('🔔 Así suena. ¡Ahora tú!');
  AT.msgUntil = performance.now() + 2200;
  try { await audio.bank.load(audio.ctx, [inst]); audio.bank.play(audio.ctx, audio.liveOut, inst, cur.midi, audio.ctx.currentTime + 0.02, 1.1, 0.45, { release: 0.3 }); } catch { /* sin sonido de ayuda */ }
}

/** En la fiesta del final: una nota larga (más de un segundo, tras un silencio) vuelve a empezar. */
function atrilAgainByNote(fr) {
  if (profe.speaking()) { if (AT.again) AT.again.since = null; return; }
  const a = AT.again || (AT.again = { quiet: false, since: null });
  if (fr.midi == null || fr.rms < 0.01) { a.quiet = true; a.since = null; return; }
  if (!a.quiet) return;
  a.since ??= fr.t;
  if (fr.t - a.since > 1100) { AT.again = null; atrilStart('espera'); }
}

function atrilDone(stars) {
  AT.lastTargets = AT.f?.targets || null;
  const keepMic = AT.mode === 'espera';
  atrilStop(false, keepMic);
  AT.stars = stars;
  AT.again = { quiet: false, since: null };
  const pc = S.piece;
  const id = S.pieceOrig?.id || pc.id;
  const before = totalStars();
  if (id) kidSave({ stars: { ...S.kid.stars, [id]: Math.max(S.kid.stars[id] || 0, stars) } });
  AT.state = 'done';
  atrilUi();
  profeDone(stars, before, totalStars());
}

/** Lo que dice la profe al acabar: cómo ha ido, un consejo con lo medido y, si toca, el logro. */
async function profeDone(stars, before, after) {
  const mode = AT.mode;
  const still = () => S.screen === 'atril' && AT.state === 'done';
  const fin = mode !== 'espera' ? 'fin_musica' : stars >= 3 ? ['fin_3', 'fin_3b'] : stars === 2 ? 'fin_2' : 'fin_1';
  await profe.say(fin, { prio: 2 });
  profeLastFin = [profe.recent[0]]; // para «Corchi, ¿cómo lo he hecho?»
  if (mode === 'espera' && AT.stat && still()) {
    const order = (S.pieceShowParsed || S.pieceParsed).order;
    const tg = AT.lastTargets || [];
    const notes = AT.stat.map((st, k) => ({ ...st, name: order[tg[k]?.i]?.name }));
    const ids = feedbackIds(notes, { inst: S.instrument, stars, hasEasy: !!easyOf(S.pieceOrig), isEasy: pieceVer() === 'facil' });
    profeLastFin.push(...ids);
    for (const fid of ids) { if (!still()) return; await sleep(500); await profe.say(fid, { prio: 1 }); }
  }
  const hito = [[1, 'hito_primera'], [10, 'hito_10'], [25, 'hito_25'], [50, 'hito_50']].find(([n]) => before < n && after >= n);
  if (hito && still()) { await sleep(400); await profe.say(hito[1], { prio: 1 }); }
}

/** Para todo lo del atril. full: también suelta la pantalla encendida. keepMic: sigue escuchando (fiesta). */
function atrilStop(full = false, keepMic = false) {
  if (AT.prepTimer) { clearInterval(AT.prepTimer); AT.prepTimer = 0; }
  AT.unbind?.(); AT.unbind = null;
  if (audio.transport?.playing) audio.transport.stop();
  if (AT.el) { const el = AT.el; AT.el = null; el.onended = null; el.pause(); el.removeAttribute('src'); el.load(); cancelAnimationFrame(AT.raf); }
  if (AT.url) { URL.revokeObjectURL(AT.url); AT.url = ''; }
  if (!keepMic) { cancelAnimationFrame(AT.raf); AT.an?.disconnect(); AT.an = null; }
  AT.f = null;
  if (full) {
    cancelAnimationFrame(AT.raf); AT.an?.disconnect(); AT.an = null;
    AT.wake?.release?.().catch(() => {}); AT.wake = null;
    AT.state = 'ready';
  }
}

// ---------------------------------------------------------------- escribir mi melodía
const ED_DURS = [[4, 'Redonda', '4 tiempos'], [2, 'Blanca', '2 tiempos'], [1, 'Negra', '1 tiempo'], [0.5, 'Corchea', '½ tiempo']];
const ED_KEYS = [['C', 'Do'], ['G', 'Sol'], ['D', 'Re'], ['A', 'La'], ['F', 'Fa'], ['Bb', 'Si♭'], ['Am', 'La menor'], ['Em', 'Mi menor'], ['Dm', 'Re menor']];
const ED_BPM = [[70, '🐢', 'Lenta'], [90, '🙂', 'Normal'], [112, '🐇', 'Rápida']];

function editor() {
  const e = S.ed;
  const fr = e.from;
  const banner = fr ? `<p class="piece-note">🎧 <b>Borrador sacado ${fr.kind === 'canto' ? 'de tu voz' : 'de la canción'}.</b> Escúchalo y <b>toca cualquier nota de la partitura</b> para cambiarla.${e.sax && fr.written ? (fr.shift % 12 ? ` La canción está en ${esc(fr.fromKey)}. La he pasado a ${esc(fr.toKey)} para que en ${esc(INST_TXT[e.inst || 'saxo'].tu)} se lea en ${esc(keyNameEs(fr.written))}, que es más fácil. Si tocas a la vez que la original, sonará en otro tono.` : ` La canción está en ${esc(fr.fromKey)}; en ${esc(INST_TXT[e.inst || 'saxo'].tu)} se lee en ${esc(keyNameEs(fr.written))}.`) : fr.shift ? ` La he pasado de ${esc(fr.fromKey)} a ${esc(fr.toKey)}.` : ''}</p>` : e.sax ? `<p class="sub center">${INST_TXT[e.inst || 'saxo'].emoji} Escribe las notas como las lees en ${INST_TXT[e.inst || 'saxo'].tu}.</p>` : '';
  return `${top(e.id ? '✏️ Editar mi melodía' : fr ? '🎧 Mi canción sacada' : '✏️ Escribir mi melodía')}
  ${banner}
  <div class="card score-card"><div class="score" id="score"></div><p class="sub center" id="ed-count"></p></div>
  <div id="ed-tools">${edToolsHtml()}</div>
  ${keyboardHtml(S.kbLo)}
  <div id="ed-actions">${edActionsHtml()}</div>
  <details class="more" ${e.id || fr ? '' : 'open'}><summary>⚙️ Título, compás y tonalidad</summary>
    <label class="field">Título<input id="ed-title" value="${esc(e.title)}" maxlength="60" placeholder="Mi melodía"></label>
    <div id="ed-settings">${edSettingsHtml()}</div>
  </details>
  <div class="sticky-actions ed-bar">
    <button class="btn quiet" data-act="ed-play"><span class="ico">▶</span> Escuchar</button>
    <button class="btn ok" data-act="ed-save" id="ed-save"><span class="ico">💾</span> Guardar</button>
  </div>
  ${e.id ? '<button class="btn quiet small" style="margin-top:14px" data-act="ed-del">🗑️ Borrar esta melodía</button>' : ''}`;
}
const DOTTED = (d) => [0.75, 1.5, 3, 6].includes(d);
function edToolsHtml() {
  const e = S.ed;
  const n = e.sel !== null && e.sel !== undefined ? e.notes[e.sel] : null;
  if (n) {
    const base = DOTTED(n.d) ? n.d / 1.5 : n.d;
    const name = n.midi === null ? 'silencio' : (edFlat[edMap.indexOf(e.sel)]?.name || '');
    return `<div class="sel-bar"><button class="chip" data-act="ed-prev" aria-label="Nota anterior">◀</button>
      <b>Nota ${e.sel + 1} de ${e.notes.length}${name ? ` · ${esc(name)}` : ''}</b>
      <button class="chip" data-act="ed-next" aria-label="Nota siguiente">▶</button></div>
    <div class="label">Duración de esta nota</div>
    <div class="seg dur-seg">${ED_DURS.map(([d, nm, sub]) => `<button class="${base === d ? 'sel' : ''}" data-act="ed-dur" data-id="${d}">${nm}<small>${sub}</small></button>`).join('')}</div>
    <div class="chips" style="margin-top:8px"><button class="chip ${DOTTED(n.d) ? 'on' : 'off'}" data-act="ed-dot" aria-pressed="${DOTTED(n.d)}">• Con puntillo (+ la mitad)</button></div>
    <p class="sub" style="margin:6px 4px 0">Toca una tecla para cambiar la nota.</p>`;
  }
  return `<div class="label">Duración de la próxima nota</div>
  <div class="seg dur-seg">${ED_DURS.map(([d, nm, sub]) => `<button class="${e.dur === d ? 'sel' : ''}" data-act="ed-dur" data-id="${d}">${nm}<small>${sub}</small></button>`).join('')}</div>
  <div class="chips" style="margin-top:8px"><button class="chip ${e.dot ? 'on' : 'off'}" data-act="ed-dot" aria-pressed="${e.dot}">• Con puntillo (+ la mitad)</button></div>`;
}
function edActionsHtml() {
  const e = S.ed;
  if (e.sel !== null && e.sel !== undefined && e.notes[e.sel]) {
    return `<div class="chips" style="margin-top:10px"><button class="chip" data-act="ed-rest">🤫 Silencio</button><button class="chip" data-act="ed-insert">➕ Otra nota detrás</button>
      <button class="chip" data-act="ed-remove">🗑️ Borrar esta nota</button><button class="chip on" data-act="ed-done">✓ Listo</button></div>`;
  }
  return `<div class="chips" style="margin-top:10px"><button class="chip" data-act="ed-rest">🤫 Silencio</button><button class="chip" data-act="ed-undo">⌫ Borrar la última</button></div>
    ${e.notes.length ? '<p class="sub" style="margin:6px 4px 0">Toca una nota de la partitura para cambiarla.</p>' : ''}`;
}
function edSettingsHtml() {
  const e = S.ed;
  const bpms = e.from && !ED_BPM.some(([b]) => b === e.from.origBpm) ? [[e.from.origBpm, '🎵', 'Como la canción'], ...ED_BPM] : ED_BPM;
  return `<div class="label">Compás</div><div class="seg">${[[4, '4 tiempos (4/4)'], [3, '3 tiempos (3/4)']].map(([m, l]) => `<button class="${e.meter === m ? 'sel' : ''}" data-act="ed-meter" data-id="${m}">${l}</button>`).join('')}</div>
  ${e.from ? `<div class="label">Rayas de compás</div><p class="sub" style="margin:0 4px 6px">Si los compases no empiezan donde la música carga el golpe, muévelos.</p>
  <div class="seg"><button data-act="ed-shift" data-id="-1">◀ Un tiempo antes</button><button data-act="ed-shift" data-id="1">Un tiempo después ▶</button></div>` : ''}
  <div class="label">Tonalidad (como en tu papel)</div><div class="chips">${ED_KEYS.map(([k, l]) => `<button class="chip ${e.key === k ? 'on' : ''}" data-act="ed-key" data-id="${k}">${l}</button>`).join('')}</div>
  <div class="label">Velocidad</div><div class="seg">${bpms.map(([b, ic, l]) => `<button class="${e.bpm === b ? 'sel' : ''}" data-act="ed-bpm" data-id="${b}"><span class="ico">${ic}</span>${l}</button>`).join('')}</div>`;
}
function edRefreshTools() {
  const t = document.getElementById('ed-tools'); if (t) t.innerHTML = edToolsHtml();
  const a = document.getElementById('ed-actions'); if (a) a.innerHTML = edActionsHtml();
  const s = document.getElementById('ed-settings'); if (s) s.innerHTML = edSettingsHtml();
}
let edFlat = [], edMap = []; // notas dibujadas y a qué nota del editor pertenece cada una
/** Cada nota dibujada (las largas se parten en varias ligadas) → índice de la nota en el editor; -1 = relleno. */
function edNoteMap(flat, notes) {
  const map = [];
  let idx = 0, acc = 0;
  for (const f of flat) {
    map[map.length] = idx < notes.length ? idx : -1;
    acc += f.d;
    if (idx < notes.length && acc >= notes[idx].d - 1e-6) { idx++; acc = 0; }
  }
  return map;
}
function edSelect(i) {
  const e = S.ed;
  if (!e.notes.length) return;
  e.sel = Math.max(0, Math.min(e.notes.length - 1, i));
  const n = e.notes[e.sel];
  if (n.midi !== null) edSound(n.midi);
  edRefreshTools();
  edRefreshScore();
}
function edSound(m, v = 0.7) {
  const [inst, real] = edVoice(m);
  ensureAudio().then(() => audio.bank.load(audio.ctx, [inst])).then(() => audio.bank.play(audio.ctx, audio.liveOut, inst, real, audio.ctx.currentTime, 0.7, v, { release: 0.4 })).catch(() => {});
}
/** El instrumento del editor si escribe en notas escritas (saxo, flauta o guitarra). */
const edSpec = (e = S.ed) => (e?.sax ? INST[e.inst || 'saxo'] : null);
/** Cómo suena una nota del editor: con un instrumento transpositor, la escrita suena T semitonos más grave y con su sonido. */
function edVoice(m) {
  const sp = edSpec();
  if (!sp) return ['piano', m];
  const real = m - sp.T;
  return [instSample(sp.id, real), real];
}
/** Cambia la nota elegida sin romper la lista (copias, no se modifica en sitio). */
function edSetSel(patch) {
  const e = S.ed;
  e.notes = e.notes.map((n, i) => (i === e.sel ? { ...n, ...patch } : n));
  edRefreshTools();
  edRefreshScore();
}
function edPiece() {
  const e = S.ed;
  return { id: 'tmp', title: e.title || 'Mi melodía', meter: `${e.meter}/4`, unit: '1/8', key: e.key, bpm: e.bpm, abc: notesToAbc(e.notes, { meter: e.meter, key: e.key }) };
}
async function edRefreshScore() {
  const e = S.ed;
  const el = document.getElementById('score');
  const c = document.getElementById('ed-count');
  const beats = e.notes.reduce((a, n) => a + n.d, 0);
  if (c) c.textContent = e.notes.length ? `${e.notes.filter((n) => n.midi !== null).length} notas · ${Math.ceil(beats / e.meter - 1e-6)} compases` : 'Elige la duración y toca las teclas, una nota detrás de otra.';
  const sv = document.getElementById('ed-save');
  if (sv) sv.disabled = e.notes.filter((n) => n.midi !== null).length < 4;
  if (!el) return;
  if (!e.notes.length) { el.innerHTML = '<p class="sub center" style="padding:24px 0">🎼 Aquí aparecerá tu partitura</p>'; edFlat = []; edMap = []; return; }
  try {
    const pc = edPiece();
    const parsed = parseAbc(pc);
    const keepY = e.sel !== null && e.sel !== undefined ? window.scrollY : null;
    await mountScore(el, pc, parsed, { names: true, big: true });
    edFlat = parsed.bars.flatMap((b) => b.notes);
    edMap = edNoteMap(edFlat, e.notes);
    const drawn = el.querySelectorAll('.abcjs-note, .abcjs-rest');
    if (e.sel !== null && e.sel !== undefined) {
      edMap.forEach((idx, k) => { if (idx === e.sel) drawn[k]?.classList.add('picked'); });
      if (keepY !== null) window.scrollTo(0, keepY);
    } else {
      // Resalta la última nota escrita, no los silencios que rellenan el compás.
      drawn[edMap.lastIndexOf(e.notes.length - 1)]?.classList.add('now');
    }
  } catch (err) { el.innerHTML = `<p class="sub center">${esc(err.message)}</p>`; }
}
/** Toque en la partitura: elige la nota dibujada más cercana al dedo. */
function edScoreTap(ev) {
  const el = document.getElementById('score');
  if (!el || !edMap.length) return;
  const drawn = [...el.querySelectorAll('.abcjs-note, .abcjs-rest')];
  let best = -1, bestD = Infinity;
  drawn.forEach((d, k) => {
    const r = d.getBoundingClientRect();
    const dx = Math.max(0, Math.abs(ev.clientX - (r.left + r.right) / 2) - r.width / 2);
    const dy = Math.max(0, Math.abs(ev.clientY - (r.top + r.bottom) / 2) - r.height / 2);
    const dist = dx + 0.6 * dy;
    if (dist < bestD) { bestD = dist; best = k; }
  });
  if (best < 0 || bestD > 40) return;
  let idx = edMap[best];
  if (idx < 0) idx = S.ed.notes.length - 1; // relleno del final: la última nota
  if (idx === S.ed.sel) { S.ed.sel = null; edRefreshTools(); edRefreshScore(); return; }
  edSelect(idx);
}
function edAdd(midi) {
  const e = S.ed;
  if (e.sel !== null && e.sel !== undefined && e.notes[e.sel]) { edSetSel({ midi }); return; }
  e.notes = [...e.notes, { midi, d: e.dur * (e.dot ? 1.5 : 1) }];
  if (e.dot) { e.dot = false; edRefreshTools(); }
  edRefreshScore();
}
/** Mueve las rayas de compás un tiempo, poniendo o quitando silencio al principio. */
function edShift(dir) {
  const e = S.ed;
  const first = e.notes[0];
  if (dir > 0) e.notes = first && first.midi === null ? [{ ...first, d: first.d + 1 }, ...e.notes.slice(1)] : [{ midi: null, d: 1 }, ...e.notes];
  else if (first && first.midi === null && first.d >= 1) e.notes = first.d > 1 ? [{ ...first, d: first.d - 1 }, ...e.notes.slice(1)] : e.notes.slice(1);
  else if (first && first.midi === null && first.d === 0.5) e.notes = [{ midi: null, d: e.meter - 0.5 }, ...e.notes.slice(1)];
  else e.notes = [{ midi: null, d: e.meter - 1 }, ...e.notes];
  if (e.sel !== null && e.sel !== undefined) e.sel = null;
  edRefreshTools();
  edRefreshScore();
}
function edHints() {
  if (!kb) return;
  if (!S.hints) { kb.setHints(null); return; }
  const ks = keySignature(S.ed.key);
  const major = (ks.tonicPc + (ks.minor ? 3 : 0)) % 12;
  kb.setHints(new Set([0, 2, 4, 5, 7, 9, 11].map((i) => (major + i) % 12)));
}
function mountEdKb() {
  const el = document.getElementById('kb');
  if (!el) return;
  kb = mountKeyboard(el, S.kbLo, {
    onDown: (m, v) => {
      edSound(m, v);
      edAdd(m);
    },
    onUp: () => {},
  });
  edHints();
}
after.editor = () => {
  document.getElementById('ed-title')?.addEventListener('input', (ev) => { S.ed.title = ev.target.value; });
  document.getElementById('score')?.addEventListener('click', edScoreTap);
  mountEdKb();
  edRefreshScore();
};
async function edPlay() {
  const e = S.ed;
  if (!e.notes.length) return;
  await ensureAudio();
  await audio.bank.load(audio.ctx, edSpec(e) ? ['piano', edSpec(e).sample] : ['piano']);
  const beat = 60 / e.bpm;
  let t = audio.ctx.currentTime + 0.1;
  // con una nota elegida, desde esa nota
  const from = e.sel !== null && e.sel !== undefined ? e.sel : 0;
  for (const n of e.notes.slice(from)) {
    if (n.midi !== null) { const [inst, real] = edVoice(n.midi); audio.bank.play(audio.ctx, audio.liveOut, inst, real, t, n.d * beat * 0.95, 0.6, { release: 0.3 }); }
    t += n.d * beat;
  }
}
async function edSave(e = S.ed, { open = true, msg = '' } = {}) {
  if (!(e && e.notes)) e = S.ed;
  const sung = e.notes.filter((n) => n.midi !== null);
  if (sung.length < 4) { toast('Escribe al menos 4 notas.'); return; }
  const T = edSpec(e)?.T || 0;
  const real = e.notes.map((n) => ({ ...n, midi: n.midi === null ? null : n.midi - T }));
  const key = e.sax ? keyAfter(e.key, -T) : e.key;
  const beat = 60 / e.bpm;
  let t = 0;
  const hn = [];
  for (const n of real) { if (n.midi !== null) hn[hn.length] = { t: t * beat, d: n.d * beat, midi: n.midi }; t += n.d; }
  const bars = Math.ceil(t / e.meter - 1e-6);
  const h = harmonize(hn, { bpm: e.bpm, meter: e.meter, bars });
  const chords = Array.from({ length: bars }, (_, k) => h.chords[k] || h.chords[h.chords.length - 1]);
  const piece = {
    id: e.id || 'mine-' + db.uid('m'), title: (e.title || '').trim() || 'Mi melodía', origin: e.from ? 'Sacada de una canción · solo en este móvil' : 'Escrita por ti · solo en este móvil', cat: 'mias', level: 1, from: e.from || null,
    meter: `${e.meter}/4`, unit: '1/8', key, bpm: e.bpm, bases: e.meter === 3 ? B3 : B4, lic: 'Tuya', mine: true, ...(e.sax ? { writtenFor: e.inst || 'saxo' } : {}),
    abc: notesToAbc(real, { meter: e.meter, key, chords }), notes: real,
  };
  parseAbc(piece);
  const old = (await db.getMeta('myPieces')) || [];
  const prevVer = old.find((x) => x.id === piece.id)?.ver;
  if (prevVer) piece.ver = prevVer;
  const list = old.some((x) => x.id === piece.id) ? old.map((x) => (x.id === piece.id ? piece : x)) : [piece, ...old];
  await db.setMeta('myPieces', list);
  S.myPieces = list;
  if (!open) { toast(msg || `«${piece.title}» guardada.`); if (S.screen === 'repertorio') repRefresh(); return piece; }
  S.repCat = 'mias';
  history.replaceState({ screen: 'repertorio' }, '');
  openPiece(piece); // cambia de pantalla (y eso borra los avisos): el aviso va después
  toast(msg || `«${piece.title}» guardada. ¡A tocarla! 🎷`, 4000);
  if (!msg) profe.say('creada', { gap: 5000, queue: true });
  return piece;
}
async function edDelete() {
  const e = S.ed;
  if (e?.id) for (let k = -8; k <= 8; k++) db.setMeta(`pzAudio:${e.id}:${k}`, null).catch(() => {});
  if (!(await confirmBox({ icon: '🗑️', title: `¿Borrar «${e.title || 'Mi melodía'}»?`, text: 'No se puede deshacer.', yes: 'Borrar', no: 'No', danger: true }))) return;
  const list = ((await db.getMeta('myPieces')) || []).filter((x) => x.id !== e.id);
  await db.setMeta('myPieces', list);
  await db.setMeta('pzAudio:' + e.id, null).catch(() => {}); // su música para tocar encima, si la tenía
  S.myPieces = list;
  S.piece = null;
  go('repertorio');
}

// ---------------------------------------------------------------- sacar la partitura de una canción
// El audio no se guarda ni sale del móvil: se escucha, se sacan las notas y se olvida.
let trBuf = null; // AudioBuffer de la canción o de la grabación
let trPrev = null; // trozo sonando
let trTimer = null;
let trJob = 0;
const TR_KIND = {
  canto: { ico: '🎤', name: 'Cántala o tararéala', mode: 'solo' },
  altavoz: { ico: '🔊', name: 'Que escuche la canción', mode: 'mix' },
  archivo: { ico: '📁', name: 'Desde un archivo', mode: 'mix' },
  encima: { ico: '🎤', name: 'Mi voz cantándola encima', mode: 'solo' },
};
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function sacar() {
  const t = S.tr || (S.tr = { step: 'pick' });
  const head = top('🎧 Sacar la partitura');
  if (t.step === 'pick') {
    const sg = S.trSong;
    const svc = sg && SERVICE_NAME[sg.service];
    const srvSong = !!(sg?.url && S.srv);
    const needPair = !!(sg?.url && !S.srv); // con enlace y sin ordenador: lo primero es conectarlo
    const pairCard = !S.srv && (needPair || t.pair);
    const link = sg?.url && findLink(sg.url);
    return `${head}
    ${sg ? trSongCard(sg) : '<p class="sub center tr-lead">Elige cómo quieres traer la canción. La app escribe su melodía en una partitura.</p>'}
    ${t.err ? `<p class="piece-note">⚠️ ${esc(t.err)}</p>` : ''}
    ${pairCard ? trPairCard(needPair ? 'Conectar y sacar la partitura' : S.afterPair ? 'Conectar y buscarla' : 'Conectar') : ''}
    <div class="tr-options">
      ${srvSong ? `<button class="btn primary tr-opt" data-act="tr-srv"><span class="ico">✨</span>${t.err ? 'Volver a intentarlo' : 'Sacar la partitura de esta canción'}<small>El ordenador de casa la escucha y escribe sus notas. Tarda unos minutos.</small></button>` : ''}
      ${!sg && S.srv ? `<button class="btn primary tr-opt" data-act="go-buscar"><span class="ico">🔎</span>Buscarla por su nombre<small>Escribe cómo se llama y el ordenador de casa la encuentra.</small></button>
      <button class="btn tr-opt" data-act="tr-paste"><span class="ico">🔗</span>Pegar un enlace<small>De YouTube, YouTube Music o Spotify.</small></button>` : ''}
      ${sg ? `<button class="btn ${sg.url ? '' : 'primary'} tr-opt" data-act="tr-start" data-id="canto"><span class="ico">🎤</span>${sg.url ? 'O cántala tú mientras suena' : 'Cantarla mientras suena'}<small>Escúchala${svc ? ` en ${svc}` : ''} con auriculares y canta aquí.</small></button>`
    : `<button class="btn ${S.srv || pairCard ? '' : 'primary'} tr-opt" data-act="tr-start" data-id="canto"><span class="ico">🎤</span>Cántala o tararéala<small>Escúchala con auriculares y canta aquí.</small></button>`}
      ${!sg && !S.srv ? `<button class="btn tr-opt" data-act="tr-paste"><span class="ico">🔗</span>Pegar un enlace<small>De YouTube, YouTube Music o Spotify.</small></button>` : ''}
    </div>
    ${link && !S.srv ? `<p class="center tr-open-p"><a class="chip tr-open" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">▶ Abrirla en ${svc} para cantarla encima</a></p>` : ''}
    ${!sg && t.paste ? `<div class="card tr-paste">
      <label class="field">Enlace de la canción <input id="tr-link" type="url" inputmode="url" autocomplete="off" placeholder="Mantén el dedo aquí y elige Pegar"></label>
      <button class="btn small" data-act="tr-link-use"><span class="ico">✔</span> Usar este enlace</button>
    </div>` : ''}
    <details class="more tr-more"${t.more ? ' open' : ''}><summary>Más formas</summary>
      <div class="tr-options">
        <button class="btn tr-opt" data-act="tr-start" data-id="altavoz"><span class="ico">🔊</span>Que escuche la canción<small>Ponla en otro aparato, cerca de este móvil. Sale un borrador que habrá que corregir.</small></button>
        <button class="btn tr-opt" data-act="tr-file"><span class="ico">📁</span>Desde un archivo<small>Una canción que tengas en el móvil (mp3, m4a, wav…).</small></button>
      </div>
    </details>
    <input type="file" id="tr-input" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.flac" hidden>
    ${pairCard ? '' : `<p class="tr-home">${S.srv ? `🏠 Conectado con el ordenador de casa · <button class="linkbtn" data-act="tr-unpair">Desconectar</button>` : `<button class="linkbtn" data-act="tr-pair">🏠 Conectar con el ordenador de casa</button>`}</p>`}
    <details class="more small tr-info"><summary>¿Cómo funciona?</summary>
      <div class="card">
      <p><b>Con el ordenador de casa</b> (conectado una vez): busca la canción por su nombre, o en YouTube, YouTube Music o Spotify toca <b>Compartir</b> y elige <b>Mi Canción</b> (Android, con la app instalada), o <b>Copiar enlace</b> y pégalo aquí. El ordenador descarga la canción, separa la voz y escribe sus notas.</p>
      <p>La app saca la <b>melodía</b> (lo que se canta), no los acordes ni la letra. Sale un borrador que se puede corregir nota a nota.</p>
      <p>🔒 Si la cantas o eliges un archivo, todo pasa en este móvil: la canción no se sube a ningún sitio. Con el ordenador de casa, es él quien descarga la canción y borra el audio al acabar. Solo se guardan las notas, en este móvil, si tú quieres.</p>
      </div>
    </details>`;
  }
  if (t.step === 'mic') {
    const k = TR_KIND[t.kind];
    return `${head}
    <div class="card center tr-rec">
      <div class="tr-big">${k.ico}</div>
      <p><b>${t.kind === 'canto' && S.trSong ? `¡Canta la melodía mientras la escuchas${SERVICE_NAME[S.trSong.service] ? ` en ${SERVICE_NAME[S.trSong.service]}` : ''}!` : t.kind === 'canto' ? 'Canta o tararea la melodía, clara y sin prisa.' : t.kind === 'encima' ? '¡Canta la melodía mientras suena!' : 'Pon la canción y acerca este móvil al altavoz.'}</b></p>
      <p class="sub">${t.kind === 'canto' && S.trSong ? 'Con «na-na-na» basta. Si la música se ha parado al empezar a grabar, ponla en otro móvil o tablet con auriculares y vuelve a probar.' : t.kind === 'canto' ? 'Con «na-na-na» o «la-la-la» basta. Mejor sin música de fondo. Con 20 o 30 segundos es suficiente.' : t.kind === 'encima' ? 'Con auriculares sale mucho mejor: así el micro solo oye tu voz. Para sola al acabar el trozo.' : 'Mejor el estribillo, con el volumen alto y sin hablar. Con 20 o 30 segundos es suficiente.'}</p>
      <div class="tr-timer" id="tr-timer">0:00</div>
      <div class="meter"><i id="tr-level"></i></div>
      <button class="btn rec" data-act="tr-stop" style="margin-top:14px"><span class="ico">■</span> Ya está</button>
    </div>`;
  }
  if (t.step === 'srv') {
    const sg = S.trSong || {};
    return `${head}
    <div class="card center tr-rec tr-wait">
      <div class="tr-wait-art">${sg.cover ? `<img class="tr-cover" src="${esc(sg.cover)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}<span class="tr-corchi">${mascot(96, 'escucha')}</span></div>
      ${sg.title ? `<p class="tr-wait-song"><b>${esc(sg.title)}</b>${sg.artist ? `<small>${esc(sg.artist)}</small>` : ''}</p>` : ''}
      <p><b id="tr-phase">${esc(t.fase || 'Enviando la canción al ordenador de casa…')}</b></p>
      <div class="meter"><i id="tr-prog" style="width:${Math.round((t.progreso || 0) * 100)}%"></i></div>
      <p class="sub">Estoy escuchando la canción para escribir su melodía. Tarda unos minutos.<br>Puedes ir a tocar otra: cuando esté lista, te aviso y la guardo en <b>Mis canciones</b>.</p>
      <div class="stack" style="margin-top:12px"><button class="btn" data-act="go-home"><span class="ico">🎷</span> Mientras, tocar otra cosa</button>
      <button class="btn quiet" data-act="tr-reset"><span class="ico">✕</span> Cancelar</button></div>
    </div>`;
  }
  if (t.step === 'srvtrim') {
    const dur = t.secs;
    const lens = [15, 30, 45].filter((l) => l < dur - 1);
    const lenBtns = [...lens.map((l) => [l, `${l} s`]), ...(dur <= 46 ? [[Math.ceil(dur), `Todo (${Math.round(dur)} s)`]] : [])];
    const sung = sungIn(srvNotes || [], t.start, t.len);
    const svc = SERVICE_NAME[t.service];
    return `${head}
    <div class="card">
      <p class="tr-song-name"><span class="ico">🎵</span><span><b>${esc(t.title || 'Tu canción')}</b>${t.artist ? `<small>${esc(t.artist)}</small>` : ''}</span></p>
      <p class="sub" style="margin:0 0 8px">${mmss(dur)} · ${(srvNotes || []).length} notas de la voz</p>
      ${dur > t.len + 1 ? `<label class="field">Empieza en <b id="tr-start-lbl">${mmss(t.start)}</b>
        <input type="range" id="tr-start" min="0" max="${Math.max(0, Math.floor(dur - 5))}" step="1" value="${t.start}"></label>
        <p class="sub" style="margin:2px 0 8px">He puesto el trozo donde más se canta. Muévelo para elegir otro, por ejemplo el estribillo${svc ? `: búscalo en ${svc} en el minuto ${mmss(t.start)}` : ''}.</p>` : ''}
      ${lenBtns.length > 1 ? `<div class="label">Cuánto sacar</div><div class="seg">${lenBtns.map(([l, lab]) => `<button class="${t.len === l ? 'sel' : ''}" data-act="tr-len" data-id="${l}">${lab}</button>`).join('')}</div>` : ''}
      <p class="sub" style="margin:10px 0 0">${sung < 3 ? '⚠️ En este trozo casi no se canta.' : `En este trozo se canta durante ${Math.round(sung)} s.`}</p>
    </div>
    ${t.err ? `<p class="piece-note">⚠️ ${esc(t.err)}</p>` : ''}
    <div class="sticky-actions">
      <button class="btn quiet" data-act="tr-reset"><span class="ico">↺</span> Otra</button>
      <button class="btn primary" data-act="tr-srv-go"><span class="ico">✨</span> Sacar la partitura</button>
    </div>`;
  }
  if (t.step === 'trim') {
    const k = TR_KIND[t.kind];
    const dur = trBuf ? trBuf.duration : 0;
    const lens = [15, 30, 45].filter((l) => l < dur - 1);
    const lenBtns = [...lens.map((l) => [l, `${l} s`]), ...(dur <= 46 ? [[Math.ceil(dur), `Todo (${Math.round(dur)} s)`]] : [])];
    return `${head}
    <div class="card">
      <p style="margin:0 0 8px"><b>${k.ico} ${esc(t.name || k.name)}</b> · ${mmss(dur)}</p>
      ${dur > t.len + 1 ? `<label class="field">Empieza en <b id="tr-start-lbl">${mmss(t.start)}</b>
        <input type="range" id="tr-start" min="0" max="${Math.max(0, Math.floor(dur - 5))}" step="1" value="${t.start}"></label>
        <p class="sub" style="margin:2px 0 8px">Elige el trozo que quieres tocar, por ejemplo el estribillo.</p>` : ''}
      ${lenBtns.length > 1 ? `<div class="label">Cuánto escuchar</div><div class="seg">${lenBtns.map(([l, lab]) => `<button class="${t.len === l ? 'sel' : ''}" data-act="tr-len" data-id="${l}">${lab}</button>`).join('')}</div>` : ''}
      <div class="chips" style="margin-top:10px"><button class="chip ${trPrev ? 'on' : ''}" data-act="tr-preview">${trPrev ? '■ Parar' : '▶ Escuchar este trozo'}</button></div>
      <div class="label">¿Qué se oye?</div>
      <div class="seg"><button class="${t.mode === 'solo' ? 'sel' : ''}" data-act="tr-mode" data-id="solo"><span class="ico">🎤</span>Solo una voz o instrumento</button>
        <button class="${t.mode === 'mix' ? 'sel' : ''}" data-act="tr-mode" data-id="mix"><span class="ico">🎸</span>Canción con instrumentos</button></div>
    </div>
    ${t.mode === 'mix' && t.kind !== 'altavoz' ? `<div class="card tr-over"><p style="margin:0 0 8px">💡 <b>Sale mucho mejor si la cantas tú.</b> Ponte auriculares, toca el botón y canta la melodía mientras suena este trozo.</p>
      <button class="btn" data-act="tr-over"><span class="ico">🎤</span> Cantarla encima</button></div>` : ''}
    ${t.err ? `<p class="piece-note">⚠️ ${esc(t.err)}</p>` : ''}
    <div class="sticky-actions">
      <button class="btn quiet" data-act="tr-reset"><span class="ico">↺</span> Otra</button>
      <button class="btn primary" data-act="tr-go"><span class="ico">✨</span> Sacar la partitura</button>
    </div>`;
  }
  // trabajando
  return `${head}
  <div class="card center tr-rec">
    <div class="tr-big">🎧</div>
    <p><b id="tr-phase">${t.phase || 'Preparando…'}</b></p>
    <div class="meter"><i id="tr-prog" style="width:${Math.round((t.progress || 0) * 100)}%"></i></div>
    <p class="sub">Puede tardar más o menos lo que dura el trozo. No cierres la app.</p>
  </div>`;
}

function trSongCard(sg) {
  return `<div class="card tr-song">
    <p class="tr-song-name"><span class="ico">🎵</span><span><b>${esc(sg.title || 'Tu canción')}</b>${sg.artist ? `<small>${esc(sg.artist)}</small>` : ''}</span></p>
    ${sg.title || sg.url ? '' : `<label class="field">¿Cómo se llama? <input id="tr-song-title" maxlength="60" autocomplete="off" placeholder="El nombre de la canción" value="${esc(sg.typed || '')}"></label>`}
    ${sg.url ? '' : '<ol class="tr-steps"><li>Ponte los auriculares.</li><li>Ponla en tu app de música.</li><li>Vuelve aquí y toca «Cantarla mientras suena».</li></ol>'}
    <button class="linkbtn" data-act="tr-song-clear">Quitar esta canción</button>
  </div>`;
}

/** Conectar este móvil con el ordenador de casa: el QR de «Emparejar móvil» o su código pegado. */
function trPairCard(label) {
  return `<div class="card tr-pair-card">
    <p class="tr-pair-t"><b>🏠 Conecta este móvil con el ordenador de casa</b></p>
    <p class="sub">Él descarga la canción y escribe sus notas. Solo hace falta una vez.</p>
    <ol class="tr-steps"><li>En el ordenador de casa, abre <b>«Emparejar móvil»</b>.</li><li>Apunta con la cámara de este móvil al código que sale y toca el aviso.</li></ol>
    <label class="field">O pega aquí el código <input id="tr-pair-code" autocomplete="off" placeholder="Mantén el dedo aquí y elige Pegar"></label>
    <button class="btn primary" data-act="tr-pair-use"><span class="ico">✔</span> ${label}</button>
  </div>`;
}
// ---------------------------------------------------------------- el ordenador de casa
let srvNotes = null; // notas de la voz que devolvió el servidor
let srvSong = null; // { pulsos, audio }: los golpes reales de la canción y su audio guardado en el ordenador de casa

let srvJob = 0; // trabajos del ordenador de casa: siguen aunque se cambie de pantalla (solo los para «Cancelar»)
const onSrvScreen = (job) => S.screen === 'sacar' && S.tr?.job === job;

async function trSrvStart() {
  const sg = S.trSong;
  if (!sg?.url || !S.srv) return;
  const job = ++srvJob;
  const live = () => job === srvJob;
  const show = (j) => {
    if (!onSrvScreen(job)) return;
    S.tr.fase = j.fase || S.tr.fase;
    S.tr.progreso = j.progreso ?? S.tr.progreso;
    const b = document.getElementById('tr-prog'); if (b) b.style.width = `${Math.round(S.tr.progreso * 100)}%`;
    const f = document.getElementById('tr-phase'); if (f) f.textContent = S.tr.fase;
  };
  S.tr = { step: 'srv', job, fase: 'Enviando la canción al ordenador de casa…', progreso: 0 };
  trKeepPending(null);
  render();
  try {
    let j = await srvCall(S.srv, '/api/canciones', { method: 'POST', body: { url: sg.url, titulo: sg.title || sg.typed || '', artista: sg.artist || '' } });
    let fails = 0;
    while (j.estado !== 'listo' && j.estado !== 'error') {
      if (!live()) return;
      show(j);
      await sleep(1500);
      if (!live()) return;
      try { j = await srvCall(S.srv, '/api/canciones/' + j.id); fails = 0; } catch (e) { if (e.status || ++fails >= 6) throw e; }
    }
    if (!live()) return;
    if (j.estado === 'error') throw Object.assign(new Error(j.error || 'No he podido sacar esa canción.'), { status: 500 });
    const notes = j.notas || [];
    srvNotes = notes;
    srvSong = j.pulsos?.length > 8 ? { pulsos: j.pulsos, audio: j.audio || null } : null;
    const secs = j.segundos || 0;
    const len = sg.retrim?.len || (secs <= 46 ? Math.ceil(secs) : 30);
    if (!sg.title && !sg.typed && j.titulo) {
      // con solo el enlace, el nombre viene del vídeo: «Gisela - ¡Suéltalo! (De "Frozen")» → «¡Suéltalo!» · Gisela
      const tt = tidyTitle(j.titulo, sg.artist || j.artista || '');
      sg.title = tt.title;
      if (!sg.artist) sg.artist = tt.artist;
    }
    if (!sg.artist && j.artista) sg.artist = j.artista;
    const base = { step: 'srvtrim', job, title: sg.title || sg.typed || j.titulo || '', artist: sg.artist || '', service: sg.service, secs, len };
    if (sg.retrim) {
      // «Otro trozo»: elige ella dónde empieza
      if (onSrvScreen(job)) { S.tr = { ...base, start: Math.min(sg.retrim.start || 0, Math.max(0, Math.floor(secs - 5))) }; render(); }
      return;
    }
    // Sola: el trozo donde más se canta → partitura guardada en «Mis canciones» → abierta para tocar
    const here = onSrvScreen(job);
    const done = await trSrvAuto(notes, base, sg, { open: here });
    if (done || !here || !onSrvScreen(job)) return;
    S.tr = { ...base, start: bestWindow(notes, secs, len), err: 'No he encontrado una melodía clara en el trozo donde más se canta. Elige otro trozo, por ejemplo el estribillo.' };
    render();
  } catch (e) {
    if (job !== srvJob) return;
    if (!onSrvScreen(job)) { toast('⚠️ ' + e.message); return; }
    if (e.status === 401) {
      // la clave ya no vale (el ordenador cambió de clave): hay que volver a conectar
      S.srv = null;
      await db.setMeta('servidor', null).catch(() => {});
      trKeepPending(sg);
      S.tr = { step: 'pick', err: 'El ordenador de casa no reconoce este móvil. Vuelve a conectarlo.' };
    } else S.tr = { step: 'pick', err: `${e.message} Mientras, puedes cantarla mientras suena.` };
    render();
  }
}

/** Editor (sin abrirlo) con la partitura de un trozo de las notas del ordenador de casa, o null si no hay melodía clara. */
function srvEd(notes, t, sg, sv = srvSong) {
  const sax = !!curSpec();
  const inst = sax ? S.instrument : 'violin';
  const slice = sliceNotes(notes || [], t.start, t.len);
  // con los golpes reales de la canción: la melodía tal como se canta y a su ritmo, para tocar encima de la grabación
  const beats = sv?.pulsos ? sv.pulsos.map((x) => x - t.start).filter((x) => x > -8 && x < t.len + 8) : [];
  const res = beats.length > 8 ? transcribeSong(slice, beats, { inst }) : transcribe(slice, { mode: 'solo', inst });
  if (res.notes.filter((n) => n.midi !== null).length < 4) return null;
  const bpm = Math.max(50, Math.min(140, res.bpm));
  const song = sg ? { title: (sg.title || sg.typed || t.title || '').trim(), artist: sg.artist || t.artist || '', url: sg.url || null, service: sg.service || null } : null;
  const real = res.beatTimes?.length ? { beats: res.beatTimes.map((x) => Math.round((t.start + x) * 1000) / 1000), audio: sv.audio || null, semis: res.keyShift || 0 } : {};
  return {
    ...edFromTranscription(res, sax && S.instrument), id: sg?.replaceId || null, title: song?.title || t.title || '', bpm,
    from: { kind: 'servidor', mode: 'solo', origBpm: bpm, fromKey: res.from, toKey: res.to, written: sax ? res.written : null, shift: res.shift, song, start: t.start, len: t.len, ...real },
  };
}

/**
 * Baja del ordenador de casa el trozo de la grabación (la original y sin voz, en el tono de la partitura)
 * y lo guarda en la tablet con la pieza, para tocar encima sin internet. Si falla, la pieza se queda con la base de siempre.
 */
async function srvAudioFetch(e, job) {
  const f = e.from;
  if (!f?.audio || !f.beats?.length || !S.srv) return false;
  if (!e.id) e.id = 'mine-' + db.uid('m');
  const { start, dur } = clipRange(f.beats, e.meter || 4);
  if (job && onSrvScreen(job)) {
    S.tr.fase = 'Preparando la música para tocar encima…';
    const ph = document.getElementById('tr-phase'); if (ph) ph.textContent = S.tr.fase;
  }
  const q = (tipo) => `/api/audio/${encodeURIComponent(f.audio)}?tipo=${tipo}&inicio=${start}&dur=${dur}&semitonos=${f.semis || 0}`;
  try {
    const [mix, inst] = await Promise.all([srvBlob(S.srv, q('mix')), srvBlob(S.srv, q('inst'))]);
    await db.setMeta('pzAudio:' + e.id, { mix: mix.data, inst: inst.data, type: mix.type, start, dur, semis: f.semis || 0 });
    f.clip = { start, dur };
    return true;
  } catch (err) {
    console.warn('audio de la canción:', err.message);
    delete f.clip;
    return false;
  }
}

/** Sola: prueba el trozo donde más se canta (30 s, luego 45 s y entera si es corta) y guarda la primera con melodía clara. */
async function trSrvAuto(notes, base, sg, { open }) {
  const lens = [...new Set([base.len, 45, base.secs <= 60 ? Math.ceil(base.secs) : 0].filter((l) => l > 0 && l <= Math.ceil(base.secs) + 1))];
  for (const len of lens) {
    const t = { ...base, len, start: bestWindow(notes, base.secs, len) };
    const e = srvEd(notes, t, sg);
    if (!e) continue;
    if (!e.id) {
      const mine = (await db.getMeta('myPieces')) || [];
      e.id = mine.find((p) => p.from?.song?.url === sg.url && p.from?.start === t.start)?.id || null; // la misma: se reemplaza
    }
    await srvAudioFetch(e, base.job);
    open = open && onSrvScreen(base.job); // si mientras tanto se fue a otra pantalla, se guarda sin abrirla
    if (open) { srvNotes = null; srvSong = null; S.trSong = null; S.tr = { step: 'pick' }; history.replaceState({ screen: 'repertorio' }, ''); }
    await edSave(e, { open, msg: open ? `✨ ¡Lista! He escrito «${e.title || 'tu canción'}». ¡A tocarla!` : `✨ «${e.title || 'Tu canción'}» ya está en Mis canciones` });
    profe.say('sacar_lista', { prio: 2 });
    return true;
  }
  return false;
}

/** «Sacar la partitura» con el trozo que ha elegido ella: se guarda y se abre (para corregir notas, «Editar»). */
async function trSrvGo() {
  const t = S.tr;
  const sg = S.trSong;
  const e = srvEd(srvNotes, t, sg);
  if (!e) {
    S.tr = { ...t, err: 'En este trozo no he encontrado una melodía clara. Prueba otro trozo, donde se cante más.' };
    render();
    return;
  }
  S.tr = { ...t, step: 'srv', fase: 'Preparando la música para tocar encima…', progreso: 1 };
  render();
  await srvAudioFetch(e, t.job);
  if (S.tr?.job !== t.job) return; // «Cancelar» mientras se preparaba la música
  const open = onSrvScreen(t.job);
  srvNotes = null;
  srvSong = null;
  S.trSong = null;
  S.tr = { step: 'pick' };
  if (open) history.replaceState({ screen: 'repertorio' }, '');
  await edSave(e, { open, msg: open ? `✨ ¡Lista! «${e.title || 'Tu canción'}» con el trozo que has elegido.` : `✨ «${e.title || 'Tu canción'}» ya está en Mis canciones` });
}

/** Recién conectado: sigue con la canción o la búsqueda que esperaban. */
function trAfterPair() {
  const ap = S.afterPair;
  S.afterPair = null;
  if (S.trSong?.url) return trSrvStart();
  if (ap?.q) {
    // vuelve a la búsqueda (atrás, para no duplicar la pantalla en el historial) y la hace en YouTube
    S.repQ = ap.q; S.repWeb = null;
    addEventListener('popstate', () => setTimeout(repWebSearch, 0), { once: true });
    history.back();
    return;
  }
  S.tr = { step: 'pick' };
  render();
}

/** Editor con el resultado de sacar la partitura: con saxo, flauta o guitarra, en sus notas escritas. */
function edFromTranscription(res, inst) {
  const sp = inst && INST[inst === true ? 'saxo' : inst];
  const sax = !!sp;
  const T = sp ? sp.T : 0;
  return {
    sax, inst: sp ? sp.id : null, id: null, meter: res.meter, key: sax ? res.written || keyAfter(res.key, T) : res.key,
    notes: res.notes.map((n) => ({ ...n, midi: n.midi === null ? null : n.midi + T })), dur: 1, dot: false, sel: null,
  };
}

/** Guarda el servidor emparejado (del QR o del código pegado). */
async function srvPair(p) {
  S.srv = { u: p.u, k: p.k };
  await db.setMeta('servidor', S.srv);
}

function trSetSong(sg) {
  S.trSong = sg;
  S.afterPair = null;
  S.tr = { step: 'pick' };
  if (sg?.url && S.srv) { trSrvStart(); return; }
  if (sg?.url) trKeepPending(sg);
  render();
}

/** La canción que espera a que el móvil se conecte (por si se conecta con el QR, que vuelve a abrir la app). */
function trKeepPending(sg) {
  db.setMeta('trPending', sg ? { sg: { url: sg.url, service: sg.service, title: sg.title || '', artist: sg.artist || '' }, t: Date.now() } : null).catch(() => {});
}

after.sacar = () => {
  document.getElementById('tr-song-title')?.addEventListener('input', (ev) => { if (S.trSong) S.trSong.typed = ev.target.value.trim().slice(0, 60); });
  const inp = document.getElementById('tr-input');
  inp?.addEventListener('change', () => { const f = inp.files?.[0]; if (f) trLoadFile(f); });
  const r = document.getElementById('tr-start');
  r?.addEventListener('input', () => { S.tr.start = Number(r.value); document.getElementById('tr-start-lbl').textContent = mmss(S.tr.start); trStopPreview(); });
  r?.addEventListener('change', () => render());
};

function trStopPreview() {
  if (trPrev) { try { trPrev.stop(); } catch { /* ya parado */ } trPrev = null; }
}

function trReady(kind, buf, name) {
  trBuf = buf;
  const dur = buf.duration;
  S.tr = { step: 'trim', kind, name, mode: TR_KIND[kind].mode, start: 0, len: dur <= 46 ? Math.ceil(dur) : 30, err: null };
  render();
}

async function trLoadFile(file) {
  if (file.size > 40 * 1024 * 1024) { S.tr = { step: 'pick', err: 'Ese archivo es muy grande. Prueba con una canción de menos de 40 MB.' }; render(); return; }
  try {
    await ensureAudio();
    // se decodifica ya a 22 050 Hz: es lo que usa el oído de la app y ocupa la mitad de memoria
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const dec = new OAC(1, 1, 22050);
    const bytes = await file.arrayBuffer();
    const buf = await new Promise((res, rej) => { const p = dec.decodeAudioData(bytes, res, rej); if (p && p.then) p.then(res, rej); });
    trReady('archivo', buf, file.name.replace(/\.[^.]+$/, ''));
  } catch {
    S.tr = { step: 'pick', err: 'No he podido abrir ese archivo. Prueba con un mp3 o m4a.' };
    render();
  }
}

async function trStartMic(kind, over = null) {
  try { await ensureAudio(); } catch (e) { S.tr = { step: 'pick', err: e.message }; render(); return; }
  audio.transport?.stop();
  trStopPreview();
  if (!(await ensureMic())) { S.tr = over ? { ...S.tr } : { step: 'pick' }; render(); return; }
  const limit = over ? over.len + 0.5 : 60;
  S.tr = { step: 'mic', kind };
  render();
  if (over) {
    // la canción suena (mejor por auriculares) mientras se graba la voz
    const src = audio.ctx.createBufferSource();
    src.buffer = trBuf;
    src.connect(audio.liveOut);
    src.start(audio.ctx.currentTime + 0.15, over.start, over.len);
    trPrev = src;
  }
  audio.recorder.start();
  const t0 = performance.now();
  trTimer = setInterval(() => {
    const s = (performance.now() - t0) / 1000;
    const tm = document.getElementById('tr-timer');
    if (tm) tm.textContent = mmss(s);
    const lv = document.getElementById('tr-level');
    if (lv) lv.style.width = `${Math.min(100, Math.round(audio.recorder.level().rms * 400))}%`;
    if (s >= limit || S.screen !== 'sacar') trStopMic();
  }, 100);
}

async function trStopMic() {
  clearInterval(trTimer); trTimer = null;
  if (!audio.recorder) return;
  const { data, sampleRate } = await audio.recorder.stop();
  trStopPreview();
  if (S.screen !== 'sacar') return;
  if (data.length < sampleRate * 3) { S.tr = { step: 'pick', err: 'Ha sido muy corto. Graba al menos 5 segundos.' }; render(); return; }
  const buf = audio.ctx.createBuffer(1, data.length, sampleRate);
  buf.copyToChannel(data, 0);
  const kind = S.tr.kind;
  trReady(kind, buf, kind === 'altavoz' ? 'Canción escuchada' : S.trSong ? `Mi voz · ${trSongTitle() || 'tu canción'}` : 'Mi voz');
}

async function trGo() {
  trStopPreview();
  const t = S.tr;
  const job = ++trJob;
  const { data, sr } = monoSlice(trBuf, t.start, t.len);
  S.tr = { ...t, step: 'work', progress: 0, phase: 'Preparando el oído de la app…' };
  render();
  const setP = (p, ph) => {
    S.tr.progress = p;
    S.tr.phase = ph === 'model' ? 'Preparando el oído de la app… (la primera vez descarga 2 MB)' : ph === 'listen' ? `Escuchando la canción… ${Math.round(p * 100)} %` : 'Escribiendo las notas…';
    const b = document.getElementById('tr-prog'); if (b) b.style.width = `${Math.round(p * 100)}%`;
    const ph2 = document.getElementById('tr-phase'); if (ph2) ph2.textContent = S.tr.phase;
  };
  try {
    const raw = await detectNotes(data, sr, { onProgress: setP });
    setP(1, 'write');
    const sax = !!curSpec();
    const res = transcribe(raw, { mode: t.mode, inst: sax ? S.instrument : 'violin' });
    if (S.screen !== 'sacar' || job !== trJob) return;
    if (res.notes.filter((n) => n.midi !== null).length < 4) {
      S.tr = { ...t, step: 'trim', err: 'No he encontrado una melodía clara en este trozo. Prueba con otro trozo, súbele el volumen o cántala.' };
      render();
      return;
    }
    const bpm = Math.max(50, Math.min(140, res.bpm));
    const sg = S.trSong && t.kind !== 'archivo' ? S.trSong : null;
    const song = sg ? { title: trSongTitle(), artist: sg.artist || '', url: sg.url || null, service: sg.service || null } : null;
    S.ed = {
      ...edFromTranscription(res, sax && S.instrument), title: t.kind === 'archivo' ? t.name : song?.title || '', bpm,
      from: { kind: t.kind, mode: t.mode, origBpm: bpm, fromKey: res.from, toKey: res.to, written: sax ? res.written : null, shift: res.shift, song },
    };
    trBuf = null;
    if (sg) S.trSong = null;
    S.tr = { step: 'pick' };
    history.replaceState({ screen: 'repertorio' }, '');
    go('editor');
  } catch (e) {
    if (job !== trJob) return;
    S.tr = { ...t, step: 'trim', err: `No he podido escuchar la canción en este móvil (${e.message}).` };
    render();
  }
}

function trSongTitle() {
  const sg = S.trSong;
  return sg ? (sg.title || sg.typed || '') : '';
}

async function trPreview() {
  if (trPrev) { trStopPreview(); render(); return; }
  await ensureAudio();
  const t = S.tr;
  const s = audio.ctx.createBufferSource();
  s.buffer = trBuf;
  s.connect(audio.liveOut);
  s.start(audio.ctx.currentTime + 0.05, t.start, t.len);
  s.onended = () => { if (trPrev === s) { trPrev = null; if (S.screen === 'sacar') render(); } };
  trPrev = s;
  render();
}

// ============================================================ afinador
// Afinador: dice la nota como se lee en el instrumento (escrita = real + T). El saxo y la flauta, con notas
// de referencia; la guitarra, cuerda a cuerda (la cuerda más cercana a lo que suena y cuánto le falta).
const TUNE_REFS = {
  saxo: [[67, 'Sol'], [69, 'La'], [71, 'Si'], [72, 'Do'], [78, 'Fa♯ agudo']],
  flauta: [[67, 'Sol'], [69, 'La'], [71, 'Si'], [72, 'Do'], [74, 'Re agudo']],
  guitarra: OPEN.slice().reverse().map((m, k) => [m, `${6 - k}ª ${STRING_NAME[5 - k]}`]),
};
const TUNE_TXT = {
  saxo: { title: '🎯 Afinar el saxofón', intro: 'Toca una nota larga, sin vibrato y con el aire de siempre. Te digo qué nota suena en tu saxo y si está alta o baja.', start: 'Toca una nota para empezar 🎷',
    tip: 'Si suena <b>alta</b>, saca un poquito la boquilla del tudel; si suena <b>bajita</b>, métela un poquito. Afina con el saxo ya calentito.' },
  flauta: { title: '🎯 Afinar la flauta', intro: 'Toca una nota larga y suave, sin soplar fuerte. Te digo qué nota suena en tu flauta y si está alta o baja.', start: 'Toca una nota para empezar 🪈',
    tip: 'Si suena <b>alta</b>, saca un poquito la cabeza de la flauta (la parte de arriba); si suena <b>bajita</b>, métela. Soplar más fuerte la sube: sopla siempre igual de suave.' },
  guitarra: { title: '🎯 Afinar la guitarra', intro: 'Toca una cuerda al aire y déjala sonar. Te digo qué cuerda oigo y si hay que subirla o bajarla.', start: 'Toca una cuerda para empezar 🎸',
    tip: 'Para <b>subir</b> una cuerda, gira su clavija poco a poco para tensarla; para <b>bajarla</b>, aflójala. Ve despacio: una cuerda muy tensa se puede romper.' },
};
const WRITTEN = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'];
let tunerRef = 67;
let tunerRaf = null;
/** Dibujo de la nota de referencia: digitación (saxo, flauta) o la cuerda (guitarra). */
function tunerRefCard(id, m) {
  if (id === 'flauta') return recorderCard(m, recSys);
  if (id === 'guitarra') { const k = OPEN.indexOf(m); return `<div class="fing-card"><b>${k + 1}ª cuerda · ${STRING_NAME[k]}</b>${noteSvg({ string: k + 1, fret: 0 })}<small>al aire</small></div>`; }
  return fingeringCard(m);
}
function afinador() {
  const id = tunerInst(), T = TUNE_TXT[id], refs = TUNE_REFS[id];
  if (!refs.some(([m]) => m === tunerRef)) tunerRef = refs[0][0];
  return `${top(T.title)}
  <p class="sub center">${T.intro}</p>
  <div class="card">
    <div class="tuner-note" id="tn">—</div>
    <div class="tuner-needle"><div class="scale"></div><div class="mid"></div><div class="mark" id="tm"></div></div>
    <div class="tuner-labels"><span>⬅ más bajita</span><span>más alta ➡</span></div>
    <div class="status warn" id="th">${T.start}</div>
  </div>
  <div class="label">${id === 'guitarra' ? 'Cuerda de referencia' : 'Nota de referencia'}</div>
  <div class="seg${id === 'guitarra' ? ' seg-6' : ''}">${refs.map(([m, n]) => `<button class="${tunerRef === m ? 'sel' : ''}" data-act="tune-ref" data-id="${m}">${n}</button>`).join('')}</div>
  <button class="btn primary" style="margin-top:12px" data-act="ref-tone"><span class="ico">🔔</span> Escuchar ${id === 'guitarra' ? 'la cuerda' : 'la nota'}</button>
  <div class="tuner-fing">${tunerRefCard(id, tunerRef)}</div>
  <p class="sub center" style="margin-top:12px">${T.tip}</p>`;
}
/** Consejo según los cents medidos (estables) respecto a la nota más cercana. */
function saxTunerHint(cents, id = 'saxo') {
  if (id === 'guitarra') {
    if (Math.abs(cents) <= 6) return { ok: true, text: '¡Afinada! Esta cuerda está perfecta 🎸' };
    if (cents < -30) return { text: 'Suena bajita: tensa la clavija (súbela) poco a poco' };
    if (cents < 0) return { text: 'Un poquito bajita: tensa la clavija una pizca' };
    if (cents > 30) return { text: 'Suena alta: afloja la clavija (bájala) poco a poco' };
    return { text: 'Un poquito alta: afloja la clavija una pizca' };
  }
  if (id === 'flauta') {
    if (Math.abs(cents) <= 10) return { ok: true, text: '¡Afinada! Así está perfecto 🪈' };
    if (cents < 0) return { text: cents < -30 ? 'Suena bajita: mete un poco la cabeza de la flauta' : 'Un poquito bajita: mete la cabeza una pizca' };
    return { text: cents > 30 ? 'Suena alta: saca un poco la cabeza o sopla más suave' : 'Un poquito alta: sopla un poco más suave' };
  }
  if (Math.abs(cents) <= 8) return { ok: true, text: '¡Afinado! Así está perfecto 🎷' };
  if (cents < -30) return { text: 'Suena bajita: mete la boquilla un poco en el tudel' };
  if (cents < 0) return { text: 'Un poquito bajita: mete la boquilla una pizca' };
  if (cents > 30) return { text: 'Suena alta: saca la boquilla un poco del tudel' };
  return { text: 'Un poquito alta: saca la boquilla una pizca' };
}
/** La frase de la profe para lo que marca el afinador. */
function tunerVoice(cents, id) {
  if (saxTunerHint(cents, id).ok) return 'afin_ok';
  if (id === 'saxo' || !['flauta', 'guitarra'].includes(id)) return cents < -30 ? 'afin_baja_saxo' : cents < 0 ? 'afin_pocobaja_saxo' : cents > 30 ? 'afin_alta_saxo' : 'afin_pocoalta_saxo';
  return `afin_${cents < 0 ? 'baja' : 'alta'}_${id}`;
}
after.afinador = async () => {
  if (!(await ensureMic())) { S.screen = S.tunerFrom; render(); return; }
  const tuner = new StableTuner();
  const buf = new Float32Array(4096);
  const an = audio.ctx.createAnalyser();
  an.fftSize = 4096;
  audio.recorder.source.connect(an);
  let lastNote = null, lastSaid = '', saidAt = 0, wasTalking = false;
  const loop = () => {
    if (S.screen !== 'afinador') { an.disconnect(); return; }
    if (profe.speaking()) { wasTalking = true; tunerRaf = requestAnimationFrame(loop); return; }
    if (wasTalking) { wasTalking = false; tuner.reset(); }
    an.getFloatTimeDomainData(buf);
    const id = tunerInst(), sp = INST[id];
    const r = yin(buf, audio.ctx.sampleRate, { fmin: id === 'guitarra' ? 70 : sp.fmin, fmax: id === 'flauta' ? 2600 : 1100, threshold: 0.12 });
    const mark = document.getElementById('tm'), hint = document.getElementById('th'), name = document.getElementById('tn');
    if (r && r.clarity > 0.85 && mark) {
      const real = 69 + 12 * Math.log2(r.freq / 440);
      let near = Math.round(real);
      let label = null;
      if (id === 'guitarra') {
        // la cuerda más cercana (aunque esté muy desafinada): cents respecto a esa cuerda
        const strings = OPEN.map((m) => m - sp.T);
        const k = strings.reduce((b, m, j) => (Math.abs(real - m) < Math.abs(real - strings[b]) ? j : b), 0);
        if (Math.abs(real - strings[k]) <= 3) { near = strings[k]; label = `${k + 1}ª · ${STRING_NAME[k]}`; }
      }
      const cents = (real - near) * 100;
      const written = near + sp.T;
      if (written !== lastNote) { tuner.reset(); lastNote = written; }
      name.textContent = label || WRITTEN[((written % 12) + 12) % 12];
      mark.style.left = 50 + Math.max(-48, Math.min(48, cents)) + '%';
      const stable = tuner.push(cents, audio.ctx.currentTime);
      if (stable !== null) {
        const h = saxTunerHint(stable, id); hint.className = 'status ' + (h.ok ? 'ok' : 'warn'); hint.textContent = h.text;
        const v = tunerVoice(stable, id), t = performance.now();
        if (v !== lastSaid || (!h.ok && t - saidAt > 9000)) { profe.say(v, { gap: 2500 }).then((ok) => { if (ok) { lastSaid = v; saidAt = performance.now(); } }); }
      }
      else { hint.className = 'status warn'; hint.textContent = id === 'guitarra' ? 'Deja sonar la cuerda, te estoy escuchando… 🎸' : `Sigue soplando, te estoy escuchando… ${INST_TXT[id].emoji}`; }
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
    <button class="btn ${hasAudio ? 'quiet' : 'rec'}" data-act="song-rec" data-id="saxo"><span class="ico">🎷</span>Saxofón</button>
    <button class="btn ${hasAudio ? 'quiet' : 'rec'}" data-act="song-rec" data-id="flauta"><span class="ico">🪈</span>Flauta dulce</button>
    <button class="btn ${hasAudio ? 'quiet' : 'rec'}" data-act="song-rec" data-id="guitarra"><span class="ico">🎸</span>Guitarra</button>
    <button class="btn ${hasAudio ? 'quiet' : 'rec'}" data-act="song-rec" data-id="voz"><span class="ico">🎤</span>Cantar</button>
    <button class="btn ${hasAudio ? 'quiet' : 'rec'}" data-act="song-rec" data-id="piano"><span class="ico">🎹</span>Piano</button>
    <button class="btn ${hasAudio ? 'quiet' : 'rec'}" data-act="song-rec" data-id="teclado"><span class="ico">📱</span>Piano en el móvil</button>
  </div>
  ${layers}
  ${song.tracks.length ? `<div class="label">Tus pistas</div>${song.tracks.map(trackHtml).join('')}` : `<p class="sub center" style="margin-top:14px">Aún no hay grabaciones. ¡Toca un botón rojo para grabar!</p>`}
  ${song.noBase && song.tracks.some((t) => ['saxo', 'flauta', 'violin', 'voz'].includes(t.kind) && t.takes.length) ? `<button class="btn ok" style="margin-top:14px" data-act="accompany"><span class="ico">🪄</span> Acompaña mi melodía</button>` : ''}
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
  const firstBar = audio.transport.start({ ...opts, endBar, ending: false, countIn: COUNT_IN, metronome: metro });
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
  const t = song.tracks.find((x) => ['saxo', 'flauta', 'violin', 'voz'].includes(x.kind) && x.takes.length && !x.muted);
  const k = activeTake(t);
  const a = await db.getAudio(t.useEnhanced && k.enhancedId ? k.enhancedId : k.audioId);
  const m = modal(`<div class="big-ico">🪄</div><h2 class="center">Escuchando tu melodía…</h2>`, { dismissable: false });
  await sleep(50);
  const notes = melodyNotes(a.data, a.sr, t.kind === 'flauta' ? { fmin: 480, fmax: 2600 } : {}).map((n) => ({ ...n, t: n.t + k.startSec }));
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
  <p class="sub songs-note">💾 Se guardan solo en este móvil. Para tener una copia, ábrela y toca «Descargar mi canción».</p>`;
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
      <button class="btn quiet" data-profe>${profe.on ? '🔇 Apagar la voz de la profe' : '🗣️ Encender la voz de la profe'}</button>
      <button class="btn quiet" data-corchi>${corchi.on ? '🙉 Que Corchi no escuche' : '👂 Que Corchi escuche («Corchi, ¿cómo afino?»)'}</button>
      <p class="sub" style="font-size:14px">Corchi escucha solo en los menús, con la profe encendida y con permiso de micrófono; reconoce la voz dentro de la tablet (no sale de ella). Estado: ${{ off: 'sin escuchar', cargando: 'preparándose (la primera vez descarga 40 MB)', escucha: 'escuchando', atento: 'atenta', error: 'no ha podido arrancar' }[corchi.state] || corchi.state}.</p>
      ${corchiLogHtml()}
      <a class="btn quiet" href="creditos.html" target="_blank" rel="noopener">📜 Sonidos, licencias y créditos</a>
      <button class="btn primary" data-close>Cerrar</button>
    </div>`);
  m.el.querySelector('[data-close]').onclick = () => m.close();
  m.el.querySelector('[data-sync]').onclick = async () => { if (!(await ensureMic())) return; const l = await measureSync(); toast(l ? `Sincronía medida: ${(l * 1000).toFixed(0)} ms` : 'No se oyeron los toques (¿auriculares puestos?). Se usa la estimación.', 4000); m.close(); };
  m.el.querySelector('[data-profe]').onclick = () => { profe.setOn(!profe.on); m.close(); render(); if (profe.on) profe.say('voz_activada', { prio: 3 }); corchi.update(); };
  m.el.querySelector('[data-corchi]').onclick = () => { corchi.setOn(!corchi.on); m.close(); render(); };
  const cb = m.el.querySelector('[data-corchi-borrar]');
  if (cb) cb.onclick = async () => { await corchi.borrarLog(); cb.closest('details')?.remove(); };
  m.el.querySelector('[data-mic]').onclick = async () => { m.close(); if (await ensureMic()) { await micTest({}); S.micChecked = true; } };
}
const fmt = (v) => (v === undefined ? 'no informado' : v ? 'SÍ' : 'no');

// ============================================================ la profe
// Qué explica en cada pantalla (la primera vez sola; luego, con el botón 🗣️)
const PROFE_GUIA = { home: 'guia_home', repertorio: 'guia_repertorio', sacar: 'guia_sacar', pieza: 'guia_pieza', atril: 'guia_atril', afinador: 'guia_afinador', bases: 'guia_bases', ensayo: 'guia_ensayo', editor: 'guia_editor', canciones: 'guia_canciones' };
const CONSEJOS = {
  saxo: ['c_saxo_resp', 'c_saxo_emb', 'c_saxo_morder', 'c_saxo_lengua', 'c_saxo_postura', 'c_saxo_dedos', 'c_saxo_octava', 'c_saxo_grave', 'c_saxo_cana', 'c_saxo_limpiar', 'c_saxo_largas'],
  flauta: ['c_flauta_soplo', 'c_flauta_yemas', 'c_flauta_pulgar', 'c_flauta_lengua', 'c_flauta_manos'],
  guitarra: ['c_guit_traste', 'c_guit_pulgar', 'c_guit_derecha', 'c_guit_unas', 'c_guit_afinar'],
  todos: ['c_estudio_poco', 'c_estudio_lento', 'c_estudio_cantar', 'c_estudio_escuchar', 'c_estudio_trozos', 'c_estudio_pulso', 'c_estudio_grabarse', 'c_estudio_descanso'],
};
let profeSeen = null;
let profeTipAt = 0;
async function profeSeenGet() { return profeSeen || (profeSeen = (await db.getMeta('profeVisto').catch(() => null)) || { screens: {} }); }
function profeSeenSave() { db.setMeta('profeVisto', profeSeen).catch(() => {}); }

/** Al entrar en una pantalla: la primera vez la explica; en la partitura, de vez en cuando, un consejo. */
async function profeScreen(screen) {
  if (!profe.on) return;
  const seen = await profeSeenGet();
  if (S.screen !== screen) return;
  if (screen === 'home' && !seen.hola && !S.kid.name) return; // la portada la explica al presentarse, cuando escriba su nombre
  const g = PROFE_GUIA[screen];
  if (g && !seen.screens[screen]) {
    seen.screens[screen] = Date.now(); profeSeenSave();
    profe.say(g, { queue: true, early: true, ok: () => S.screen === screen });
    return;
  }
  if (screen === 'pieza' && Date.now() - profeTipAt > 6 * 60e3) {
    const inst = CONSEJOS[S.instrument] ? S.instrument : null;
    const pool = [...(inst ? CONSEJOS[inst] : []), ...CONSEJOS.todos];
    profe.say(pool, { queue: true, gap: 1500, ok: () => S.screen === 'pieza' }).then((ok) => { if (ok) profeTipAt = Date.now(); });
  }
}

/** Saludo al abrir la app: la primera vez se presenta; luego según la hora o si hacía días que no venía. */
async function profeGreet() {
  if (!profe.on || S.screen !== 'home') return;
  const seen = await profeSeenGet();
  const last = seen.last || 0, t = Date.now();
  seen.last = t;
  let id;
  if (!seen.hola && !S.kid.name) return; // sin nombre todavía: se presenta cuando lo escriba (profePresent)
  if (!seen.hola) { id = 'hola_primera'; seen.hola = t; }
  else if (t - last > 3 * 86400e3) id = 'hola_vuelta';
  else if (new Date(last).toDateString() === new Date(t).toDateString() && t - last > 20 * 60e3 && Math.random() < 0.5) id = 'hola_seguido';
  else id = greetingId();
  profeSeenSave();
  profe.say(id, { prio: 2, early: true });
  if (!seen.screens.home) { seen.screens.home = t; profeSeenSave(); profe.say('guia_home', { queue: true, ok: () => S.screen === 'home' }); }
}

/** Al escribir un nombre nuevo, la profe se presenta llamándola por él y explica la portada. */
async function profePresent() {
  if (!profe.on) return;
  const seen = await profeSeenGet();
  const t = Date.now();
  seen.hola = t; seen.last = t; seen.screens.home = t; profeSeenSave();
  profe.pending = null; profe.next = null; // nada guardado de antes puede sonar a la vez
  profe.stop();
  profe.say('hola_primera', { prio: 3 });
  if (S.screen === 'home') profe.say('guia_home', { queue: true, ok: () => S.screen === 'home' });
}
/** Guarda el nombre; si es otro distinto del que había, la profe se presenta. */
function kidNameSet(v) {
  const norm = (x) => String(x || '').trim().toLowerCase();
  const changed = !!norm(v) && norm(v) !== norm(S.kid.name);
  kidSave({ name: v });
  if (changed) profePresent();
}

// ============================================================ Corchi (la profe que escucha)
let profeLastFin = null; // lo que dijo al acabar la última canción
const CORCHI_MENUS = ['home', 'repertorio', 'pieza', 'canciones', 'instrumento', 'bases'];
// Qué botón señala cada respuesta y adónde la lleva si dice «vamos»
const CORCHI_IR = {
  afinar: { sel: '[data-act="go-afinador"]', act: 'go-afinador' },
  ensayar: { sel: '[data-act="go-ensayar"]', act: 'go-ensayar' },
  grabar: { sel: '[data-act="go-ensayar"]', act: 'go-ensayar' },
  canciones: { sel: '.tile[data-act="go-repertorio"]', act: 'go-repertorio' },
  crear: { sel: '[data-act="go-crear"]', act: 'go-crear' },
  mias: { sel: '[data-act="go-canciones"]', act: 'go-canciones' },
  buscar: { sel: '[data-act="go-buscar"], #rep-q', act: 'go-buscar' },
  sacar: { sel: '[data-act="go-buscar"], #rep-q, [data-act="go-sacar"]', act: 'go-buscar' },
  facil: { sel: '[data-act="pz-ver"][data-id="facil"]' },
  atril: { sel: '[data-act="atril"]' },
};
let corchiIr = null; // { act | el, hasta }
let recMod = null;
async function corchiCanListen() {
  if (!profe.on || !CORCHI_MENUS.includes(S.screen) || liveRec) return false;
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return false; // tras el primer toque
  recMod ||= await import('./audio/recorder.js');
  return (await recMod.Recorder.permissionState()) === 'granted'; // nunca pide el permiso por su cuenta
}
/** Pone a brillar los botones que hay que pulsar (los que se ven en esta pantalla). */
function corchiSenala(sel) {
  const els = [...document.querySelectorAll(sel)].filter((e) => e.offsetParent);
  els.forEach((e) => { e.classList.remove('corchi-mira'); void e.offsetWidth; e.classList.add('corchi-mira'); });
  els[0]?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  setTimeout(() => els.forEach((e) => e.classList.remove('corchi-mira')), 9000);
  return els[0] || null;
}
function corchiRun(t) {
  if (t.act) return A[t.act]?.();
  if (t.el?.isConnected) t.el.click();
}
/** Lo que hace Corchi con cada cosa que entiende. Devuelve la promesa de lo que dice. */
async function corchiDo(intent) {
  const say = (id) => profe.say(id, { prio: 3 });
  const ir = corchiIr && performance.now() < corchiIr.hasta ? corchiIr : null;
  corchiIr = null;
  switch (intent) {
    case 'callar': profe.stop(); return say('corchi_vale');
    case 'repetir': { const last = profe.recent.find((id) => !/^corchi_/.test(id)); return say(last || 'corchi_no_entiendo'); }
    case 'llamada': return say('corchi_llamada');
    case 'hola': return say('corchi_hola');
    case 'gracias': return say('corchi_gracias');
    case 'ayuda': return say('corchi_ayuda');
    case 'no_entiendo': return say('corchi_no_entiendo');
    case 'comolohice': {
      if (!profeLastFin?.length) return say('corchi_nohice');
      for (const id of profeLastFin) await say(id);
      return true;
    }
    case 'inicio': if (S.screen !== 'home') go('home'); return say('corchi_vamos');
    case 'llevame': {
      if (!ir) return say('corchi_no_entiendo');
      corchiRun(ir);
      return say('corchi_vamos');
    }
    default: {
      const t = CORCHI_IR[intent];
      const el = t ? corchiSenala(t.sel) : null;
      if (t && (t.act || el)) corchiIr = { act: t.act, el, hasta: performance.now() + 25000 };
      return say('r_' + intent);
    }
  }
}
// Qué entendió, dicho para un adulto (lista de «Para mayores»)
const CORCHI_QUE = {
  callar: 'que se calle', repetir: 'que repita', gracias: 'gracias', comolohice: 'cómo le ha salido', afinar: 'afinar',
  grabar: 'grabarse', sacar: 'sacar una partitura', buscar: 'buscar una canción', crear: 'crear una canción', mias: 'sus canciones',
  facil: 'versión más fácil', lento: 'más despacio', atril: 'el atril', digitacion: 'notas y dedos', ensayar: 'ensayar con bases',
  inicio: 'volver al inicio', canciones: 'tocar canciones', llevame: '«vamos» (ir allí)', ayuda: 'qué sabe hacer', hola: 'saludo',
  llamada: 'solo la llamó', no_entiendo: '❓ no lo entendió',
};
/** Lo que le han dicho a Corchi y qué entendió: para ver si se entiende bien con su voz. */
function corchiLogHtml() {
  const log = corchi.log || [];
  if (!log.length) return '';
  const ok = log.filter((e) => e.intent !== 'no_entiendo').length;
  const hora = (t) => new Date(t).toLocaleString('es-ES', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
  const dicho = (x) => esc(String(x || '').replace(/\bcorchos?\b/g, 'Corchi').replace(/\[unk\]/g, '…'));
  const filas = log.slice(-15).reverse().map((e) => `<li${e.intent === 'no_entiendo' ? ' class="no"' : ''}><small>${hora(e.t)}</small> «${dicho(e.texto)}» → ${CORCHI_QUE[e.intent] || esc(e.intent)}</li>`).join('');
  return `<details class="corchi-log"><summary>Lo que le han dicho a Corchi: ${log.length} ${log.length === 1 ? 'vez' : 'veces'}, entendió ${ok}</summary>
    <p class="sub">«…» son palabras que Corchi no conoce. Si a menudo no entiende algo, la lista sirve para ajustarla a su voz. Se guarda solo en esta tablet.</p>
    <ul>${filas}</ul><button class="btn quiet" data-corchi-borrar>Borrar la lista</button></details>`;
}
function corchiStateUi(st) {
  const b = document.querySelector('.profe-fab');
  if (b) b.dataset.corchi = corchi.on ? st : 'off';
}

/** Trae del ordenador de casa las frases que dicen su nombre (si las tiene preparadas). */
async function profeSync() {
  if (!S.srv) return null;
  return profe.syncNamed((p) => srvCall(S.srv, p), (p) => srvBlob(S.srv, p));
}

// ============================================================ acciones
const A = {
  'profe-help': () => { const g = PROFE_GUIA[S.screen]; if (g) profe.say(g, { prio: 3 }); },
  'profe-toggle': () => { profe.setOn(!profe.on); render(); if (profe.on) profe.say('voz_activada', { prio: 3 }); corchi.update(); },
  back: () => history.back(),
  'go-ensayar': () => { S.mode = 'ensayar'; S.piece = null; S.custom = null; ensureAudio().catch(() => {}); go('instrumento'); },
  'go-crear': () => { S.mode = 'crear'; S.piece = null; S.custom = null; S.styleId = null; ensureAudio().catch(() => {}); go('bases'); },
  'go-repertorio': () => { ensureAudio().catch(() => {}); go('repertorio'); },
  'rep-cat': (el) => {
    const x = document.querySelector('.cat-chips')?.scrollLeft || 0; // que la fila de categorías no salte al principio
    S.repCat = el.dataset.id; render();
    const c = document.querySelector('.cat-chips'); if (c) c.scrollLeft = x;
  },
  'go-buscar': () => {
    ensureAudio().catch(() => {});
    S.repQ = ''; S.repWeb = null;
    go('repertorio');
    document.getElementById('rep-q')?.focus();
  },
  'rep-clear': () => { S.repQ = ''; S.repWeb = null; const i = document.getElementById('rep-q'); if (i) { i.value = ''; i.focus(); } repRefresh(); },
  'rep-web': () => {
    if (S.srv) return repWebSearch();
    S.afterPair = { q: S.repQ.trim() };
    S.trSong = null;
    S.tr = { step: 'pick', pair: true };
    go('sacar');
  },
  'rep-web-pick': (el) => {
    const r = S.repWeb?.items?.find((x) => x.id === el.dataset.id);
    if (!r || !S.srv) return;
    const have = havePiece(ytUrl(r.id));
    // ya la tiene: se abre; si es de antes (sin la grabación para tocar encima), se vuelve a sacar en su lugar
    if (have && have.from?.clip) { toast('¡Esta ya la tienes! 🎷'); return openPiece(have); }
    // el catálogo de YouTube Music ya trae el nombre y el artista limpios; de un vídeo suelto se arreglan
    const tt = r.fuente === 'ytmusic' ? { title: r.titulo, artist: r.artista || '' } : tidyTitle(r.titulo, (r.canal || '').replace(/VEVO$|\s*-\s*Topic$/i, ''));
    S.trSong = { url: ytUrl(r.id), service: 'youtube', title: tt.title, artist: tt.artist, cover: safeCover(r.portada) ? r.portada : '', ...(have ? { replaceId: have.id } : {}) };
    S.tr = { step: 'pick' };
    go('sacar');
    return trSrvStart();
  },
  'open-piece': (el) => openPiece(findPiece(el.dataset.id)),
  'pz-inst': (el) => { S.instrument = el.dataset.id; S.p.take = null; applyPieceInstrument(); setPieceStyle(); restartPractice(); },
  'pz-ver': (el) => { setPieceVer(el.dataset.id); S.p.take = null; S.p.sel = null; applyPieceInstrument(); setPieceStyle(); restartPractice(); },
  'pz-base': (el) => { S.p.base = el.dataset.id; setPieceStyle(); restartPractice(); },
  'pz-guide': () => { S.p.guide = !S.p.guide; liveArr(); rerenderPractice(); },
  'pz-all': () => { S.p.sel = null; restartPractice(); },
  'sc-opt': (el) => { const k = el.dataset.id; S.scoreOpts[k] = !S.scoreOpts[k]; if (k === 'big') S.p.sel = null; rerenderPractice(); },
  'pz-edit': () => { const pc = S.pieceOrig, sp = curSpec(), sax = !!sp, T = sp ? sp.T : 0; S.ed = { sax, inst: sp ? sp.id : null, id: pc.id, title: pc.title, meter: Number(pc.meter[0]), key: sax ? keyAfter(pc.key, T) : pc.key, bpm: pc.bpm, notes: pc.notes.map((n) => ({ ...n, midi: n.midi === null ? null : n.midi + T })), dur: 1, dot: false, sel: null, from: pc.from || null }; go('editor'); },
  'ed-new': () => { const sax = !!curSpec(); S.ed = { sax, inst: sax ? S.instrument : null, id: null, title: '', meter: 4, key: sax ? 'C' : 'D', bpm: 90, notes: [], dur: 1, dot: false, sel: null, from: null }; go('editor'); },
  'ed-dur': (el) => {
    const d = Number(el.dataset.id), e = S.ed;
    if (e.sel !== null && e.sel !== undefined && e.notes[e.sel]) { edSetSel({ d: DOTTED(e.notes[e.sel].d) ? d * 1.5 : d }); return; }
    e.dur = d; edRefreshTools();
  },
  'ed-dot': () => {
    const e = S.ed;
    if (e.sel !== null && e.sel !== undefined && e.notes[e.sel]) { const d = e.notes[e.sel].d; edSetSel({ d: DOTTED(d) ? d / 1.5 : d * 1.5 }); return; }
    e.dot = !e.dot; edRefreshTools();
  },
  'ed-rest': () => edAdd(null),
  'ed-undo': () => { S.ed.notes = S.ed.notes.slice(0, -1); edRefreshScore(); },
  'ed-prev': () => edSelect(S.ed.sel - 1),
  'ed-next': () => edSelect(S.ed.sel + 1),
  'ed-done': () => { S.ed.sel = null; edRefreshTools(); edRefreshScore(); },
  'ed-remove': () => { const e = S.ed; e.notes = e.notes.filter((_, i) => i !== e.sel); e.sel = e.notes.length ? Math.min(e.sel, e.notes.length - 1) : null; edRefreshTools(); edRefreshScore(); },
  'ed-insert': () => { const e = S.ed; const n = e.notes[e.sel]; e.notes = [...e.notes.slice(0, e.sel + 1), { midi: n.midi, d: n.d }, ...e.notes.slice(e.sel + 1)]; edSelect(e.sel + 1); },
  'ed-shift': (el) => edShift(Number(el.dataset.id)),
  'go-sacar': () => { ensureAudio().catch(() => {}); S.afterPair = null; S.tr = { step: 'pick' }; go('sacar'); },
  'tr-start': (el) => trStartMic(el.dataset.id),
  'tr-file': () => document.getElementById('tr-input')?.click(),
  'tr-stop': () => trStopMic(),
  'tr-len': (el) => { S.tr.len = Number(el.dataset.id); trStopPreview(); render(); },
  'tr-mode': (el) => { S.tr.mode = el.dataset.id; render(); },
  'tr-preview': () => trPreview(),
  'tr-reset': () => { trStopPreview(); trBuf = null; srvJob++; S.tr = { step: 'pick' }; render(); },
  'go-home': () => go('home'),
  'pz-upgrade': () => {
    // una canción sacada antes de poder tocar encima de la grabación: se vuelve a sacar y la sustituye
    const pc = S.pieceOrig, f = pc?.from;
    if (!f?.song?.url || !S.srv) return;
    S.trSong = { ...f.song, replaceId: pc.id };
    S.tr = { step: 'pick' };
    go('sacar');
    trSrvStart();
  },
  'pz-retrim': () => {
    const pc = S.pieceOrig, f = pc?.from;
    if (!f?.song?.url || !S.srv) return;
    S.trSong = { ...f.song, replaceId: pc.id, retrim: { start: f.start || 0, len: f.len || 30 } };
    S.tr = { step: 'pick' };
    go('sacar');
    trSrvStart();
  },
  'tr-paste': () => {
    // se pide el portapapeles dentro del toque (Safari lo exige); si no se puede, queda la casilla para pegar a mano
    const read = navigator.clipboard?.readText ? navigator.clipboard.readText().catch(() => '') : Promise.resolve('');
    S.tr = { step: 'pick', paste: true };
    render();
    return read.then((txt) => {
      const sg = txt && parseShared({ text: txt });
      if (sg?.url) { trSetSong(sg); return; }
      const i = document.getElementById('tr-link');
      if (i) { if (txt) i.value = txt.slice(0, 500); i.focus(); }
    });
  },
  'tr-link-use': () => {
    const v = document.getElementById('tr-link')?.value || '';
    const sg = parseShared({ text: v });
    if (!sg?.url) { S.tr = { step: 'pick', paste: true, err: 'Ese enlace no es de Spotify ni de YouTube. En la canción toca Compartir → Copiar enlace y pégalo aquí.' }; render(); return; }
    trSetSong(sg);
  },
  'tr-song-clear': () => { S.trSong = null; trKeepPending(null); S.tr = { step: 'pick' }; render(); },
  'tr-srv': () => trSrvStart(),
  'tr-srv-go': () => trSrvGo(),
  'tr-pair': () => { S.tr = { step: 'pick', pair: true }; render(); document.querySelector('.tr-pair-card')?.scrollIntoView({ block: 'center' }); },
  'tr-pair-use': async () => {
    const p = decodePair(document.getElementById('tr-pair-code')?.value);
    if (!p) { S.tr = { step: 'pick', pair: true, err: 'Ese código no vale. Cópialo otra vez de la página «Emparejar» del ordenador.' }; render(); return; }
    await srvPair(p);
    toast('🏠 Conectado con el ordenador de casa');
    return trAfterPair();
  },
  'tr-unpair': async () => {
    if (!(await confirmBox({ icon: '🏠', title: '¿Desconectar del ordenador de casa?', text: 'Para volver a conectar hará falta el código del ordenador.', yes: 'Desconectar', no: 'No' }))) return;
    S.srv = null;
    await db.setMeta('servidor', null);
    render();
  },
  'tr-go': () => trGo(),
  'tr-over': () => trStartMic('encima', { start: S.tr.start, len: S.tr.len }),
  'ed-meter': (el) => { S.ed.meter = Number(el.dataset.id); edRefreshTools(); edRefreshScore(); },
  'ed-key': (el) => { S.ed.key = el.dataset.id; edRefreshTools(); edRefreshScore(); edHints(); },
  'ed-bpm': (el) => { S.ed.bpm = Number(el.dataset.id); edRefreshTools(); },
  'ed-play': edPlay,
  'ed-save': edSave,
  'ed-del': edDelete,
  'go-canciones': () => go('canciones'),
  adults,
  'pick-inst': (el) => { S.instrument = el.dataset.id; S.styleId = null; S.piece = null; S.custom = null; go('bases'); },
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
  'go-afinador': () => { audio.transport?.stop(); S.tunerFrom = ['pieza', 'home'].includes(S.screen) ? S.screen : 'ensayo'; go('afinador'); },
  atril: () => { AT.state = 'ready'; AT.mode = null; S.p.sel = null; document.documentElement.requestFullscreen?.().catch(() => {}); go('atril'); },
  'atril-go': (el) => atrilStart(el.dataset.id),
  'atril-stop': () => { atrilStop(); AT.state = 'ready'; atrilUi(); },
  'atril-again': () => atrilStart(AT.mode || 'espera'),
  'atril-exit': () => { atrilStop(true); if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); history.back(); },
  'atril-tempo': (el) => { S.p.tempo = el.dataset.id; atrilUi(); },
  'atril-ver': (el) => { if (AT.state === 'play') return; setPieceVer(el.dataset.id); applyPieceInstrument(); setPieceStyle(); render(); },
  'atril-src': (el) => { S.p.src = el.dataset.id; atrilUi(); },
  'atril-opt': (el) => { if (AT.state === 'play') return; S.scoreOpts[el.dataset.id] = !S.scoreOpts[el.dataset.id]; render(); },
  'atril-size': () => { if (AT.state === 'play') return; AT.size = (AT.size + 1) % 3; render(); },
  'hello-ok': () => { const v = (document.getElementById('hello-name')?.value || '').trim().slice(0, 20); if (!v) { document.getElementById('hello-name')?.focus(); return; } kidNameSet(v); toast(`¡Encantada, ${v}! 🎶`); render(); },
  'hello-edit': async () => { const v = await askText({ title: '¿Cómo te llamas?', value: S.kid.name, placeholder: 'Tu nombre', ok: '¡Listo!', icon: '👋' }); if (v === null || v === undefined) return; kidNameSet(String(v).trim().slice(0, 20)); render(); },
  'tune-ref': (el) => { tunerRef = Number(el.dataset.id); document.querySelectorAll('[data-act=tune-ref]').forEach((b) => b.classList.toggle('sel', b === el)); const f = document.querySelector('.tuner-fing'); if (f) f.innerHTML = tunerRefCard(tunerInst(), tunerRef); },
  'ref-tone': async () => {
    const id = tunerInst(), sp = INST[id], real = tunerRef - sp.T, inst = instSample(id, real);
    await ensureAudio(); await audio.bank.load(audio.ctx, [inst]);
    audio.bank.play(audio.ctx, audio.liveOut, inst, real, audio.ctx.currentTime + 0.02, 2.2, 0.75, { release: 0.4 });
  },
  'rec-sys': (el) => { recSys = el.dataset.id === 'alemana' ? 'alemana' : 'barroca'; try { localStorage.setItem('mpc.flauta', recSys); } catch { /* sin guardar */ } rerenderPractice(); },
  'kb-up': () => { S.kbLo = Math.min(72, S.kbLo + 12); remountKb(); },
  'kb-down': () => { S.kbLo = Math.max(48, S.kbLo - 12); remountKb(); },
  'kb-hints': () => { S.hints = !S.hints; if (S.screen === 'editor') { edHints(); return; } if (S.screen === 'pieza') { toast(S.hints ? 'Nota que toca: encendida 💡' : 'Nota que toca: apagada'); if (!S.hints) kb?.setHints(null); return; } const st = S.screen === 'cancion' ? songStyle(S.song) : practiceStyle(); updateHints(st, null, S.song?.arr?.chords); toast(S.hints ? 'Notas que encajan: encendidas 💡' : 'Notas que encajan: apagadas'); },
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
  if (S.screen === 'editor') { mountEdKb(); return; }
  const el = document.getElementById('kb');
  if (!el) return;
  el.dataset.lo = S.kbLo;
  const st = S.screen === 'cancion' ? songStyle(S.song) : practiceStyle();
  mountKb(st);
}

async function changeBase() {
  const d = modal(`<h2 class="center">Probar otra base</h2><p class="center sub">Tus grabaciones se quedan; cambia el acompañamiento.</p>
    <div class="choices">${STYLES.filter((s) => (S.song.custom?.bases ? S.song.custom.bases.includes(s.id) : s.meter === S.song.meter)).map((s) => `<button class="choice base-card" style="--c:${s.color}" data-s="${s.id}"><span class="ico">${s.emoji}</span>${s.name}<small>${s.desc}</small></button>`).join('')}</div>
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
    tap(el);
    Promise.resolve(f(el, e)).catch((err) => {
      if (err.code === 'noaudio') { S.loading = null; modal(`<div class="big-ico">🔇</div><h2 class="center">Aquí no puede sonar</h2><p class="center">${esc(err.message)}</p>`); return; }
      console.error(err); toast('Ups: ' + err.message, 4000);
    });
  }
});
/** Respuesta al tocar: un toque de vibración (Android; iPhone no lo permite) y un destello en el botón. */
function tap(el) {
  if (S.haptics !== false && navigator.vibrate) { try { navigator.vibrate(8); } catch { /* sin vibración */ } }
  el.classList.remove('tapped'); void el.offsetWidth; el.classList.add('tapped');
  setTimeout(() => el.classList.remove('tapped'), 400);
}
// Safari solo aplica :active si la página escucha toques
document.addEventListener('touchstart', () => {}, { passive: true });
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
    const t = addTrack(song, ex.kind || 'violin');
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

/** App instalada o tablet: guarda en segundo plano todos los sonidos (unos 27 MB) para tocar sin internet.
 *  Van a una caché propia que no se borra al publicar versiones nuevas. */
const SOUND_CACHE = 'mpc-sonidos-1';
async function warmOffline(force = false) {
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (!force && (!(installed || IS_TABLET) || navigator.webdriver)) return { skipped: true };
  if (!('caches' in window) || !navigator.onLine) return { skipped: true };
  const man = await (await fetch('samples/manifest.json')).json();
  const files = new Set(Object.values(man.perc || {}));
  for (const inst of Object.values(man.instruments || {})) for (const l of Object.values(inst.layers || {})) for (const s of l) files.add(s.file);
  const cache = await caches.open(SOUND_CACHE);
  const todo = [];
  for (const f of files) if (!(await caches.match('samples/' + f))) todo.push('samples/' + f);
  // la voz de la profe (unos pocos MB): también sin internet
  for (const id of Object.keys(profe.dur || {})) { const u = profe.url(id); if (!(await caches.match(u))) todo.push(u); }
  let saved = 0, failed = 0;
  const next = async () => { for (let u = todo.shift(); u; u = todo.shift()) { try { await cache.add(u); saved++; } catch { failed++; } } };
  await Promise.all([next(), next(), next(), next()]);
  return { total: files.size, saved, failed };
}
setTimeout(() => (window.requestIdleCallback || setTimeout)(() => warmOffline().catch(() => {})), 4000);
history.replaceState({ screen: 'home' }, '');
openShared();
render();
firstRun();
const kidReady = db.getMeta('kid').then((v) => { if (v) { S.kid = { name: v.name || '', stars: v.stars || {} }; if (S.screen === 'home' || S.screen === 'repertorio') render(); } }).catch(() => {});
Promise.all([profe.init(db), kidReady]).then(() => { profe.setKid(S.kid.name); if (S.screen === 'home') render(); profeGreet(); }).catch(() => {});
// Corchi: después de la profe; escucha en cuanto la niña toque la pantalla por primera vez (y haya permiso de micro)
corchi.init({ db, getCtx: async () => { await ensureAudio(); return audio.ctx; }, canListen: corchiCanListen, speaking: () => profe.speaking(), onIntent: corchiDo, onState: corchiStateUi })
  .then(() => { corchi.update(); addEventListener('pointerdown', () => setTimeout(() => corchi.update(), 300), { once: true, capture: true }); }).catch(() => {});
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.screen === 'atril' && AT.state !== 'ready') atrilWake(); });
let atrilResize = 0;
addEventListener('resize', () => { if (S.screen !== 'atril' || AT.state === 'play' || AT.state === 'prep') return; clearTimeout(atrilResize); atrilResize = setTimeout(() => { if (S.screen === 'atril') render(); }, 250); });
db.getMeta('servidor').then((v) => {
  if (v?.u && v?.k && !S.srv) S.srv = v;
  if (S.srv && navigator.onLine) setTimeout(() => profeSync().catch(() => {}), 5000);
  if (S.screen !== 'sacar') return;
  // compartida desde YouTube o Spotify con el ordenador conectado: empieza sola, sin más toques
  if (S.srv && S.tr?.auto && S.trSong?.url) { S.tr.auto = false; trSrvStart(); } else if (S.srv) render();
}).catch(() => {});
openPair()?.catch(() => {});
addEventListener('hashchange', () => openPair()?.catch(() => {})); // QR abierto con la app ya abierta en esa pestaña

// El QR del ordenador de casa abre ./#emparejar=…: se guarda en este móvil y se borra de la barra de direcciones
function openPair() {
  if (!location.hash.startsWith('#emparejar=')) return null;
  const p = decodePair(location.hash);
  history.replaceState(history.state, '', location.pathname + location.search);
  if (!p) { setTimeout(() => toast('Ese código de emparejamiento no vale.', 4000), 300); return null; }
  return srvPair(p).then(async () => {
    const pend = await db.getMeta('trPending').catch(() => null);
    if (pend?.sg?.url && Date.now() - pend.t < 3 * 3600e3) {
      S.trSong = pend.sg;
      go('sacar');
      toast('🏠 Conectado con el ordenador de casa');
      return trSrvStart();
    }
    const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const standalone = window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone;
    const m = modal(`<div class="big-ico">🏠</div><h2 class="center">Conectado con el ordenador de casa</h2>
      <p class="center">Ahora, al buscar una canción, compartirla o pegar su enlace de YouTube o Spotify, el ordenador de casa saca su partitura.</p>
      ${ios && !standalone ? `<p class="center sub">Si usas la app desde la pantalla de inicio del iPhone, copia este código y pégalo allí: Sacar la partitura → Conectar con el ordenador de casa.</p>
      <button class="btn" data-pair-copy><span class="ico">📋</span> Copiar código</button>` : ''}
      <button class="btn primary" data-ok style="margin-top:10px">¡Vale!</button>`);
    m.el.querySelector('[data-ok]')?.addEventListener('click', () => m.close());
    m.el.querySelector('[data-pair-copy]')?.addEventListener('click', async (ev) => {
      try { await navigator.clipboard.writeText(p.code); ev.currentTarget.textContent = '✔ Copiado'; } catch { /* sin portapapeles */ }
    });
  });
}

// Al compartir desde Spotify o YouTube Music (Android, app instalada) se abre ./?st=…&sx=…&su=…
function openShared() {
  const q = new URLSearchParams(location.search);
  if (!['st', 'sx', 'su'].some((k) => q.has(k))) return;
  const sg = parseShared({ title: q.get('st'), text: q.get('sx'), url: q.get('su') });
  history.replaceState({ screen: 'home' }, '', location.pathname);
  S.trSong = sg;
  S.tr = sg ? { step: 'pick', auto: !!sg.url } : { step: 'pick', err: 'No he reconocido esa canción. Prueba a copiar su enlace y pegarlo aquí.' };
  if (sg?.url) trKeepPending(sg);
  S.screen = 'sacar';
  history.pushState({ screen: 'sacar' }, '');
}
// Ganchos para las pruebas automáticas
window.__mpc = { S, audio, db, A, render, go, songRecord, finishSongRec, practiceRecord, openSong, AT, atrilFeed, warmOffline, profe, profeSync, corchi, corchiDo };

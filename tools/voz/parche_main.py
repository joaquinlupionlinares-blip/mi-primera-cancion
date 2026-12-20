"""Engancha la profe en app/js/main.js. Cada cambio debe encajar exactamente una vez."""
from pathlib import Path

P = Path(__file__).resolve().parents[2] / "app" / "js" / "main.js"
s = P.read_text(encoding="utf-8")


def rep(old, new):
    global s
    n = s.count(old)
    assert n == 1, f"aparece {n} veces: {old[:80]!r}"
    s = s.replace(old, new)


# --- importar
rep("import { harmonize, proposals } from './music/accompany.js';",
    "import { harmonize, proposals } from './music/accompany.js';\nimport { profe, noteKey, greetingId, feedbackIds } from './app/profe.js';")

# --- al cambiar de pantalla: la profe explica (la primera vez) o da un consejo
rep("""  S.screen = screen;
  render();
  enter();
  window.scrollTo(0, 0);
  history.pushState({ screen }, '');
}""", """  S.screen = screen;
  render();
  enter();
  window.scrollTo(0, 0);
  history.pushState({ screen }, '');
  profeScreen(screen);
}""")

# --- botón de la profe (repite la explicación de la pantalla) en todas menos el atril
rep("""  app.innerHTML = devText(f());
  after[S.screen]?.();""", """  app.innerHTML = devText(f()) + (profe.on && S.screen !== 'atril' && PROFE_GUIA[S.screen] ? '<button class="profe-fab" data-act="profe-help" aria-label="La profe te lo explica"><span aria-hidden="true">🗣️</span></button>' : '');
  after[S.screen]?.();""")

# --- portada: interruptor de la voz
rep("""    <button class="btn quiet" data-act="go-afinador"><span class="ico">🎯</span> Afinar ${INST_TXT[tunerInst()].art}</button>
  </div>""", """    <button class="btn quiet" data-act="go-afinador"><span class="ico">🎯</span> Afinar ${INST_TXT[tunerInst()].art}</button>
    <button class="btn quiet profe-toggle" data-act="profe-toggle" aria-pressed="${profe.on}"><span class="ico">${profe.on ? '🗣️' : '🔇'}</span> Profe: ${profe.on ? 'sí' : 'no'}</button>
  </div>""")

# --- atril: la profe prepara antes de la cuenta (la primera vez en esta pieza)
rep("""  AT.idx = -1; atrilSide(-1);
  AT.state = 'prep'; atrilUi();
  let n = 3;""", """  AT.idx = -1; atrilSide(-1);
  AT.state = 'prep'; atrilUi();
  const run = (AT.run = (AT.run || 0) + 1);
  const said = `${S.pieceOrig?.id || S.piece?.id}:${mode}`;
  if (AT.prepSaid !== said) {
    AT.prepSaid = said;
    const id = mode === 'espera' ? (['saxo', 'flauta', 'guitarra'].includes(S.instrument) ? 'prep_' + S.instrument : 'prep_otro') : atrilSongOn() ? 'musica_empieza' : 'musica_base';
    await Promise.race([profe.say(id, { prio: 2 }), sleep(9000)]);
    if (AT.run !== run || AT.state !== 'prep' || S.screen !== 'atril') return;
  }
  let n = 3;""")

# --- «Te espero»: medidas por nota para los consejos del final
rep("""  AT.f = new NoteFollower(followTargets(order));
  if (!AT.f.targets.length) return;
  AT.state = 'play'; atrilUi();""", """  AT.f = new NoteFollower(followTargets(order));
  if (!AT.f.targets.length) return;
  AT.stat = AT.f.targets.map(() => ({ cents: [], wrongs: 0, ms: 0 }));
  AT.noteT0 = performance.now(); AT.streak = 0; AT.halfSaid = false; AT.wrongRun = 0;
  AT.state = 'play'; atrilUi();""")

rep("""  if (now < AT.muteUntil) return null; // está sonando la pista de ayuda: no es ella
  const ev = AT.f.push({ ...fr, t: now });""", """  if (now < AT.muteUntil || profe.speaking()) return null; // está sonando la pista de ayuda o habla la profe: no es ella
  const st = AT.stat?.[AT.f.pos];
  if (st && fr.midi != null && st.cents.length < 400) {
    let d = (fr.midi - AT.f.current.midi) * 100;
    d = ((((d + 600) % 1200) + 1200) % 1200) - 600; // en cualquier octava
    if (Math.abs(d) <= 60) st.cents.push(d);
  }
  const ev = AT.f.push({ ...fr, t: now });""")

rep("""  if (ev.type === 'hit') {
    pzScore?.mark(ev.i, 'done');
    AT.hintAt = now + 7000;
    if (AT.f.done) { atrilDone(AT.f.stars()); return ev; }
    atrilFocus();
    return ev;
  }""", """  if (ev.type === 'hit') {
    pzScore?.mark(ev.i, 'done');
    AT.hintAt = now + 7000;
    if (AT.stat?.[ev.k]) AT.stat[ev.k].ms = now - (AT.noteT0 || now);
    AT.noteT0 = now; AT.wrongRun = 0; AT.streak = (AT.streak || 0) + 1;
    if (AT.f.done) { atrilDone(AT.f.stars()); return ev; }
    atrilFocus();
    if (!AT.halfSaid && AT.f.pos >= AT.f.targets.length / 2 && AT.f.targets.length >= 16) { AT.halfSaid = true; profe.say('mitad', { gap: 3000 }); }
    else if (AT.streak % 12 === 0) profe.say(['racha_1', 'racha_2', 'racha_3'], { gap: 8000 });
    return ev;
  }""")

rep("""    atrilStatus(`Esa es ${NOTE_NAMES[heardPc]}. Busca ${want.name} ${curTxt()?.emoji || '🎵'}`, 'warn');
    AT.msgUntil = now + 1600;""", """    atrilStatus(`Esa es ${NOTE_NAMES[heardPc]}. Busca ${want.name} ${curTxt()?.emoji || '🎵'}`, 'warn');
    AT.msgUntil = now + 1600;
    if (AT.stat?.[AT.f.pos]) AT.stat[AT.f.pos].wrongs++;
    AT.streak = 0; AT.wrongRun = (AT.wrongRun || 0) + 1;
    if (AT.wrongRun >= 3 && AT.wrongRun % 3 === 0) profe.say(['animo_1', 'animo_2', 'animo_3'], { gap: 4000 });
    else profe.say('mal_' + noteKey(want.name), { gap: 4500 });""")

# --- pista: la profe dice qué nota es y luego suena
rep("""async function atrilHint() {
  const cur = AT.f?.current;
  if (!cur) return;
  const inst = curSpec() ? instSample(S.instrument, cur.midi) : 'piano';""", """async function atrilHint() {
  const cur = AT.f?.current;
  if (!cur) return;
  const want = (S.pieceShowParsed || S.pieceParsed).order[cur.i];
  const prev = AT.f.pos > 0 ? AT.f.targets[AT.f.pos - 1] : null;
  const repeated = prev && ((prev.midi - cur.midi) % 12 === 0);
  if (repeated && !AT.repSaid) { AT.repSaid = true; await profe.say(S.instrument === 'guitarra' ? 'repetida_guitarra' : 'repetida', { prio: 2 }); }
  else if (want) await profe.say('suena_' + noteKey(want.name), { prio: 2 });
  if (AT.f?.current !== cur || S.screen !== 'atril') return;
  const inst = curSpec() ? instSample(S.instrument, cur.midi) : 'piano';""")

# --- la fiesta del final: no confundir a la profe con una nota larga
rep("""function atrilAgainByNote(fr) {
  const a = AT.again || (AT.again = { quiet: false, since: null });""", """function atrilAgainByNote(fr) {
  if (profe.speaking()) { if (AT.again) AT.again.since = null; return; }
  const a = AT.again || (AT.again = { quiet: false, since: null });""")

rep("""  const id = S.pieceOrig?.id || pc.id;
  if (id) kidSave({ stars: { ...S.kid.stars, [id]: Math.max(S.kid.stars[id] || 0, stars) } });
  AT.state = 'done';
  atrilUi();
}""", """  const id = S.pieceOrig?.id || pc.id;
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
  if (mode === 'espera' && AT.stat && still()) {
    const order = (S.pieceShowParsed || S.pieceParsed).order;
    const tg = AT.lastTargets || [];
    const notes = AT.stat.map((st, k) => ({ ...st, name: order[tg[k]?.i]?.name }));
    const ids = feedbackIds(notes, { inst: S.instrument, stars, hasEasy: !!easyOf(S.pieceOrig), isEasy: pieceVer() === 'facil' });
    for (const fid of ids) { if (!still()) return; await sleep(500); await profe.say(fid, { prio: 1 }); }
  }
  const hito = [[1, 'hito_primera'], [10, 'hito_10'], [25, 'hito_25'], [50, 'hito_50']].find(([n]) => before < n && after >= n);
  if (hito && still()) { await sleep(400); await profe.say(hito[1], { prio: 1 }); }
}""")

# --- afinador: dice el consejo cuando cambia y no se escucha a sí misma
rep("""  let lastNote = null;
  const loop = () => {
    if (S.screen !== 'afinador') { an.disconnect(); return; }
    an.getFloatTimeDomainData(buf);""", """  let lastNote = null, lastSaid = '', saidAt = 0, wasTalking = false;
  const loop = () => {
    if (S.screen !== 'afinador') { an.disconnect(); return; }
    if (profe.speaking()) { wasTalking = true; tunerRaf = requestAnimationFrame(loop); return; }
    if (wasTalking) { wasTalking = false; tuner.reset(); }
    an.getFloatTimeDomainData(buf);""")
rep("""      if (stable !== null) { const h = saxTunerHint(stable, id); hint.className = 'status ' + (h.ok ? 'ok' : 'warn'); hint.textContent = h.text; }""",
    """      if (stable !== null) {
        const h = saxTunerHint(stable, id); hint.className = 'status ' + (h.ok ? 'ok' : 'warn'); hint.textContent = h.text;
        const v = tunerVoice(stable, id), t = performance.now();
        if (v !== lastSaid || (!h.ok && t - saidAt > 9000)) { profe.say(v, { gap: 2500 }).then((ok) => { if (ok) { lastSaid = v; saidAt = performance.now(); } }); }
      }""")
rep("""after.afinador = async () => {""", """/** La frase de la profe para lo que marca el afinador. */
function tunerVoice(cents, id) {
  if (saxTunerHint(cents, id).ok) return 'afin_ok';
  if (id === 'saxo' || !['flauta', 'guitarra'].includes(id)) return cents < -30 ? 'afin_baja_saxo' : cents < 0 ? 'afin_pocobaja_saxo' : cents > 30 ? 'afin_alta_saxo' : 'afin_pocoalta_saxo';
  return `afin_${cents < 0 ? 'baja' : 'alta'}_${id}`;
}
after.afinador = async () => {""")

# --- partitura sacada por el ordenador de casa: la profe avisa
rep("""    await edSave(e, { open, msg: open ? `✨ ¡Lista! He escrito «${e.title || 'tu canción'}». ¡A tocarla!` : `✨ «${e.title || 'Tu canción'}» ya está en Mis canciones` });
    return true;""", """    await edSave(e, { open, msg: open ? `✨ ¡Lista! He escrito «${e.title || 'tu canción'}». ¡A tocarla!` : `✨ «${e.title || 'Tu canción'}» ya está en Mis canciones` });
    profe.say('sacar_lista', { prio: 2 });
    return true;""")

# --- grabación guardada / melodía guardada
rep("""  toast(manual ? 'Grabación guardada. ¡Escúchate!' : '¡Vuelta grabada! Escúchate.');""",
    """  toast(manual ? 'Grabación guardada. ¡Escúchate!' : '¡Vuelta grabada! Escúchate.');
  profe.say('grabada', { gap: 20000 });""")
rep("""  toast(msg || `«${piece.title}» guardada. ¡A tocarla! 🎷`, 4000);""",
    """  toast(msg || `«${piece.title}» guardada. ¡A tocarla! 🎷`, 4000);
  if (!msg) profe.say('creada', { gap: 5000, queue: true });""")

# --- para mayores: encender o apagar la voz
rep("""      <button class="btn quiet" data-mic>🎙️ Repetir la prueba del micro</button>""",
    """      <button class="btn quiet" data-mic>🎙️ Repetir la prueba del micro</button>
      <button class="btn quiet" data-profe>${profe.on ? '🔇 Apagar la voz de la profe' : '🗣️ Encender la voz de la profe'}</button>""")
rep("""  m.el.querySelector('[data-mic]').onclick = async () => {""",
    """  m.el.querySelector('[data-profe]').onclick = () => { profe.setOn(!profe.on); m.close(); render(); if (profe.on) profe.say('voz_activada', { prio: 3 }); };
  m.el.querySelector('[data-mic]').onclick = async () => {""")

# --- arranque: índice de frases, nombre, saludo y frases con nombre del ordenador de casa
rep("""db.getMeta('kid').then((v) => { if (v) { S.kid = { name: v.name || '', stars: v.stars || {} }; if (S.screen === 'home' || S.screen === 'repertorio') render(); } }).catch(() => {});""",
    """const kidReady = db.getMeta('kid').then((v) => { if (v) { S.kid = { name: v.name || '', stars: v.stars || {} }; if (S.screen === 'home' || S.screen === 'repertorio') render(); } }).catch(() => {});
Promise.all([profe.init(db), kidReady]).then(() => { profe.setKid(S.kid.name); if (S.screen === 'home') render(); profeGreet(); }).catch(() => {});""")
rep("""db.getMeta('servidor').then((v) => {
  if (v?.u && v?.k && !S.srv) S.srv = v;""", """db.getMeta('servidor').then((v) => {
  if (v?.u && v?.k && !S.srv) S.srv = v;
  if (S.srv && navigator.onLine) setTimeout(() => profeSync().catch(() => {}), 5000);""")

# --- guardar las notas antes de que el atril las suelte (para los consejos del final)
rep("""function atrilDone(stars) {
  const keepMic = AT.mode === 'espera';""", """function atrilDone(stars) {
  AT.lastTargets = AT.f?.targets || null;
  const keepMic = AT.mode === 'espera';""")

# --- con la música del atril, la profe se calla
rep("""async function atrilTempoGo() {
  if (atrilSongOn()) return atrilSongGo();""", """async function atrilTempoGo() {
  profe.stop();
  if (atrilSongOn()) return atrilSongGo();""")

# --- hooks de pruebas
rep("""window.__mpc = { S, audio, db, A, render, go, songRecord, finishSongRec, practiceRecord, openSong, AT, atrilFeed, warmOffline };""",
    """window.__mpc = { S, audio, db, A, render, go, songRecord, finishSongRec, practiceRecord, openSong, AT, atrilFeed, warmOffline, profe };""")

# --- funciones de la profe (antes de las acciones)
rep("""// ============================================================ acciones""", """// ============================================================ la profe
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
  if (!seen.hola) { id = 'hola_primera'; seen.hola = t; }
  else if (t - last > 3 * 86400e3) id = 'hola_vuelta';
  else if (new Date(last).toDateString() === new Date(t).toDateString() && t - last > 20 * 60e3 && Math.random() < 0.5) id = 'hola_seguido';
  else id = greetingId();
  profeSeenSave();
  profe.say(id, { prio: 2, early: true });
  if (!seen.screens.home) { seen.screens.home = t; profeSeenSave(); profe.say('guia_home', { queue: true, ok: () => S.screen === 'home' }); }
}

/** Trae del ordenador de casa las frases que dicen su nombre (si las tiene preparadas). */
async function profeSync() {
  if (!S.srv) return null;
  return profe.syncNamed((p) => srvCall(S.srv, p), (p) => srvBlob(S.srv, p));
}

// ============================================================ acciones""")

# --- acciones
rep("""const A = {""", """const A = {
  'profe-help': () => { const g = PROFE_GUIA[S.screen]; if (g) profe.say(g, { prio: 3 }); },
  'profe-toggle': () => { profe.setOn(!profe.on); render(); if (profe.on) profe.say('voz_activada', { prio: 3 }); },""")

P.write_text(s, encoding="utf-8")
print("main.js parcheado")

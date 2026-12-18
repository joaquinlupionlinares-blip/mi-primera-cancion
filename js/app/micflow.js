// Micrófono paso a paso: explicación, permiso, ayuda si se deniega, prueba corta y sincronía.
import { audio, openMic, saveLatency } from './engine.js';
import { micCheck, measureLoopback } from '../dsp/analysis.js';
import { click } from '../audio/sampler.js';
import { modal, esc, sleep } from './ui.js';
import { getMeta, setMeta } from '../store/db.js';

const isIOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function deniedHelpHtml() {
  const ios = `<ol class="steps"><li>Toca <b>aA</b> (o el icono del sitio) junto a la dirección.</li><li>Elige <b>Ajustes del sitio web</b>.</li><li>En <b>Micrófono</b> elige <b>Permitir</b>.</li><li>Si no aparece: <b>Ajustes del iPhone → Safari → Micrófono → Preguntar o Permitir</b>.</li></ol>`;
  const android = `<ol class="steps"><li>Toca el <b>candado</b> o el icono junto a la dirección.</li><li>Toca <b>Permisos</b> (o <b>Configuración del sitio</b>).</li><li>Activa <b>Micrófono</b>.</li><li>Si sigue sin ir: <b>Ajustes del móvil → Aplicaciones → Chrome → Permisos → Micrófono</b>.</li></ol>`;
  return `<div class="big-ico">🎙️</div><h2 class="center">El micrófono está bloqueado</h2>
    <p class="center sub">Para grabarte hace falta el micrófono. Pide ayuda a un mayor para activarlo:</p>
    ${isIOS() ? ios : android}
    <details><summary class="sub">¿Usas otro móvil?</summary>${isIOS() ? android : ios}</details>`;
}

/** Garantiza el micrófono. Devuelve true si se puede grabar. */
export async function ensureMic() {
  if (audio.recorder?.stream) return true;
  const asked = await getMeta('micExplained');
  if (!asked && !audio.testStream) {
    const go = await new Promise((resolve) => {
      const m = modal(`<div class="big-ico">🎤</div><h2 class="center">Vamos a usar el micrófono</h2>
        <p class="center">Así podrás escucharte. Lo que grabes se queda <b>solo en este móvil</b>.</p>
        <p class="center sub">Ahora el móvil te preguntará si puede usar el micrófono: toca <b>Permitir</b>.</p>
        <div class="stack" style="margin-top:14px"><button class="btn primary" data-ok><span class="ico">👍</span> Vale, usar el micrófono</button><button class="btn quiet" data-no>Ahora no</button></div>`, { onClose: () => resolve(false) });
      m.el.querySelector('[data-ok]').onclick = () => { resolve(true); m.close(); };
      m.el.querySelector('[data-no]').onclick = () => { resolve(false); m.close(); };
    });
    if (!go) return false;
    await setMeta('micExplained', true);
  }
  try {
    await openMic();
    return true;
  } catch (e) {
    const again = await new Promise((resolve) => {
      const html = e.code === 'denied' ? deniedHelpHtml()
        : e.code === 'nomic' ? `<div class="big-ico">🔌</div><h2 class="center">No encuentro ningún micrófono</h2><p class="center sub">Comprueba que el móvil no tenga otra app usando el micro.</p>`
          : e.code === 'unsupported' ? `<div class="big-ico">🌐</div><h2 class="center">Este navegador no deja grabar</h2><p class="center sub">Abre la app en Chrome (Android) o Safari (iPhone).</p>`
            : `<div class="big-ico">😕</div><h2 class="center">El micrófono no ha respondido</h2><p class="center sub">${esc(e.message)}</p>`;
      const m = modal(`${html}<div class="stack" style="margin-top:14px"><button class="btn primary" data-retry>Probar otra vez</button><button class="btn quiet" data-no>Cerrar</button></div>`, { onClose: () => resolve(false) });
      m.el.querySelector('[data-retry]').onclick = () => { resolve(true); m.close(); };
      m.el.querySelector('[data-no]').onclick = () => { resolve(false); m.close(); };
    });
    if (audio.recorder) { audio.recorder.close(); audio.recorder = null; }
    return again ? ensureMic() : false;
  }
}

async function captureFor(sec, onLevel) {
  const rec = audio.recorder;
  rec.start();
  const t0 = performance.now();
  while (performance.now() - t0 < sec * 1000) {
    onLevel?.(rec.level());
    await sleep(50);
  }
  return rec.stop();
}

const MESSAGES = {
  ok: { cls: 'ok', text: '¡Te oigo muy bien! Ya puedes grabar.' },
  baja: { cls: 'warn', text: 'Casi no te oigo. Acerca un poco el móvil (un palmo de distancia va bien) y vuelve a probar.' },
  saturada: { cls: 'warn', text: 'Llega demasiado fuerte y se distorsiona. Aleja un poco el móvil y vuelve a probar.' },
  ruido: { cls: 'warn', text: 'Se oye ruido de fondo. Si puedes, cierra la ventana o apaga el ventilador y vuelve a probar.' },
};

/** Prueba corta de micro: silencio, un poquito de música y (si suena por altavoz) sincronía. */
export function micTest({ kind = 'violin' } = {}) {
  return new Promise((resolve) => {
    const what = kind === 'voz' ? 'Canta un poquito' : kind === 'piano' ? 'Toca un poquito el piano' : 'Toca un poquito';
    const m = modal(`<div class="big-ico">🎙️</div><h2 class="center">Prueba del micro</h2>
      <p class="center" id="mt-msg">Primero, <b>silencio</b> un momento 🤫</p>
      <div class="meter"><i id="mt-lvl"></i></div>
      <div id="mt-res"></div>
      <div class="stack" id="mt-btns" style="margin-top:12px"></div>`, { onClose: () => resolve(result), dismissable: false });
    let result = null;
    const msg = m.el.querySelector('#mt-msg'), lvl = m.el.querySelector('#mt-lvl'), res = m.el.querySelector('#mt-res'), btns = m.el.querySelector('#mt-btns');
    const show = (l) => { lvl.style.width = Math.min(100, Math.max(0, (20 * Math.log10(l.rms + 1e-6) + 60) * 1.8)) + '%'; };
    const run = async () => {
      btns.innerHTML = ''; res.innerHTML = '';
      msg.innerHTML = 'Primero, <b>silencio</b> un momento 🤫';
      await sleep(400);
      const sil = await captureFor(1.4, show);
      msg.innerHTML = `<b>${what} para probar el micro</b> 🎶`;
      const play = await captureFor(3.2, show);
      const sr = play.sampleRate;
      const r = micCheck(sil.data, play.data, sr);
      result = r;
      const M = MESSAGES[r.status];
      res.innerHTML = `<div class="status ${M.cls}">${M.text}</div>`;
      msg.textContent = 'Prueba terminada';
      // sincronía con el altavoz (si hay auriculares no se oyen los clics y se usa la estimación)
      if (r.status !== 'baja' && !audio.testStream) {
        msg.innerHTML = 'Ahora deja el móvil quieto: oirás 4 toques ⏱️';
        const lat = await measureSync();
        r.latency = lat;
        msg.textContent = lat ? 'Listo: tus grabaciones caerán a tiempo.' : 'Prueba terminada';
      }
      // con ruido de fondo grabar suele ser lo práctico; con nivel bajo o saturado, conviene repetir la prueba
      const goFirst = r.status === 'ok' || r.status === 'ruido';
      btns.innerHTML = `<button class="btn ${goFirst ? 'primary' : 'quiet'}" data-done>${r.status === 'ok' ? '¡Listo!' : '🔴 Grabar así'}</button><button class="btn ${goFirst ? 'quiet' : 'primary'}" data-again>🔁 Probar otra vez</button>`;
      btns.querySelector('[data-done]').onclick = () => m.close();
      btns.querySelector('[data-again]').onclick = run;
    };
    run();
  });
}

/** Mide la latencia de ida y vuelta con 4 clics por el altavoz. */
export async function measureSync() {
  const ctx = audio.ctx, rec = audio.recorder;
  const g = ctx.createGain();
  g.gain.value = 1;
  g.connect(ctx.destination);
  rec.start();
  const t0 = ctx.currentTime + 0.3;
  const times = [0, 0.45, 0.9, 1.35].map((d) => t0 + d);
  for (const t of times) click(ctx, g, t, true, 0.9);
  await sleep(2100);
  const cap = await rec.stop();
  g.disconnect();
  const lat = measureLoopback(cap.data, cap.sampleRate, cap.startTime, times);
  if (lat !== null) await saveLatency(lat, 'medida');
  return lat;
}

/** Sugerencia de auriculares antes de grabar con base (una vez por sesión). */
let headphonesAsked = false;
export function headphonesHint(playSample) {
  if (headphonesAsked) return Promise.resolve(true);
  return new Promise((resolve) => {
    const m = modal(`<div class="big-ico">🎧</div><h2 class="center">¿Tienes auriculares?</h2>
      <p class="center">Con auriculares la base no se cuela en tu grabación y se te oye mejor. Mejor con cable.</p>
      <div class="stack" style="margin-top:14px">
        <button class="btn primary" data-go><span class="ico">🎧</span> Sí, ya los llevo puestos</button>
        <button class="btn quiet" data-nohp><span class="ico">🔴</span> Grabar sin auriculares</button>
        <button class="btn quiet" data-test><span class="ico">👂</span> Escuchar una prueba</button>
        <button class="btn quiet small" data-no>← Volver</button>
      </div>`, { onClose: () => resolve(false) });
    m.el.querySelector('[data-nohp]').onclick = () => { headphonesAsked = true; resolve(true); m.close(); };
    m.el.querySelector('[data-test]').onclick = () => playSample?.();
    m.el.querySelector('[data-go]').onclick = () => { headphonesAsked = true; resolve(true); m.close(); };
    m.el.querySelector('[data-no]').onclick = () => { resolve(false); m.close(); };
  });
}

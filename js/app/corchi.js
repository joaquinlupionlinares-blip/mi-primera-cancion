// Corchi: la profe que escucha. Cuando la niña dice «Corchi…», entiende qué pide y la profe le contesta.
// El reconocimiento es Vosk (modelo pequeño de español) DENTRO de la tablet: la voz no sale del dispositivo
// y funciona sin internet una vez descargado el modelo (unos 40 MB, la primera vez).
// Solo escucha en los menús: cuando toca, afina o graba, el micrófono es para el instrumento.
// «Corchi» no está en el vocabulario del modelo: se oye como «corcho» (ver corchi/intenciones.json).

const AGRAVAR = 1.25; // la voz de una niña se le pasa como más grave: el modelo está hecho con voces adultas
const LOG_MAX = 40; // frases que recuerda para «Para mayores»
const ATENTO_MS = 8000; // tras «¿Sí? Dime» o una respuesta, lo siguiente que diga vale sin repetir «Corchi»
const now = () => performance.now();

/** Qué pide una frase oída. null: no la llaman (y no está atenta). */
export function entender(texto, reglas, atento = false) {
  const t = ` ${String(texto || '').toLowerCase().replace(/\s+/g, ' ').trim()} `;
  const llamada = reglas.despertar.some((w) => t.includes(` ${w} `));
  if (!llamada && !atento) return null;
  let resto = t;
  for (const w of reglas.despertar) resto = resto.split(` ${w} `).join(' ');
  for (const it of reglas.intenciones) if (it.palabras.some((p) => resto.includes(` ${p} `))) return it.id;
  const vacio = !resto.replace(/\[unk\]/g, '').trim();
  if (llamada) return vacio ? 'llamada' : 'no_entiendo';
  return null; // atenta pero no ha dicho nada que entienda: mejor no contestar a cualquier ruido
}

/** Palabras que el reconocedor puede oír: las de las reglas y el resto como «[unk]». */
export function gramatica(reglas) {
  const ws = new Set([...reglas.despertar, ...reglas.relleno]);
  for (const it of reglas.intenciones) for (const p of it.palabras) p.split(' ').forEach((w) => ws.add(w));
  return [...ws, '[unk]'];
}

export const corchi = {
  on: true,
  state: 'off', // off · cargando · escucha · atento · error
  reglas: null,
  model: null,
  rec: null,
  stream: null,
  proc: null,
  src: null,
  atentoHasta: 0,
  heard: '', // lo último que oyó (para «Para mayores»)
  log: [], // lo que le han dicho a ella y qué entendió (solo frases con «Corchi» o justo después): para ajustarla a la voz de la niña
  _h: null, // { getCtx, canListen, speaking, onIntent, onState, db }
  _loading: null,
  _busy: false,

  async init(h) {
    this._h = h;
    const st = await h.db.getMeta('corchi').catch(() => null);
    if (st && st.on === false) this.on = false;
    if (navigator.webdriver && !window.__corchiOn) this.on = false; // pruebas automáticas: sin Corchi salvo que la prueba lo quiera
    const log = await h.db.getMeta('corchiOido').catch(() => null);
    if (Array.isArray(log)) this.log = log.slice(-LOG_MAX);
    document.addEventListener('visibilitychange', () => this.update());
  },

  setOn(on) {
    this.on = !!on;
    this._h?.db.setMeta('corchi', { on: this.on }).catch(() => {});
    this.update();
  },

  _set(state) { if (this.state !== state) { this.state = state; this._h?.onState?.(state); } },

  /** Abre o cierra el micrófono según la pantalla y los ajustes. Se puede llamar siempre que cambie algo. */
  async update() {
    const h = this._h;
    if (!h) return;
    const want = this.on && !document.hidden && (await h.canListen());
    if (!want) { this.pause(); return; }
    if (this.stream || this._busy) return;
    this._busy = true;
    try {
      await this._load();
      if (!(this.on && !document.hidden && (await h.canListen()))) return;
      await this._openMic();
    } catch (e) {
      this.heard = 'error: ' + (e?.message || e);
      this._set('error');
    } finally { this._busy = false; }
  },

  /** Cierra el micrófono al momento (antes de que otra pantalla lo pida). */
  pause() {
    try { this.proc?.disconnect(); this.src?.disconnect(); } catch { /* nada */ }
    this.stream?.getTracks().forEach((t) => t.stop());
    try { this.rec?.remove(); } catch { /* nada */ }
    this.stream = null; this.proc = null; this.src = null; this.rec = null;
    this.atentoHasta = 0;
    if (this.state !== 'error' && this.state !== 'cargando') this._set('off');
  },

  async _load() {
    if (this.model) return;
    if (!this._loading) {
      this._loading = (async () => {
        this._set('cargando');
        this.reglas = await (await fetch('corchi/intenciones.json')).json();
        if (!window.Vosk) {
          await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'corchi/vosk.js'; s.onload = ok; s.onerror = () => ko(new Error('no carga vosk.js')); document.head.appendChild(s); });
        }
        this.model = await window.Vosk.createModel(new URL('corchi/modelo-es.tar.gz', location.href).href);
      })().catch((e) => { this._loading = null; throw e; });
    }
    await this._loading;
  },

  async _openMic() {
    const ctx = await this._h.getCtx();
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
    this._newRec(ctx.sampleRate);
    this.src = ctx.createMediaStreamSource(this.stream);
    this.proc = ctx.createScriptProcessor(4096, 1, 1);
    this.proc.onaudioprocess = (e) => {
      if (!this.rec) return;
      // no se oye a sí misma: mientras la profe habla (y un momento después) no se le pasa nada
      if (this._h.speaking()) { this._quietUntil = now() + 500; return; }
      if (now() < (this._quietUntil || 0)) return;
      this.rec.acceptWaveformFloat(new Float32Array(e.inputBuffer.getChannelData(0)), ctx.sampleRate / AGRAVAR);
    };
    this.src.connect(this.proc);
    this.proc.connect(ctx.destination); // (sale en silencio: hace falta para que el procesador funcione)
    this._set('escucha');
  },

  _newRec(sr) {
    const rec = new this.model.KaldiRecognizer(sr / AGRAVAR, JSON.stringify(gramatica(this.reglas)));
    rec.on('partialresult', (m) => {
      const t = m.result?.partial || '';
      if (this.state === 'escucha' && this.reglas.despertar.some((w) => ` ${t} `.includes(` ${w} `))) this._set('atento'); // se enciende al oír su nombre
    });
    rec.on('result', (m) => this.heardText(m.result?.text || ''));
    this.rec = rec;
  },

  /** Apunta (en la tablet, sin salir de ella) lo que le dijeron y qué entendió. */
  _apunta(texto, intent) {
    this.log.push({ t: Date.now(), texto, intent });
    if (this.log.length > LOG_MAX) this.log.splice(0, this.log.length - LOG_MAX);
    clearTimeout(this._logT);
    this._logT = setTimeout(() => this._h?.db.setMeta('corchiOido', this.log).catch(() => {}), 1000);
  },

  borrarLog() {
    this.log = []; this.heard = '';
    clearTimeout(this._logT);
    return this._h?.db.setMeta('corchiOido', []).catch(() => {});
  },

  /** Lo que ha oído (una frase entera). También lo usan las pruebas. */
  heardText(text) {
    if (!text || !this.reglas) return null;
    const atento = now() < this.atentoHasta;
    const intent = entender(text, this.reglas, atento);
    if (intent) { this.heard = text; this._apunta(text, intent); }
    if (!intent) { if (this.state === 'atento' && !atento) this._set(this.stream ? 'escucha' : 'off'); return null; }
    this._set('atento');
    this.atentoHasta = now() + 60000; // mientras contesta; al acabar, ATENTO_MS más
    Promise.resolve(this._h.onIntent(intent, text)).then(() => {
      this.atentoHasta = now() + ATENTO_MS;
      setTimeout(() => { if (now() >= this.atentoHasta && this.state === 'atento') this._set(this.stream ? 'escucha' : 'off'); }, ATENTO_MS + 50);
    });
    return intent;
  },
};

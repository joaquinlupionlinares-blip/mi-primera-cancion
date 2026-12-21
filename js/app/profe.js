// La profe: una voz de mujer que guía, anima y corrige. Son frases grabadas de antemano (no se genera nada
// en el móvil): las de sin nombre vienen con la app (voz/*.mp3) y las que dicen el nombre de la niña las da
// el ordenador de casa (con la clave) y se guardan en el dispositivo; nunca van en la web pública.
//
// Reglas: no habla hasta el primer toque (el navegador no deja sonar nada antes); no se pisa a sí misma
// salvo que lo nuevo importe más; y mientras habla, `speaking()` es verdad para que el micrófono no la
// confunda con el instrumento.

const now = () => performance.now();
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();

export const profe = {
  on: true,
  unlocked: false,
  until: 0, // hasta cuándo (performance.now) se considera que está hablando
  lastEnd: 0,
  cur: null, // { id, prio, el, url }
  pending: null, // lo que quiso decir antes del primer toque
  next: null, // { id, opts } para cuando acabe lo que está diciendo (queue: true)
  dur: {}, // duración (s) de cada frase sin nombre
  named: null, // { nombre, version, dur: { id: s } }
  kidName: '',
  recent: [],
  base: 'voz/',
  v: '',
  _db: null,

  /** db: { getMeta, setMeta }. Lee el índice de frases y si la voz está encendida. */
  async init(db) {
    this._db = db;
    const st = await db.getMeta('profe').catch(() => null);
    if (st && st.on === false) this.on = false;
    if (navigator.webdriver && !window.__profeOn) this.on = false; // pruebas automáticas: callada salvo que la prueba la quiera
    this.named = (await db.getMeta('vozNombre').catch(() => null)) || null;
    try { const ix = await (await fetch(this.base + 'indice.json')).json(); this.dur = ix.dur || {}; this.v = ix.v || ''; } catch { this.dur = {}; }
    const unlock = () => {
      this.unlocked = true;
      removeEventListener('pointerdown', unlock, true);
      removeEventListener('keydown', unlock, true);
      const p = this.pending; this.pending = null;
      if (p && now() - p.t < 20000) this.say(p.id, p.opts);
    };
    addEventListener('pointerdown', unlock, true);
    addEventListener('keydown', unlock, true);
  },

  setOn(on) {
    this.on = !!on;
    if (!on) this.stop();
    this._db?.setMeta('profe', { on: this.on }).catch(() => {});
  },
  setKid(name) { this.kidName = name || ''; },
  /** ¿Las frases con nombre son de este nombre? */
  namedOk() { return !!(this.named && this.kidName && norm(this.named.nombre) === norm(this.kidName)); },
  has(id) { return id in this.dur || !!(this.namedOk() && this.named.dur[id]); },
  speaking() { return now() < this.until; },
  /** Dirección de una frase sin nombre (con la versión: si se regeneran, no sirve la copia vieja). */
  url(id) { return this.base + id + '.mp3' + (this.v ? '?v=' + this.v : ''); },

  /** Una al azar de la lista, sin repetir las últimas. */
  pick(ids) {
    const ok = ids.filter((i) => this.has(i));
    if (!ok.length) return null;
    const fresh = ok.filter((i) => !this.recent.includes(i));
    const list = fresh.length ? fresh : ok;
    return list[Math.floor(Math.random() * list.length)];
  },

  /**
   * Dice una frase. prio: 1 normal, 2 importante (corta lo que diga si es menos importante), 3 siempre.
   * gap: no habla si acabó de hablar hace menos de esos ms. Devuelve una promesa: true al acabar, false si no habló.
   */
  say(id, opts = {}) {
    const { prio = 1, gap = 0, early = false, queue = false } = opts;
    if (!this.on || !id) return Promise.resolve(false);
    if (Array.isArray(id)) id = this.pick(id);
    if (!id || !this.has(id)) return Promise.resolve(false);
    if (!this.unlocked) {
      if (early) this.pending = { id, opts, t: now() };
      else if (queue && this.pending) this.next = { id, opts: { ...opts, queue: false } }; // detrás del saludo
      return Promise.resolve(false);
    }
    if (this.cur && this.speaking()) {
      if (queue) { this.next = { id, opts: { ...opts, queue: false } }; return Promise.resolve(false); }
      if (prio <= this.cur.prio) return Promise.resolve(false);
      this.stop();
    }
    if (gap && now() - this.lastEnd < gap) return Promise.resolve(false);
    return this._play(id, prio);
  },

  async _src(id) {
    if (this.namedOk() && this.named.dur[id]) {
      const rec = await this._db?.getMeta('voz:' + id).catch(() => null);
      if (rec?.data) return { url: URL.createObjectURL(new Blob([rec.data], { type: rec.type || 'audio/mpeg' })), dur: this.named.dur[id], blob: true };
    }
    if (id in this.dur) return { url: this.url(id), dur: this.dur[id], blob: false };
    return null;
  },

  async _play(id, prio) {
    // Cuenta como hablando desde que empieza a cargar: leer una frase con nombre de la memoria tarda, y en ese
    // hueco otra frase no debe arrancar a la vez (en la tablet sonaban dos voces juntas).
    const cur = { id, prio, el: null, url: '' };
    this.cur = cur;
    this.until = now() + 30000;
    const src = await this._src(id);
    if (this.cur !== cur) { if (src?.blob) URL.revokeObjectURL(src.url); return false; } // la cortó otra más importante
    if (!src) { this.cur = null; this.until = 0; return false; }
    const el = new Audio(src.url);
    cur.el = el; cur.url = src.blob ? src.url : '';
    this.until = now() + src.dur * 1000 + 250; // ya cuenta como hablando: que el micrófono no se adelante
    this.recent = [id, ...this.recent.filter((r) => r !== id)].slice(0, 6);
    return new Promise((resolve) => {
      let done = false;
      const end = (ok) => {
        if (done) return; done = true;
        // si se da por acabada sin haber terminado (aviso de seguridad, error), que deje de sonar: si no, la
        // siguiente frase arrancaría encima de esta
        if (!el.ended) { try { el.pause(); } catch { /* nada */ } }
        if (this.cur === cur) { this.cur = null; this.until = now() + 200; this.lastEnd = now(); }
        if (cur.url) URL.revokeObjectURL(cur.url);
        resolve(ok);
        const nx = this.next; this.next = null;
        if (nx && !this.cur && (!nx.opts.ok || nx.opts.ok())) setTimeout(() => this.say(nx.id, nx.opts), 350);
      };
      cur.end = end;
      el.onended = () => end(true);
      el.onerror = () => end(false);
      // por si el navegador no avisa del final: el plazo cuenta desde que suena de verdad (en una tablet lenta
      // puede tardar en arrancar, y no hay que cortarla a medias)
      let guard = setTimeout(() => end(false), src.dur * 1000 + 10000); // nunca llegó a sonar
      el.onplaying = () => {
        clearTimeout(guard);
        const left = Math.max(0, src.dur - (el.currentTime || 0)) * 1000;
        if (this.cur === cur) this.until = now() + left + 250;
        guard = setTimeout(() => end(true), left + 2500);
      };
      el.play().catch(() => end(false));
    });
  },

  stop() {
    this.next = null;
    const c = this.cur;
    if (!c) return;
    this.cur = null;
    try { if (c.el) { c.el.pause(); c.el.removeAttribute('src'); c.el.load(); } } catch { /* nada */ }
    this.until = now() + 150;
    this.lastEnd = now();
    c.end?.(false);
  },

  /**
   * Trae del ordenador de casa las frases con el nombre de la niña (si las tiene) y las guarda.
   * call(path) → json; blob(path) → { data, type }.
   */
  async syncNamed(call, blob) {
    const idx = await call('/api/voz').catch(() => null);
    if (!idx?.nombre || !idx.dur) return { ok: false };
    const have = this.named;
    const same = have && have.version === idx.version && norm(have.nombre) === norm(idx.nombre);
    if (!same) {
      for (const id of Object.keys(idx.dur)) {
        const b = await blob('/api/voz/' + encodeURIComponent(id));
        await this._db.setMeta('voz:' + id, { data: b.data, type: b.type || 'audio/mpeg' });
      }
      this.named = { nombre: idx.nombre, version: idx.version, dur: idx.dur };
      await this._db.setMeta('vozNombre', this.named);
    }
    return { ok: true, nuevo: !same, n: Object.keys(idx.dur).length };
  },
};

/** Nombre de nota tal como se ve (Do, Fa♯, Si♭…) → la parte del id de sus frases. */
export function noteKey(name) {
  return String(name || '').replace('♯', 's').replace('♭', 'b');
}

/** Hora del día → frase de saludo. */
export function greetingId(date = new Date()) {
  const h = date.getHours();
  return h >= 6 && h < 14 ? 'hola_manana' : h >= 14 && h < 21 ? 'hola_tarde' : 'hola_noche';
}

/**
 * Lo que la profe comenta al acabar «Te espero», a partir de lo medido en cada nota.
 * notes: [{ name, cents: [desvíos en cents mientras sonaba bien], wrongs, ms (lo que tardó en salir) }]
 * Devuelve ids de frases, en orden (como mucho dos consejos).
 */
export function feedbackIds(notes, { inst = 'saxo', stars = 3, hasEasy = false, isEasy = false } = {}) {
  const out = [];
  const all = notes.flatMap((n) => n.cents || []);
  if (all.length >= 20) {
    const s = all.slice().sort((a, b) => a - b);
    const med = s[Math.floor(s.length / 2)];
    const k = inst === 'flauta' ? 'flauta' : inst === 'guitarra' ? 'guitarra' : 'saxo';
    if (med <= -18) out.push('nota_baja_' + k);
    else if (med >= 18) out.push('nota_alta_' + k);
  }
  const worst = notes.reduce((b, n) => (n.wrongs > (b?.wrongs || 0) ? n : b), null);
  if (stars <= 1 && hasEasy && !isEasy) out.push('fallos_muchos');
  else if (worst && worst.wrongs >= 2) out.push('dura_' + noteKey(worst.name));
  else {
    const ms = notes.map((n) => n.ms).filter((x) => x > 0).sort((a, b) => a - b);
    const slow = ms.filter((x) => x > 4000).length;
    if (ms.length >= 6 && slow >= Math.max(2, ms.length * 0.15)) out.push('dudas');
  }
  return out.slice(0, 2);
}

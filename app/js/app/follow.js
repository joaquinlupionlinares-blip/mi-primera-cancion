// Seguir a la niña mientras toca: la partitura avanza cuando suena la nota que toca, sin tocar la pantalla.
// Recibe tramas de tono (nota MIDI con decimales, o null si no hay nota clara) y volumen, y decide.
// Es indulgente a propósito: vale la nota en cualquier octava, con ±60 cents, y si dos notas
// seguidas son iguales pide volver a atacarla (un golpe de lengua basta) o mantenerla un rato.

/**
 * targets: [{ midi, i }] notas reales que hay que tocar, en orden (sin silencios ni ligaduras).
 * opts: tolCents, holdMs (cuánto tiene que sonar estable), repeatMs (mantener una nota repetida la cuenta),
 *       wrongMs (cuánto tiene que sonar una nota equivocada para avisar), octaveFree.
 */
export class NoteFollower {
  constructor(targets, opts = {}) {
    this.targets = targets;
    this.o = { tolCents: 60, holdMs: 110, repeatMs: 900, wrongMs: 350, octaveFree: true, floor: 0.008, ...opts };
    this.reset();
  }
  reset() {
    this.pos = 0;
    this.cand = null; // inicio (ms) de la nota correcta que suena ahora
    this.wrongStart = null;
    this.wrongPc = null;
    this.released = true; // hubo silencio o un bajón de volumen desde el último acierto
    this.peak = 0;
    this.lastHitT = -1e9;
    this.lastHitPc = null;
    this.wrongs = 0;
    this.hits = 0;
  }
  get done() { return this.pos >= this.targets.length; }
  get current() { return this.targets[this.pos] || null; }

  dist(midi, target) {
    let d = midi - target;
    if (this.o.octaveFree) d = ((d % 12) + 18) % 12 - 6;
    return Math.abs(d) * 100;
  }

  /** Una trama: { midi: número|null, rms, t (ms) }. Devuelve { type: 'hit', i, k } | { type: 'wrong', pc } | null. */
  push({ midi, rms = 0, t }) {
    if (this.done) return null;
    const o = this.o;
    if (midi === null || midi === undefined || rms < o.floor) {
      this.released = true; this.cand = null; this.wrongStart = null; this.peak = 0;
      return null;
    }
    // bajón claro de volumen sobre la nota que sonaba: otro ataque
    if (rms > this.peak) this.peak = rms;
    else if (rms < this.peak * 0.45) { this.released = true; this.cand = null; this.peak = rms; }
    const tg = this.current;
    const tpc = ((Math.round(tg.midi) % 12) + 12) % 12;
    if (this.dist(midi, tg.midi) <= o.tolCents) {
      this.wrongStart = null;
      if (this.cand === null) this.cand = t;
      const repeat = this.lastHitPc === tpc;
      if (t - this.cand >= o.holdMs && (!repeat || this.released || t - this.lastHitT >= o.repeatMs)) {
        const k = this.pos;
        this.pos++; this.hits++;
        this.lastHitT = t; this.lastHitPc = tpc;
        this.released = false; this.cand = t; this.peak = rms;
        return { type: 'hit', i: tg.i, k };
      }
      return null;
    }
    // otra nota: si es la que acaba de acertar (sigue sonando), no es un error
    this.cand = null;
    const pc = ((Math.round(midi) % 12) + 12) % 12;
    if (pc === this.lastHitPc && !this.released) return null;
    if (pc !== this.wrongPc) { this.wrongPc = pc; this.wrongStart = t; return null; }
    if (this.wrongStart !== null && t - this.wrongStart >= o.wrongMs) {
      this.wrongStart = null; this.wrongs++;
      return { type: 'wrong', pc };
    }
    return null;
  }

  /** Estrellas al terminar: 3 casi sin fallos, 2 con algunos, 1 por llegar al final. */
  stars() {
    const n = Math.max(1, this.targets.length);
    const r = this.wrongs / n;
    return r <= 0.1 ? 3 : r <= 0.35 ? 2 : 1;
  }
}

/** Notas que hay que tocar a partir del orden de la partitura (índices de abcjs). */
export function followTargets(order) {
  const out = [];
  order.forEach((n, i) => { if (!n.rest && n.midi != null && !n.tiedFrom) out.push({ midi: n.midi, i }); });
  return out;
}

/** Hz → nota MIDI con decimales. */
export const hzToMidi = (f) => 69 + 12 * Math.log2(f / 440);

// Grafo de mezcla compartido por la reproducción en directo y la exportación.
import { barEvents, endingEvents } from '../music/styles.js';
import { rng } from '../music/theory.js';

export const TEMPOS = { lento: 0.75, normal: 1, rapido: 1.15 };

/** Impulso de sala generado aquí (propio, determinista). */
export function makeRoomIR(ctx, seconds = 1.6) {
  const sr = ctx.sampleRate;
  const len = Math.floor(seconds * sr);
  const ir = ctx.createBuffer(2, len, sr);
  for (let c = 0; c < 2; c++) {
    const r = rng(1234 + c);
    const d = ir.getChannelData(c);
    let lp = 0;
    for (let k = 0; k < len; k++) {
      const t = k / sr;
      const decay = Math.exp(-t / 0.42);
      const cutoff = 0.25 + 0.6 * Math.exp(-t / 0.3); // se oscurece con el tiempo
      lp += cutoff * ((r() * 2 - 1) - lp);
      d[k] = lp * decay * (t < 0.012 ? t / 0.012 : 1) * 0.6;
    }
  }
  return ir;
}

/** Estado de la base en un compás, aplicando la automatización (capas que entran/salen). */
export function stateAt(arr, bar) {
  const parts = new Set(arr.parts);
  let energy = arr.energy || 0;
  let rhythm = arr.rhythm || 0;
  for (const a of [...(arr.automation || [])].sort((x, y) => x.bar - y.bar)) {
    if (a.bar > bar) break;
    if (a.part) a.on ? parts.add(a.part) : parts.delete(a.part);
    if (a.energy !== undefined) energy = a.energy;
    if (a.rhythm !== undefined) rhythm = a.rhythm;
  }
  return { parts, energy, rhythm };
}

export class MixGraph {
  /**
   * @param {BaseAudioContext} ctx
   * @param {object} style
   * @param {object} o { vocalsPresent }
   */
  constructor(ctx, style, o = {}) {
    this.ctx = ctx;
    this.style = style;
    this.master = ctx.createGain();
    this.master.gain.value = 0.62; // margen: la mezcla no satura y el limitador apenas actúa
    // Limitador suave de seguridad: la mezcla final no satura.
    this.limiter = ctx.createDynamicsCompressor();
    this.limiter.threshold.value = -6;
    this.limiter.knee.value = 3;
    this.limiter.ratio.value = 12;
    this.limiter.attack.value = 0.003;
    this.limiter.release.value = 0.15;
    this.master.connect(this.limiter);
    this.output = this.limiter;

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = makeRoomIR(ctx);
    this.reverbRet = ctx.createGain();
    this.reverbRet.gain.value = 0.5;
    this.reverb.connect(this.reverbRet).connect(this.master);

    // Bus de la base con un hueco de ecualización para que violín y voz se entiendan.
    this.baseBus = ctx.createGain();
    this.carve = ctx.createBiquadFilter();
    this.carve.type = 'peaking';
    this.carve.frequency.value = 2400;
    this.carve.Q.value = 0.8;
    this.baseBus.connect(this.carve).connect(this.master);
    this.setVocalsPresent(!!o.vocalsPresent);

    this.tracksBus = ctx.createGain();
    this.tracksBus.connect(this.master);
    this.liveBus = ctx.createGain();
    this.liveBus.connect(this.master);

    this.parts = {};
    for (const [id, p] of Object.entries(style.parts)) {
      const g = ctx.createGain();
      g.gain.value = p.gain;
      const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (pan) { pan.pan.value = p.pan || 0; g.connect(pan).connect(this.baseBus); } else g.connect(this.baseBus);
      const send = ctx.createGain();
      send.gain.value = ['ritmo', 'palmas', 'bajo'].includes(id) ? 0.06 : id === 'guia' ? 0.25 : 0.2;
      g.connect(send).connect(this.reverb);
      this.parts[id] = g;
    }
  }

  setVocalsPresent(on) {
    // Con pistas propias la base baja 3 dB y deja hueco en 2,4 kHz.
    this.baseBus.gain.value = on ? 0.7 : 1;
    this.carve.gain.value = on ? -3.5 : 0;
  }

  /** Programa los eventos de un compás. Devuelve el número de notas. */
  scheduleBar(bank, arr, bar, t0, beatSec, { ending = false, mutedParts } = {}) {
    const st = stateAt(arr, bar);
    let count = 0;
    for (const pid of st.parts) {
      if (mutedParts?.has(pid) || !this.parts[pid]) continue;
      const evs = ending ? endingEvents(this.style, pid, arr.chords) : barEvents(this.style, pid, bar, { energy: st.energy, rhythm: st.rhythm, chords: arr.chords });
      for (const e of evs) {
        bank.play(this.ctx, this.parts[pid], e.i, e.n, t0 + e.t * beatSec, e.d * beatSec, e.v);
        count++;
      }
    }
    return count;
  }

  /** Conecta una pista grabada (buffer) con su volumen, panorama y ambiente. */
  trackChain(track) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.value = (track.volume ?? 1) * (track.matchGain ?? 1);
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) { pan.pan.value = track.pan || 0; g.connect(pan).connect(this.tracksBus); } else g.connect(this.tracksBus);
    if (track.reverb) {
      const s = ctx.createGain();
      s.gain.value = 0.35;
      g.connect(s).connect(this.reverb);
    }
    return g;
  }
}

export const barSeconds = (style, bpm) => (style.meter * 60) / bpm;

// Reproducción en directo: programador con anticipación, bucles, cuenta de entrada,
// metrónomo y cambios que entran siempre en el siguiente compás.
import { click } from './sampler.js';

const LOOKAHEAD = 0.25; // s
const TICK = 25; // ms

export class Transport {
  constructor(ctx, bank) {
    this.ctx = ctx;
    this.bank = bank;
    this.playing = false;
    this.marks = [];
    this.sources = [];
    this.metroBus = ctx.createGain();
    this.metroBus.gain.value = 0.6;
    this.metroBus.connect(ctx.destination); // fuera de la mezcla: nunca se exporta
    this.listeners = new Set();
  }

  on(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  emit(ev) { this.listeners.forEach((f) => f(ev)); }

  /**
   * @param {object} o
   *  graph, style, arr, bpm, fromBar, loop {start, end} | null, endBar (sin bucle), ending (bool),
   *  countIn (compases), metronome (bool), tracks [{buffer, startSec, node}], noteTracks [{notes, node}],
   *  mutedParts Set, startDelay
   */
  start(o) {
    this.stop();
    this.o = o;
    this.playing = true;
    this.bpm = o.bpm;
    this.pendingBpm = null;
    this.metronome = !!o.metronome;
    this.marks = [];
    const t = this.ctx.currentTime + (o.startDelay ?? 0.12);
    this.startTime = t;
    this.nextTime = t;
    this.countLeft = o.countIn || 0;
    this.nextBar = o.fromBar || 0;
    this.endingDone = false;
    this.firstBarTime = t + this.countLeft * this.barSec();
    this.scheduleTracks();
    this.timer = setInterval(() => this.pump(), TICK);
    this.pump();
    this.raf();
    return this.firstBarTime;
  }

  barSec(bpm = this.bpm) { return (this.o.style.meter * 60) / bpm; }
  beatSec(bpm = this.bpm) { return 60 / bpm; }

  setBpm(bpm) { this.pendingBpm = bpm; }
  setMetronome(on) { this.metronome = on; }

  scheduleTracks() {
    const o = this.o;
    if (!o.tracks?.length && !o.noteTracks?.length) return;
    // Las pistas grabadas solo suenan en reproducción lineal (tempo fijo).
    const songT0 = this.firstBarTime - (o.fromBar || 0) * this.barSec();
    for (const tr of o.tracks || []) {
      const at = songT0 + tr.startSec;
      const src = this.ctx.createBufferSource();
      src.buffer = tr.buffer;
      src.connect(tr.node);
      if (at >= this.ctx.currentTime) src.start(at);
      else {
        const off = this.ctx.currentTime - at + 0.05;
        if (off < tr.buffer.duration) src.start(this.ctx.currentTime + 0.05, off);
      }
      this.sources.push(src);
    }
    for (const nt of o.noteTracks || []) {
      for (const n of nt.notes) {
        const at = songT0 + n.t;
        if (at < this.ctx.currentTime) continue;
        const s = this.bank.play(this.ctx, nt.node, 'piano', n.n, at, n.d, n.v);
        if (s) this.sources.push(s);
      }
    }
  }

  pump() {
    if (!this.playing) return;
    const o = this.o;
    while (this.nextTime < this.ctx.currentTime + LOOKAHEAD) {
      if (this.pendingBpm && this.countLeft === 0) { this.bpm = this.pendingBpm; this.pendingBpm = null; this.emit({ type: 'tempo', bpm: this.bpm }); }
      const beat = this.beatSec();
      const t = this.nextTime;
      if (this.countLeft > 0) {
        for (let b = 0; b < o.style.meter; b++) click(this.ctx, this.metroBus, t + b * beat, b === 0, 0.75);
        this.marks.push({ time: t, bar: -this.countLeft, countIn: true, beat, meter: o.style.meter });
        this.countLeft--;
        this.nextTime += this.barSec();
        continue;
      }
      if (o.endBar !== undefined && this.nextBar >= o.endBar && !o.loop) {
        if (o.ending && !this.endingDone && o.arr) {
          o.graph.scheduleBar(this.bank, o.arr, this.nextBar, t, beat, { ending: true, mutedParts: o.mutedParts });
          this.marks.push({ time: t, bar: this.nextBar, ending: true, beat, meter: o.style.meter });
          this.endingDone = true;
          this.endAt = t + this.barSec() * 1.6;
        } else if (!this.endAt) this.endAt = t + 0.1;
        this.nextTime = Infinity;
        break;
      }
      if (o.arr && !o.noBase) o.graph.scheduleBar(this.bank, o.arr, this.nextBar, t, beat, { mutedParts: o.mutedParts });
      if (this.metronome) for (let b = 0; b < o.style.meter; b++) click(this.ctx, this.metroBus, t + b * beat, b === 0, 0.45);
      this.marks.push({ time: t, bar: this.nextBar, beat, meter: o.style.meter });
      if (this.marks.length > 64) this.marks.splice(0, this.marks.length - 64);
      this.nextTime += this.barSec();
      this.nextBar++;
      if (o.loop && this.nextBar >= o.loop.end) {
        this.nextBar = o.loop.start;
        this.emit({ type: 'loop' });
      }
    }
    if (this.endAt && this.ctx.currentTime > this.endAt) {
      this.stop();
      this.emit({ type: 'ended' });
    }
  }

  /** Posición audible (descontando la latencia de salida) para la parte visual. */
  position() {
    if (!this.playing) return null;
    const lat = (this.ctx.outputLatency || 0) + (this.ctx.baseLatency || 0);
    const now = this.ctx.currentTime - lat;
    let m = null;
    for (const k of this.marks) if (k.time <= now) m = k;
    if (!m) return { waiting: true };
    const beatF = (now - m.time) / m.beat;
    return { bar: m.bar, beat: Math.min(m.meter - 1, Math.floor(beatF)), frac: beatF - Math.floor(beatF), countIn: !!m.countIn, ending: !!m.ending, meter: m.meter, songTime: now };
  }

  raf() {
    if (!this.playing) return;
    const p = this.position();
    if (p) this.emit({ type: 'pos', ...p });
    this.rafId = requestAnimationFrame(() => this.raf());
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;
    clearInterval(this.timer);
    cancelAnimationFrame(this.rafId);
    for (const s of this.sources) { try { s.stop(); } catch { /* ya parado */ } }
    this.sources = [];
    // silencia lo ya programado
    if (this.o?.graph) {
      const g = this.o.graph.master;
      const t = this.ctx.currentTime;
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.linearRampToValueAtTime(0, t + 0.08);
    }
    this.endAt = null;
    this.emit({ type: 'stop' });
  }
}

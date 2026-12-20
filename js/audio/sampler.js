// Sampler: reproduce notas con muestras reales. Funciona con AudioContext y OfflineAudioContext,
// así la exportación usa exactamente el mismo código que la reproducción en directo.

const ENV = {
  piano: { a: 0.002, r: 0.45, rate: 1 },
  violin: { a: 0.05, r: 0.25 },
  sax: { a: 0.04, r: 0.2 },
  cello: { a: 0.09, r: 0.4 },
  violins: { a: 0.18, r: 0.6 },
  violas: { a: 0.16, r: 0.6 },
  choir: { a: 0.2, r: 0.6 },
  bass_up: { a: 0.003, r: 0.15 },
  bass_el: { a: 0.003, r: 0.08 },
  guitar_nylon: { a: 0.002, r: 0.3 },
  guitar_steel: { a: 0.002, r: 0.25 },
};

export class SampleBank {
  constructor(manifest, baseUrl = 'samples/') {
    this.manifest = manifest;
    this.baseUrl = baseUrl;
    this.buffers = new Map(); // archivo -> AudioBuffer
    this.loading = new Map();
  }

  /** Archivos necesarios para una lista de instrumentos (y 'perc' para la percusión). */
  filesFor(insts) {
    const files = new Set();
    for (const i of insts) {
      if (i === 'perc') Object.values(this.manifest.perc).forEach((f) => files.add(f));
      else Object.values(this.manifest.instruments[i]?.layers || {}).flat().forEach((s) => files.add(s.file));
    }
    return [...files];
  }

  async load(ctx, insts, onProgress) {
    const files = this.filesFor(insts).filter((f) => !this.buffers.has(f));
    let done = 0;
    await Promise.all(files.map(async (f) => {
      if (!this.loading.has(f)) {
        this.loading.set(f, (async () => {
          const res = await fetch(this.baseUrl + f);
          if (!res.ok) throw new Error('No se pudo cargar ' + f);
          const arr = await res.arrayBuffer();
          const buf = await decode(ctx, arr);
          this.buffers.set(f, trimLeading(ctx, buf));
        })().catch((e) => { this.loading.delete(f); throw e; }));
      }
      await this.loading.get(f);
      done++;
      onProgress?.(done / files.length);
    }));
  }

  pick(inst, midi, vel) {
    const layers = this.manifest.instruments[inst]?.layers;
    if (!layers) return null;
    const layer = layers.p && layers.f ? (vel < 0.5 ? layers.p : layers.f) : layers.f || layers.p;
    let best = null;
    for (const s of layer) {
      // preferimos subir la muestra (menos artefactos al bajar mucho)
      const dist = Math.abs(midi - s.midi) + (midi < s.midi ? 0.4 : 0);
      if (!best || dist < best.dist) best = { ...s, dist };
    }
    return best;
  }

  /** Programa una nota. Devuelve el nodo fuente (o null si falta la muestra). */
  play(ctx, out, inst, n, when, durSec, vel, opts = {}) {
    if (inst === 'perc') {
      const buf = this.buffers.get(this.manifest.perc[n]);
      if (!buf) return null;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const g = ctx.createGain();
      g.gain.value = Math.pow(vel, 1.4) * 1.6;
      src.connect(g).connect(out);
      src.start(Math.max(when, 0));
      return src;
    }
    const s = this.pick(inst, n, vel);
    if (!s) return null;
    const buf = this.buffers.get(s.file);
    if (!buf) return null;
    const env = ENV[inst] || { a: 0.01, r: 0.3 };
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = Math.pow(2, (n - s.midi) / 12);
    const g = ctx.createGain();
    const peak = Math.pow(vel, 1.5) * 1.5;
    const t0 = Math.max(when, 0);
    const release = opts.release ?? env.r;
    const end = t0 + Math.max(durSec, env.a + 0.02);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + env.a);
    g.gain.setValueAtTime(peak, end);
    g.gain.setTargetAtTime(0, end, release / 3);
    src.connect(g).connect(out);
    src.start(t0);
    src.stop(end + release * 2 + 0.05);
    return src;
  }
}

function decode(ctx, arr) {
  return new Promise((resolve, reject) => {
    // Safari antiguo solo admite la forma con callbacks
    const p = ctx.decodeAudioData(arr, resolve, reject);
    if (p && p.then) p.then(resolve, reject);
  });
}

/** Quita el silencio inicial que añade el códec MP3 (varía según el navegador). */
function trimLeading(ctx, buf) {
  const d = buf.getChannelData(0);
  let peak = 0;
  for (let k = 0; k < d.length; k++) peak = Math.max(peak, Math.abs(d[k]));
  const thr = peak * 0.004; // -48 dB respecto al pico
  let on = 0;
  while (on < d.length && Math.abs(d[on]) < thr) on++;
  on = Math.max(0, on - Math.round(buf.sampleRate * 0.001));
  if (on < 8) return buf;
  const out = ctx.createBuffer(buf.numberOfChannels, buf.length - on, buf.sampleRate);
  for (let c = 0; c < buf.numberOfChannels; c++) out.copyToChannel(buf.getChannelData(c).subarray(on), c);
  return out;
}

/** Clic de metrónomo sintetizado (nunca entra en grabaciones ni exportaciones). */
export function click(ctx, out, when, accent, vol = 0.5) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.frequency.value = accent ? 1760 : 1175;
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(vol * (accent ? 1 : 0.7), when + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, when + 0.06);
  o.connect(g).connect(out);
  o.start(when);
  o.stop(when + 0.08);
}

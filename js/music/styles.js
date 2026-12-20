// Las seis bases originales. Cada parte se genera compás a compás a partir del acorde,
// así que cualquier tempo mantiene la tonalidad (no se estira audio) y una capa nueva
// siempre encaja con el acorde, el compás y la velocidad.
import { parseChord, closeVoicing, bassNote, nearestWithPc, rng } from './theory.js';

// Evento: { t: pulso dentro del compás, d: duración en pulsos, n: nota MIDI o nombre de percusión,
//           v: intensidad 0-1, i: instrumento }

const hum = (seed) => {
  const r = rng(seed * 7919 + 13);
  return { v: (base, spread = 0.08) => Math.max(0.05, Math.min(1, base + (r() - 0.5) * 2 * spread)), t: (amt = 0.012) => (r() - 0.5) * 2 * amt, r };
};

// ---------------------------------------------------------------- capas comunes
function celloPart({ chord, next, energy, meter, bar }) {
  const h = hum(bar + 101);
  const root = bassNote(chord, 38);
  const r = root < 41 ? root + 12 : root; // registro cantable del chelo (Re2–Re3)
  if (!energy) return [{ t: 0, d: meter, n: r, v: h.v(0.55), i: 'cello' }];
  const c = parseChord(chord);
  const fifth = nearestWithPc((c.root + 7) % 12, r + 7);
  const nx = bassNote(next, 38);
  const approach = nearestWithPc(nx % 12, r) === r ? fifth : nearestWithPc((nx + 2) % 12, r + 2);
  if (meter === 3) return [{ t: 0, d: 2, n: r, v: h.v(0.68), i: 'cello' }, { t: 2, d: 1, n: fifth, v: h.v(0.55), i: 'cello' }];
  return [{ t: 0, d: 2, n: r, v: h.v(0.7), i: 'cello' }, { t: 2, d: 1.5, n: fifth, v: h.v(0.58), i: 'cello' }, { t: 3.5, d: 0.5, n: approach, v: h.v(0.5), i: 'cello' }];
}

function chorusPart({ chord, energy, meter, bar }) {
  const h = hum(bar + 202);
  const notes = closeVoicing(chord, 66, 3);
  const ev = [];
  for (const n of notes) {
    if (energy && meter === 4) {
      ev.push({ t: 0, d: 2, n, v: h.v(0.5), i: 'choir' }, { t: 2, d: 2, n, v: h.v(0.42), i: 'choir' });
    } else ev.push({ t: 0, d: meter, n, v: h.v(0.45), i: 'choir' });
  }
  return ev;
}

// La melodía guía suena con el saxofón alto (su registro real: Re♭3–La♭5); lo que se sale, con el piano.
// Con la flauta o la guitarra elegidas, la melodía suena con ellas (sample, registro real lo–hi).
const guideInst = (n) => (n >= 46 && n <= 82 ? 'sax' : 'piano');
function guidePart(melody, voice = null) {
  const pick = voice ? (n) => (n >= voice.lo && n <= voice.hi ? voice.sample : 'piano') : guideInst;
  return ({ barInLoop, bar }) => {
    const h = hum(bar + 303);
    return (melody[barInLoop % melody.length] || []).map(([t, d, n]) => ({ t: t + h.t(0.01), d, n, v: h.v(0.62, 0.06), i: pick(n) }));
  };
}

// ---------------------------------------------------------------- percusión reutilizable
const P = (t, n, v, h) => ({ t: t + (h ? h.t(0.008) : 0), d: 0.5, n, v: h ? h.v(v, 0.07) : v, i: 'perc' });

const RHYTHMS = {
  cine: [
    ({ energy, bar, barInLoop }) => { const h = hum(bar + 1); const e = [P(0, energy ? 'orch_kick' : 'orch_kick_soft', 0.7, h)]; if (energy) e.push(P(2, 'orch_kick_soft', 0.55, h), P(2.5, 'orch_kick_soft', 0.4, h)); for (const t of energy ? [1, 1.5, 3, 3.5] : [1, 3]) e.push(P(t, t % 1 ? 'snare_tap2' : 'snare_soft', energy ? 0.45 : 0.32, h)); if (barInLoop === 7) e.push({ t: 0, d: 4, n: 'swell', v: energy ? 0.7 : 0.45, i: 'perc' }); if (barInLoop === 0 && energy) e.push(P(0, 'crash_soft', 0.5, h)); return e; },
    ({ bar, barInLoop }) => { const h = hum(bar + 2); const e = [P(0, 'orch_kick', 0.65, h), P(1.5, 'orch_kick_soft', 0.4, h), P(2, 'orch_kick', 0.55, h)]; for (let t = 0; t < 4; t += 0.5) e.push(P(t, 'shaker', t % 1 ? 0.35 : 0.5, h)); if (barInLoop % 4 === 3) e.push(P(3, 'snare_soft', 0.45, h), P(3.25, 'snare_tap2', 0.4, h), P(3.5, 'snare_soft', 0.5, h), P(3.75, 'snare_tap2', 0.55, h)); return e; },
    ({ bar, barInLoop }) => { const h = hum(bar + 3); const e = [P(0, 'orch_kick_soft', 0.6, h), P(2.5, 'orch_kick_soft', 0.45, h)]; if (barInLoop % 2 === 0) e.push(P(0, 'triangle', 0.5, h)); e.push(P(1, 'rim', 0.3, h), P(3, 'rim', 0.3, h)); return e; },
  ],
  vals: [
    ({ bar, energy }) => { const h = hum(bar + 4); return [P(0, 'orch_kick_soft', 0.55, h), P(1, 'snare_soft', energy ? 0.4 : 0.28, h), P(2, 'snare_soft', energy ? 0.4 : 0.28, h), ...(energy ? [P(0, 'triangle', 0.35, h)] : [])]; },
    ({ bar }) => { const h = hum(bar + 5); return [P(0, 'orch_kick_soft', 0.55, h), P(1, 'shaker', 0.45, h), P(1.5, 'shaker2', 0.3, h), P(2, 'shaker', 0.45, h), P(2.5, 'shaker2', 0.3, h)]; },
  ],
  pop: [
    ({ energy, bar, barInLoop }) => { const h = hum(bar + 6); const e = [P(0, 'kick', 0.85, h), P(2, 'kick', 0.8, h), P(1, 'snare', energy ? 0.8 : 0.6, h), P(3, 'snare', energy ? 0.85 : 0.62, h)]; if (energy) e.push(P(2.5, 'kick', 0.6, h)); for (let t = 0; t < 4; t += 0.5) e.push(P(t, t === 3.5 && energy ? 'hat_open' : 'hat', t % 1 ? 0.45 : 0.65, h)); if (barInLoop === 7 && energy) e.push(P(3.5, 'snare', 0.6, h), P(3.75, 'snare', 0.7, h)); return e; },
    ({ bar }) => { const h = hum(bar + 7); const e = [P(0, 'kick', 0.8, h), P(1.5, 'kick', 0.6, h), P(2.5, 'kick', 0.7, h), P(1, 'snare', 0.7, h), P(3, 'snare', 0.7, h)]; for (let t = 0; t < 4; t += 0.25) e.push(P(t, 'hat', t % 0.5 ? 0.3 : 0.5, h)); return e; },
    ({ bar }) => { const h = hum(bar + 8); const e = [P(0, 'kick', 0.8, h), P(1, 'kick', 0.7, h), P(2, 'kick', 0.8, h), P(3, 'kick', 0.7, h), P(1, 'clap', 0.5, h), P(3, 'clap', 0.5, h)]; for (let t = 0.5; t < 4; t += 1) e.push(P(t, 'hat_open', 0.4, h)); return e; },
  ],
  cajon: [
    ({ energy, bar }) => { const h = hum(bar + 9); const e = [P(0, 'cajon_bass', 0.8, h), P(1, 'cajon_slap', 0.75, h), P(2.5, 'cajon_bass', 0.6, h), P(3, 'cajon_slap', 0.8, h)]; if (energy) e.push(P(1.75, 'cajon_slap', 0.3, h), P(2, 'cajon_bass', 0.5, h), P(3.75, 'cajon_slap', 0.35, h)); for (let t = 0; t < 4; t += 0.5) e.push(P(t, 'shaker', t % 1 ? 0.25 : 0.35, h)); return e; },
    ({ bar }) => { const h = hum(bar + 10); return [P(0, 'cajon_bass', 0.8, h), P(0.75, 'cajon_bass', 0.5, h), P(1, 'cajon_slap', 0.7, h), P(2, 'cajon_bass', 0.7, h), P(2.5, 'cajon_slap', 0.4, h), P(3, 'cajon_slap', 0.8, h), P(3.5, 'cajon_slap', 0.35, h)]; },
  ],
  latin: [
    ({ energy, bar, barInLoop }) => {
      const h = hum(bar + 11); const e = [];
      // tumbao de conga + clave 2-3 + maracas
      e.push(P(0, 'conga_tap', 0.4, h), P(1, 'conga_tap', 0.35, h), P(1.5, 'conga', 0.45, h), P(2, 'conga_tap', 0.4, h), P(3, 'conga', 0.55, h), P(3.5, 'tumba', 0.6, h));
      const clave = barInLoop % 2 === 0 ? [1, 2] : [0, 1.5, 3];
      for (const t of clave) e.push(P(t, 'claves', energy ? 0.5 : 0.38, h));
      for (let t = 0; t < 4; t += 0.5) e.push(P(t, 'shaker', t % 1 ? 0.3 : 0.42, h));
      e.push(P(0, 'kick', energy ? 0.45 : 0.32, h));
      return e;
    },
    ({ bar }) => { const h = hum(bar + 12); const e = [P(0, 'quinto', 0.4, h), P(0.75, 'conga_tap', 0.3, h), P(1.5, 'conga', 0.45, h), P(2.5, 'tumba', 0.55, h), P(3, 'conga', 0.5, h), P(3.5, 'tumba', 0.55, h), P(1, 'rim', 0.35, h), P(2.5, 'rim', 0.3, h)]; for (let t = 0; t < 4; t += 0.5) e.push(P(t, 'shaker', 0.3, h)); return e; },
  ],
};

function rhythmPart(kind) {
  return (ctx) => {
    const list = RHYTHMS[kind];
    return list[ctx.rhythm % list.length](ctx);
  };
}

function clapPart({ energy, bar, meter }) {
  const h = hum(bar + 404);
  if (meter === 3) return [P(1, 'clap', 0.4, h), P(2, 'clap', 0.4, h)];
  const e = [P(1, 'clap', energy ? 0.7 : 0.5, h), P(3, 'clap', energy ? 0.7 : 0.5, h)];
  if (energy && bar % 2 === 1) e.push(P(3.5, 'clap', 0.4, h));
  return e;
}

// ---------------------------------------------------------------- piano
function filmPiano({ chord, energy, bar, meter }) {
  const h = hum(bar + 21);
  const lh = bassNote(chord, 38);
  const lhN = lh < 43 ? lh + 12 : lh;
  const v = closeVoicing(chord, 67, 3);
  const top = v[v.length - 1] + 12 > 84 ? v[0] + 12 : v[0] + 12;
  const arp = [v[0], v[1], v[2], top, v[2], v[1], v[2], v[1]];
  const ev = [{ t: 0, d: meter, n: lhN, v: h.v(0.55), i: 'piano' }];
  if (energy) ev.push({ t: 0, d: meter, n: lhN - 12 >= 33 ? lhN - 12 : lhN + 7, v: h.v(0.45), i: 'piano' });
  for (let k = 0; k < meter * 2; k++) ev.push({ t: k * 0.5 + h.t(0.01), d: 1.2, n: arp[k % 8], v: h.v(k % 4 === 0 ? 0.52 : 0.4) * (energy ? 1.15 : 1), i: 'piano' });
  return ev;
}

function balladPiano({ chord, energy, bar, meter }) {
  const h = hum(bar + 22);
  const lh = bassNote(chord, 40);
  const v = closeVoicing(chord, 64, 3);
  const fifth = nearestWithPc((parseChord(chord).root + 7) % 12, lh + 6);
  const ev = [{ t: 0, d: meter, n: lh, v: h.v(0.5), i: 'piano' }, { t: 0.02, d: 2, n: fifth > 59 ? fifth - 12 : fifth, v: h.v(0.32), i: 'piano' }];
  const hits = energy ? [0, 1, 1.5, 2, 3, 3.5] : [0, 1, 2, 3];
  hits.forEach((t, k) => ev.push({ t: t + h.t(0.012), d: 1.5, n: v[k % 3 === 0 ? 0 : k % 3], v: h.v(0.36 + (t === 0 ? 0.1 : 0)), i: 'piano' }));
  ev.push({ t: 0, d: meter, n: v[2] + 12 <= 84 ? v[2] + 12 : v[2], v: h.v(0.28), i: 'piano' });
  return ev;
}

function waltzPiano({ chord, energy, bar }) {
  const h = hum(bar + 23);
  const b = bassNote(chord, 38);
  const v = closeVoicing(chord, 62, 3);
  let alt = nearestWithPc((parseChord(chord).root + 7) % 12, b + 5);
  if (alt > 55) alt -= 12;
  const ev = [{ t: 0, d: 1, n: bar % 2 ? alt : b, v: h.v(0.6), i: 'piano' }];
  for (const t of [1, 2]) for (const n of v) ev.push({ t: t + h.t(0.008), d: 0.8, n, v: h.v(energy ? 0.42 : 0.32), i: 'piano' });
  if (energy) ev.push({ t: 0, d: 3, n: v[2] + 12, v: h.v(0.4), i: 'piano' });
  return ev;
}

function latinPiano({ chord, energy, bar, barInLoop }) {
  const h = hum(bar + 24);
  const v = closeVoicing(chord, 62, 4);
  const hits = barInLoop % 2 === 0 ? [0, 1.5, 3] : [0.5, 2, 3.5];
  const ev = [];
  for (const t of hits) for (const n of v) ev.push({ t: t + h.t(0.006), d: 0.45, n, v: h.v(energy ? 0.5 : 0.38), i: 'piano' });
  if (energy) for (const t of hits) ev.push({ t, d: 0.45, n: v[v.length - 1] + 12 <= 86 ? v[0] + 12 : v[0], v: h.v(0.35), i: 'piano' });
  return ev;
}

// ---------------------------------------------------------------- cuerdas
function strings({ chord, energy, bar, meter }) {
  const h = hum(bar + 31);
  const va = closeVoicing(chord, 60, 3);
  const top = nearestWithPc(parseChord(chord).pcs[energy ? 1 : 2], energy ? 79 : 72);
  const ev = va.map((n) => ({ t: 0, d: meter, n, v: h.v(energy ? 0.6 : 0.48), i: 'violas' }));
  ev.push({ t: 0, d: meter, n: top, v: h.v(energy ? 0.62 : 0.45), i: 'violins' });
  if (energy) ev.push({ t: 0, d: meter, n: top - 12, v: h.v(0.45), i: 'violins' });
  return ev;
}

// ---------------------------------------------------------------- guitarras y bajos
function strum(chord, t, down, vel, inst, h, lo = 45) {
  const c = parseChord(chord);
  const notes = [bassNote(chord, lo)];
  for (let m = notes[0] + 1; notes.length < 6 && m < notes[0] + 26; m++) if (c.pcs.includes(m % 12) && m - notes[notes.length - 1] >= 3) notes.push(m);
  const order = down ? notes : [...notes].reverse().slice(0, 4);
  return order.map((n, k) => ({ t: t + k * 0.022 + h.t(0.006), d: 1.2, n, v: h.v(vel * (down ? 1 : 0.75)), i: inst }));
}

function acousticStrum({ chord, energy, bar }) {
  const h = hum(bar + 41);
  const pat = energy ? [[0, 1], [1, 1], [1.5, 0], [2.5, 0], [3, 1], [3.5, 0]] : [[0, 1], [1.5, 0], [2, 1], [3, 1], [3.5, 0]];
  return pat.flatMap(([t, d]) => strum(chord, t, d, energy ? 0.62 : 0.5, 'guitar_steel', h, 40));
}

function popGuitar({ chord, energy, bar }) {
  const h = hum(bar + 42);
  const pat = energy ? [[0, 1], [0.5, 0], [1, 1], [1.5, 0], [2, 1], [2.5, 0], [3, 1], [3.5, 0]] : [[0, 1], [1, 1], [1.5, 0], [2.5, 0], [3, 1]];
  return pat.flatMap(([t, d]) => strum(chord, t, d, energy ? 0.5 : 0.42, 'guitar_steel', h, 43));
}

function nylonPick({ chord, energy, bar, meter }) {
  const h = hum(bar + 43);
  const b = bassNote(chord, 40);
  const v = closeVoicing(chord, 60, 3);
  const f5 = nearestWithPc((parseChord(chord).root + 7) % 12, b + 6);
  const seq = energy ? [b, v[0], v[1], v[2], v[1], v[0], v[2], v[1]] : [b, v[1], v[2], v[1], f5 <= 59 ? f5 : v[0], v[1], v[2], v[1]];
  return seq.slice(0, meter * 2).map((n, k) => ({ t: k * 0.5 + h.t(0.01), d: 1.6, n, v: h.v(k === 0 ? 0.55 : 0.4), i: 'guitar_nylon' }));
}

function warmBass({ chord, next, energy, bar, meter }) {
  const h = hum(bar + 51);
  const r = bassNote(chord, 31);
  const c = parseChord(chord);
  const fifth = nearestWithPc((c.root + 7) % 12, r + 5);
  if (!energy) return [{ t: 0, d: 2, n: r, v: h.v(0.7), i: 'bass_up' }, { t: 2, d: 2, n: fifth, v: h.v(0.55), i: 'bass_up' }];
  const nx = bassNote(next, 31);
  return [{ t: 0, d: 1.5, n: r, v: h.v(0.75), i: 'bass_up' }, { t: 1.5, d: 0.5, n: r, v: h.v(0.5), i: 'bass_up' }, { t: 2, d: 1, n: fifth, v: h.v(0.6), i: 'bass_up' }, { t: 3, d: 1, n: nearestWithPc((nx + 11) % 12, r + 2), v: h.v(0.55), i: 'bass_up' }];
}

function popBass({ chord, energy, bar }) {
  const h = hum(bar + 52);
  const r = bassNote(chord, 33);
  const fifth = r + 7;
  const pat = energy ? [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5].map((t, k) => [t, k === 6 ? fifth : k === 7 ? r + 12 : r]) : [[0, r], [1.5, r], [2, fifth], [3, r]];
  return pat.map(([t, n]) => ({ t: t + h.t(0.006), d: energy ? 0.45 : 0.9, n, v: h.v(t % 1 ? 0.6 : 0.78), i: 'bass_el' }));
}

function latinBass({ chord, next, bar }) {
  const h = hum(bar + 53);
  const r = bassNote(chord, 33);
  const fifth = nearestWithPc((parseChord(chord).root + 7) % 12, r + 5);
  return [{ t: 0, d: 1.4, n: r, v: h.v(0.72), i: 'bass_up' }, { t: 1.5, d: 0.5, n: fifth, v: h.v(0.55), i: 'bass_up' }, { t: 2, d: 1.4, n: fifth, v: h.v(0.6), i: 'bass_up' }, { t: 3.5, d: 0.5, n: bassNote(next, 33), v: h.v(0.55), i: 'bass_up' }];
}

function waltzBass({ chord, bar }) {
  const h = hum(bar + 54);
  return [{ t: 0, d: 2.8, n: bassNote(chord, 31), v: h.v(0.55), i: 'bass_up' }];
}

// ---------------------------------------------------------------- melodías guía (originales)
// [pulso, duración, nota MIDI]; registro de violín en primera posición (Sol3–Si5).
const MEL_PELICULA = [
  [[0, 2, 78], [2, 1, 76], [3, 1, 74]], [[0, 3, 76], [3, 1, 69]], [[0, 2, 74], [2, 1, 73], [3, 1, 71]], [[0, 2, 71], [2, 1, 74], [3, 1, 79]],
  [[0, 2, 79], [2, 1, 78], [3, 1, 76]], [[0, 2, 78], [2, 2, 74]], [[0, 1, 76], [1, 1, 78], [2, 2, 79]], [[0, 3, 76], [3, 1, 73]],
];
const MEL_TRANQUILO = [
  [[0, 1.5, 71], [1.5, 0.5, 74], [2, 2, 79]], [[0, 2, 78], [2, 2, 74]], [[0, 1.5, 76], [1.5, 0.5, 74], [2, 2, 71]], [[0, 3, 72], [3, 1, 71]],
  [[0, 2, 74], [2, 1, 71], [3, 1, 67]], [[0, 2, 72], [2, 2, 76]], [[0, 1, 76], [1, 1, 74], [2, 2, 72]], [[0, 3, 74], [3, 1, 69]],
];
const MEL_POP = [
  [[0, 1, 76], [1, 1, 76], [2, 1, 79], [3, 1, 76]], [[0, 2, 74], [2, 1, 71], [3, 1, 74]], [[0, 1, 72], [1, 1, 72], [2, 1, 76], [3, 1, 72]], [[0, 3, 69], [3, 1, 72]],
  [[0, 1, 76], [1, 1, 76], [2, 1, 79], [3, 1, 81]], [[0, 2, 79], [2, 2, 74]], [[0, 1, 77], [1, 1, 76], [2, 1, 74], [3, 1, 72]], [[0, 3, 74], [3, 1, 71]],
];
const MEL_VALS = [
  [[0, 2, 74], [2, 1, 71]], [[0, 2, 74], [2, 1, 69]], [[0, 1, 67], [1, 1, 71], [2, 1, 76]], [[0, 3, 76]],
  [[0, 2, 74], [2, 1, 79]], [[0, 2, 78], [2, 1, 74]], [[0, 1, 71], [1, 1, 74], [2, 1, 72]], [[0, 3, 69]],
];
const MEL_ACUSTICA = [
  [[0, 1.5, 71], [1.5, 1.5, 71], [3, 1, 74]], [[0, 2, 72], [2, 2, 67]], [[0, 1.5, 74], [1.5, 1.5, 74], [3, 1, 79]], [[0, 3, 78], [3, 1, 74]],
  [[0, 1.5, 71], [1.5, 1.5, 76], [3, 1, 74]], [[0, 2, 72], [2, 2, 76]], [[0, 1, 74], [1, 1, 71], [2, 2, 67]], [[0, 4, 66]],
];
const MEL_LATINA = [
  [[0, 1.5, 78], [1.5, 1, 76], [2.5, 1.5, 74]], [[0, 3, 73], [3, 1, 74]], [[0, 1.5, 76], [1.5, 1, 74], [2.5, 1.5, 71]], [[0, 4, 73]],
  [[0, 1.5, 81], [1.5, 1, 78], [2.5, 1.5, 76]], [[0, 3, 74], [3, 1, 78]], [[0, 1.5, 79], [1.5, 1, 78], [2.5, 1.5, 76]], [[0, 4, 76]],
];

// ---------------------------------------------------------------- catálogo
const COMMON = {
  chelo: { label: 'Chelo', emoji: '🎻', gen: celloPart, gain: 0.8, pan: -0.25, layer: 'Añadir chelo' },
  coros: { label: 'Coros', emoji: '👄', gen: chorusPart, gain: 0.6, pan: 0.2, layer: 'Añadir coros' },
};

export const STYLES = [
  {
    id: 'pelicula', name: 'De película', emoji: '🎬', color: '#7c5cff', bpm: 76, meter: 4, key: { tonic: 2, minor: false },
    desc: 'Piano, chelo, cuerdas y percusión suave',
    chords: ['D', 'A/C#', 'Bm', 'G', 'Em7', 'D/F#', 'G', 'A'],
    parts: {
      piano: { label: 'Piano', emoji: '🎹', gen: filmPiano, gain: 0.85, pan: 0.1 },
      chelo: { ...COMMON.chelo, gain: 0.85 },
      cuerdas: { label: 'Cuerdas', emoji: '🎻', gen: strings, gain: 0.7, pan: 0.3 },
      ritmo: { label: 'Percusión', emoji: '🥁', gen: rhythmPart('cine'), gain: 0.8, pan: 0, rhythms: 3 },
      coros: COMMON.coros,
      guia: { label: 'Melodía de ejemplo', emoji: '🎼', gen: guidePart(MEL_PELICULA), gain: 0.75, pan: -0.1 },
    },
    on: ['piano', 'chelo', 'cuerdas', 'ritmo'],
    variants: true,
  },
  {
    id: 'tranquilo', name: 'Piano tranquilo', emoji: '🌙', color: '#3aa7c9', bpm: 72, meter: 4, key: { tonic: 7, minor: false },
    desc: 'Piano, guitarra acústica y bajo cálido',
    chords: ['G', 'D/F#', 'Em7', 'Cmaj7', 'G/B', 'C', 'Am7', 'D'],
    parts: {
      piano: { label: 'Piano', emoji: '🎹', gen: balladPiano, gain: 0.85, pan: -0.1 },
      guitarra: { label: 'Guitarra', emoji: '🎸', gen: nylonPick, gain: 0.7, pan: 0.35 },
      bajo: { label: 'Bajo', emoji: '🎸', gen: warmBass, gain: 0.85, pan: 0 },
      chelo: COMMON.chelo,
      ritmo: { label: 'Ritmo', emoji: '🥁', gen: rhythmPart('cine'), gain: 0.6, pan: 0, rhythms: 3 },
      coros: COMMON.coros,
      guia: { label: 'Melodía de ejemplo', emoji: '🎼', gen: guidePart(MEL_TRANQUILO), gain: 0.75, pan: -0.1 },
    },
    on: ['piano', 'guitarra', 'bajo'],
    variants: true,
  },
  {
    id: 'pop', name: 'Pop alegre', emoji: '☀️', color: '#ff8a3d', bpm: 108, meter: 4, key: { tonic: 0, minor: false },
    desc: 'Batería, bajo, guitarra y palmas',
    chords: ['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G'],
    parts: {
      ritmo: { label: 'Batería', emoji: '🥁', gen: rhythmPart('pop'), gain: 0.85, pan: 0, rhythms: 3 },
      bajo: { label: 'Bajo', emoji: '🎸', gen: popBass, gain: 0.8, pan: 0 },
      guitarra: { label: 'Guitarra', emoji: '🎸', gen: popGuitar, gain: 0.6, pan: -0.35 },
      palmas: { label: 'Palmas', emoji: '👏', gen: clapPart, gain: 0.7, pan: 0.3 },
      chelo: COMMON.chelo,
      coros: COMMON.coros,
      guia: { label: 'Melodía de ejemplo', emoji: '🎼', gen: guidePart(MEL_POP), gain: 0.75, pan: 0.1 },
    },
    on: ['ritmo', 'bajo', 'guitarra', 'palmas'],
    variants: true,
  },
  {
    id: 'vals', name: 'Vals', emoji: '💃', color: '#e85d9a', bpm: 132, meter: 3, key: { tonic: 7, minor: false },
    desc: 'Piano y cuerdas en tres tiempos',
    chords: ['G', 'D/F#', 'Em', 'C', 'G/D', 'D', 'G', 'D7'],
    parts: {
      piano: { label: 'Piano', emoji: '🎹', gen: waltzPiano, gain: 0.85, pan: -0.1 },
      cuerdas: { label: 'Cuerdas', emoji: '🎻', gen: strings, gain: 0.7, pan: 0.25 },
      chelo: COMMON.chelo,
      bajo: { label: 'Contrabajo', emoji: '🎻', gen: waltzBass, gain: 0.7, pan: 0 },
      ritmo: { label: 'Ritmo', emoji: '🥁', gen: rhythmPart('vals'), gain: 0.6, pan: 0, rhythms: 2 },
      coros: COMMON.coros,
      guia: { label: 'Melodía de ejemplo', emoji: '🎼', gen: guidePart(MEL_VALS), gain: 0.75, pan: 0.1 },
    },
    on: ['piano', 'cuerdas'],
    variants: true,
  },
  {
    id: 'acustica', name: 'Acústica', emoji: '🏕️', color: '#4caf6a', bpm: 92, meter: 4, key: { tonic: 4, minor: true },
    desc: 'Guitarra, cajón y bajo',
    chords: ['Em', 'C', 'G', 'D', 'Em', 'C', 'G', 'D/F#'],
    parts: {
      guitarra: { label: 'Guitarra', emoji: '🎸', gen: acousticStrum, gain: 0.65, pan: -0.2 },
      ritmo: { label: 'Cajón', emoji: '🥁', gen: rhythmPart('cajon'), gain: 0.85, pan: 0.1, rhythms: 2 },
      bajo: { label: 'Bajo', emoji: '🎸', gen: warmBass, gain: 0.85, pan: 0 },
      chelo: COMMON.chelo,
      coros: COMMON.coros,
      guia: { label: 'Melodía de ejemplo', emoji: '🎼', gen: guidePart(MEL_ACUSTICA), gain: 0.75, pan: 0.15 },
    },
    on: ['guitarra', 'ritmo', 'bajo'],
    variants: true,
  },
  {
    id: 'latina', name: 'Latina suave', emoji: '🌴', color: '#f2b705', bpm: 100, meter: 4, key: { tonic: 2, minor: false },
    desc: 'Piano, bajo, percusión y palmas',
    chords: ['Dmaj7', 'Bm7', 'Em7', 'A7', 'Dmaj7', 'Bm7', 'Em7', 'A7'],
    parts: {
      piano: { label: 'Piano', emoji: '🎹', gen: latinPiano, gain: 0.75, pan: -0.15 },
      bajo: { label: 'Bajo', emoji: '🎸', gen: latinBass, gain: 0.85, pan: 0 },
      ritmo: { label: 'Percusión', emoji: '🪘', gen: rhythmPart('latin'), gain: 0.8, pan: 0.15, rhythms: 2 },
      palmas: { label: 'Palmas', emoji: '👏', gen: clapPart, gain: 0.55, pan: 0.3 },
      chelo: COMMON.chelo,
      coros: COMMON.coros,
      guia: { label: 'Melodía de ejemplo', emoji: '🎼', gen: guidePart(MEL_LATINA), gain: 0.75, pan: 0.1 },
    },
    on: ['piano', 'bajo', 'ritmo', 'palmas'],
    variants: true,
  },
];

/**
 * Base con acordes propios: "Empezar sin base", los arreglos de "Acompaña mi melodía"
 * y las canciones del repertorio (que traen su melodía guía, su compás y su tempo).
 * chords: un acorde por compás; puede ser texto, null (anacrusa, sin armonía) o
 *         una lista [{ c, at }] si el acorde cambia dentro del compás.
 */
export function customStyle({ from, chords, bpm, meter, key, name, melody, pieceId, voice = null }) {
  const src = STYLES.find((s) => s.id === from);
  const parts = { ...src.parts };
  delete parts.guia;
  const m = meter || src.meter;
  if (melody) parts.guia = { label: 'Melodía', emoji: '🎼', gen: guidePart(melody, voice), gain: 0.8, pan: -0.05 };
  // en 3/4 la percusión de las bases de 4/4 se cambia por la del vals
  if (m === 3 && parts.ritmo && src.meter !== 3) parts.ritmo = { ...parts.ritmo, gen: rhythmPart('vals'), rhythms: 2 };
  const tonic = [...chords].reverse().map((c) => chordOf(c, Infinity)).find(Boolean) || src.chords[0];
  return { ...src, id: 'custom:' + from, name: name || src.name, chords, bpm, meter: m, key: key || src.key, parts, custom: true, from, pieceId, tonicChord: tonic, guideSample: voice?.sample || 'sax' };
}

/** Acorde que suena en un compás (texto, null o lista [{ c, at }]) en el pulso `beat`. */
export function chordOf(entry, beat = 0) {
  if (!entry) return null;
  if (typeof entry === 'string') return entry;
  let c = entry[0].c;
  for (const s of entry) if (s.at <= beat + 1e-6) c = s.c;
  return c;
}

export const getStyle = (id, custom) => (id?.startsWith('custom:') && custom ? customStyle(custom) : STYLES.find((s) => s.id === id));

/** Eventos de una parte en un compás absoluto. */
export function barEvents(style, partId, absBar, { energy = 0, rhythm = 0, chords } = {}) {
  const part = style.parts[partId];
  if (!part) return [];
  const prog = chords || style.chords;
  const barInLoop = absBar % prog.length;
  const meter = style.meter;
  const entry = prog[barInLoop];
  const nextEntry = prog[(barInLoop + 1) % prog.length];
  const next = chordOf(nextEntry, 0) || style.tonicChord || chordOf(entry, Infinity);
  const ctx = { energy, rhythm, bar: absBar, barInLoop, meter, next };
  const inBar = (e) => e.t >= -0.05 && e.t < meter;
  // compás sin armonía (anacrusa): solo la percusión y la melodía guía
  if (!entry) {
    const evs = part.gen({ ...ctx, chord: style.tonicChord || 'C' }).filter(inBar);
    return partId === 'guia' ? evs : evs.filter((e) => e.i === 'perc');
  }
  if (typeof entry === 'string' || partId === 'guia') return part.gen({ ...ctx, chord: chordOf(entry, 0) }).filter(inBar);
  // varios acordes en el compás: cada tramo toma lo que la parte tocaría con su acorde;
  // lo que venía sonando se vuelve a atacar al cambiar de acorde. La percusión no depende del acorde.
  const segs = entry.map((s, k) => ({ c: s.c, a: s.at, b: k + 1 < entry.length ? entry[k + 1].at : meter }));
  const out = [];
  segs.forEach((sg, k) => {
    for (const e of part.gen({ ...ctx, chord: sg.c }).filter(inBar)) {
      if (e.i === 'perc') { if (k === 0) out.push(e); continue; }
      if (e.t >= sg.a - 0.05 && e.t < sg.b) out.push({ ...e, d: Math.min(e.d, sg.b - e.t + 0.08) });
      else if (e.t < sg.a && e.t + e.d > sg.a + 0.1) out.push({ ...e, t: sg.a, d: Math.min(e.t + e.d, sg.b) - sg.a + 0.08, v: e.v * 0.9 });
    }
  });
  return out;
}

/** Compás final: acorde de tónica sostenido para cerrar la canción. */
export function endingEvents(style, partId, chords) {
  const prog = chords || style.chords;
  const tonic = style.tonicChord || chordOf(prog[0], 0) || 'C';
  const m = style.meter;
  const inst = { piano: 'piano', cuerdas: 'violas', chelo: 'cello', coros: 'choir', guitarra: style.id === 'tranquilo' ? 'guitar_nylon' : 'guitar_steel', bajo: style.id === 'pop' ? 'bass_el' : 'bass_up' }[partId];
  if (partId === 'ritmo') return [{ t: 0, d: 1, n: style.id === 'pop' ? 'kick' : style.id === 'acustica' ? 'cajon_bass' : 'orch_kick_soft', v: 0.6, i: 'perc' }, { t: 0, d: 4, n: 'crash_soft', v: 0.35, i: 'perc' }];
  if (!inst) return [];
  if (partId === 'chelo') return [{ t: 0, d: m * 1.5, n: bassNote(tonic, 38) < 41 ? bassNote(tonic, 38) + 12 : bassNote(tonic, 38), v: 0.55, i: inst }];
  if (partId === 'bajo') return [{ t: 0, d: m * 1.5, n: bassNote(tonic, 31), v: 0.6, i: inst }];
  const center = partId === 'coros' ? 66 : partId === 'cuerdas' ? 62 : 64;
  const notes = closeVoicing(tonic, center, 3);
  if (partId === 'piano') notes.push(bassNote(tonic, 38), notes[0] + 12);
  return notes.map((n, k) => ({ t: partId === 'guitarra' ? k * 0.03 : 0, d: m * 1.5, n, v: 0.45, i: inst }));
}

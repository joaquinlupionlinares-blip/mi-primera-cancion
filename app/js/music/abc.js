// Lector de un subconjunto de la notación ABC, usado por el repertorio y por «Escribir mi melodía».
// De un mismo texto salen: la partitura (que dibuja abcjs), las notas para la melodía guía,
// los acordes compás a compás para la base y las comprobaciones (compases completos, tesitura).
//
// Admite: notas A-G a-g con , y ', alteraciones ^ _ =, duraciones (2, 3/2, /, /2), silencios z,
// ligaduras -, puntillo partido > <, tresillos (3, acordes entre comillas "Am", barras | || |].
import { parseChord } from './theory.js';

const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const SOLFEO = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
const LETTER_FIFTHS = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, F: -1 };
const EPS = 1e-6;

/** Armadura de una tonalidad ABC ('D', 'Am', 'Bb', 'F#m'): { acc: {F: 1, C: 1}, fifths, tonicPc, minor } */
export function keySignature(key) {
  const m = /^([A-G])([b#]?)(m?)$/.exec(key);
  if (!m) throw new Error('Tonalidad no válida: ' + key);
  const tonicPc = (LETTER_PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12;
  const minor = m[3] === 'm';
  // por el nombre (letra y alteración), como se cuenta en música: Re♭ = 5 bemoles, Sol♭ = 6 bemoles,
  // Do♯ = 7 sostenidos, Mi♭ menor = 6 bemoles. (Antes, por el sonido de la tónica: Re♭ salía sin
  // armadura y Sol♭ con 6 sostenidos, y la app leía y escribía notas distintas de las que dibuja abcjs.)
  let n = LETTER_FIFTHS[m[1]] + (m[2] === '#' ? 7 : m[2] === 'b' ? -7 : 0) - (minor ? 3 : 0);
  if (n > 7) n -= 12; // tonos teóricos (Re♭ menor, La♯ mayor…): su enarmónico
  if (n < -7) n += 12;
  const acc = {};
  for (let i = 0; i < Math.abs(n); i++) acc[(n > 0 ? 'FCGDAEB' : 'BEADGCF')[i]] = n > 0 ? 1 : -1;
  return { acc, fifths: n, tonicPc, minor };
}

/** Dedo en primera posición del violín (0 = cuerda al aire). null si no se toca en primera posición. */
export function violinFinger(m) {
  if (m < 55 || m > 83) return null;
  const open = [55, 62, 69, 76];
  const s = m >= 76 ? 3 : m >= 69 ? 2 : m >= 62 ? 1 : 0;
  return [0, 1, 1, 2, 2, 3, 3, 4][m - open[s]];
}
export const VIOLIN_STRING_NAMES = ['Sol', 'Re', 'La', 'Mi'];
export const violinString = (m) => (m >= 76 ? 3 : m >= 69 ? 2 : m >= 62 ? 1 : 0);

function readLen(s, i) {
  const m = /^(\d*)(?:(\/+)(\d*))?/.exec(s.slice(i));
  let num = m[1] ? Number(m[1]) : 1;
  let den = 1;
  if (m[2]) den = m[3] ? Number(m[3]) * 2 ** (m[2].length - 1) : 2 ** m[2].length;
  return { len: num / den, used: m[0].length };
}

/** Separa el cuerpo ABC en piezas, conservando el texto original para volver a escribirlo. */
export function tokenize(body) {
  const out = [];
  let i = 0;
  while (i < body.length) {
    const c = body[i];
    if (/\s/.test(c)) { let j = i; while (j < body.length && /\s/.test(body[j])) j++; out.push({ type: 'space', raw: body.slice(i, j) }); i = j; continue; }
    if (c === '"') {
      const j = body.indexOf('"', i + 1);
      if (j < 0) throw new Error('Comillas sin cerrar');
      out.push({ type: 'chord', sym: body.slice(i + 1, j), raw: body.slice(i, j + 1) });
      i = j + 1; continue;
    }
    if (c === '|') {
      const raw = body[i + 1] === ']' || body[i + 1] === '|' ? body.slice(i, i + 2) : '|';
      out.push({ type: 'bar', raw, end: raw === '|]' }); i += raw.length; continue;
    }
    if (c === ':' || c === '[') throw new Error('Repeticiones y acordes de notas no admitidos (escríbelo entero)');
    if (c === '(') {
      const m = /^\((\d)/.exec(body.slice(i));
      if (!m || m[1] !== '3') throw new Error('Solo se admiten tresillos (3');
      out.push({ type: 'tuplet', n: 3, raw: m[0] }); i += m[0].length; continue;
    }
    if (c === '>' || c === '<') { out.push({ type: 'broken', dir: c, raw: c }); i++; continue; }
    if (c === '-') { out.push({ type: 'tie', raw: c }); i++; continue; }
    const m = /^([\^_=]?)([A-Ga-gz])([,']*)/.exec(body.slice(i));
    if (!m) throw new Error(`Símbolo no reconocido «${c}» en la posición ${i}`);
    const { len, used } = readLen(body, i + m[0].length);
    const raw = body.slice(i, i + m[0].length + used);
    const rest = m[2] === 'z';
    out.push({
      type: 'note', raw, rest, len,
      acc: m[1] === '^' ? 1 : m[1] === '_' ? -1 : m[1] === '=' ? 0 : null,
      letter: rest ? null : m[2].toUpperCase(),
      octave: rest ? null : 4 + (m[2] === m[2].toLowerCase() ? 1 : 0) + (m[3].match(/'/g) || []).length - (m[3].match(/,/g) || []).length,
    });
    i += raw.length;
  }
  return out;
}

/**
 * Lee una pieza { meter: '4/4', unit: '1/8', key: 'D', abc }.
 * Devuelve compases de reproducción (el primero, si es anacrusa, se rellena al principio),
 * notas en orden de partitura, acordes por compás, melodía guía y avisos.
 */
export function parseAbc({ meter = '4/4', unit = '1/4', key = 'C', abc }) {
  const [mNum, mDen] = meter.split('/').map(Number);
  const [uNum, uDen] = unit.split('/').map(Number);
  const beatsPerUnit = (uNum / uDen) * mDen; // una unidad L expresada en pulsos del compás
  const ks = keySignature(key);
  const toks = tokenize(abc);

  // duraciones con puntillo partido y tresillos
  let tupletLeft = 0;
  for (let k = 0; k < toks.length; k++) {
    const t = toks[k];
    if (t.type === 'tuplet') { tupletLeft = t.n; continue; }
    if (t.type === 'note') { t.beats = t.len * beatsPerUnit * (tupletLeft > 0 ? 2 / 3 : 1); if (tupletLeft > 0) tupletLeft--; }
  }
  for (let k = 0; k < toks.length; k++) {
    if (toks[k].type !== 'broken') continue;
    const prev = [...toks.slice(0, k)].reverse().find((x) => x.type === 'note');
    const next = toks.slice(k + 1).find((x) => x.type === 'note');
    if (!prev || !next) throw new Error('Puntillo partido sin notas a los lados');
    const [a, b] = toks[k].dir === '>' ? [1.5, 0.5] : [0.5, 1.5];
    prev.beats *= a; next.beats *= b;
  }

  const bars = [];
  let cur = { notes: [], chords: [], len: 0 };
  let barAcc = {};
  const order = []; // notas y silencios en el orden en que se dibujan
  let lastNote = null;
  for (const t of toks) {
    if (t.type === 'bar') {
      if (cur.notes.length || cur.chords.length) bars.push(cur);
      cur = { notes: [], chords: [], len: 0 };
      barAcc = {};
      continue;
    }
    if (t.type === 'chord') { parseChord(t.sym); cur.chords.push({ at: cur.len, sym: t.sym }); continue; }
    if (t.type === 'tie') { if (lastNote) lastNote.tie = true; continue; }
    if (t.type !== 'note') continue;
    const n = { t: cur.len, d: t.beats, rest: t.rest, tok: t };
    if (!t.rest) {
      const slot = t.letter + t.octave;
      if (t.acc !== null) barAcc[slot] = t.acc;
      const acc = barAcc[slot] ?? ks.acc[t.letter] ?? 0;
      n.midi = 12 * (t.octave + 1) + LETTER_PC[t.letter] + acc;
      n.name = SOLFEO[t.letter] + (acc === 1 ? '♯' : acc === -1 ? '♭' : '');
      n.tiedFrom = !!(lastNote && lastNote.tie && !lastNote.rest);
      lastNote = n;
    } else lastNote = n;
    t.note = n;
    cur.notes.push(n);
    cur.len += t.beats;
    order.push(n);
  }
  if (cur.notes.length) bars.push(cur);
  if (!bars.length) throw new Error('No hay notas');

  const warnings = [];
  const pickup = bars[0].len < mNum - EPS ? mNum - bars[0].len : 0;
  bars.forEach((b, k) => {
    b.index = k;
    const last = k === bars.length - 1;
    if (b.len > mNum + EPS) warnings.push(`Compás ${k + 1}: sobran ${+(b.len - mNum).toFixed(3)} pulsos`);
    else if (k > 0 && !last && b.len < mNum - EPS) warnings.push(`Compás ${k + 1}: faltan ${+(mNum - b.len).toFixed(3)} pulsos`);
  });
  if (pickup) for (const n of bars[0].notes) n.t += pickup;
  if (pickup) for (const c of bars[0].chords) c.at += pickup;
  bars.forEach((b, k) => b.notes.forEach((n) => { n.bar = k; }));

  // acordes por compás: texto si es uno desde el principio, lista si cambia dentro, null si no hay (anacrusa)
  let carry = null;
  const chords = bars.map((b) => {
    const segs = b.chords.map((c) => ({ c: c.sym, at: c.at }));
    if (carry && (!segs.length || segs[0].at > EPS)) segs.unshift({ c: carry, at: pickup && b.index === 0 ? pickup : 0 });
    if (segs.length) carry = segs[segs.length - 1].c;
    if (!segs.length) return null;
    if (segs.length === 1 && segs[0].at < EPS) return segs[0].c;
    return segs;
  });

  // melodía guía: [pulso, duración, nota], uniendo las notas ligadas
  const melody = bars.map(() => []);
  let open = null;
  for (const n of order) {
    if (n.rest) { open = null; continue; }
    if (n.tiedFrom && open) { open.ref[1] += n.d; open = n.tie ? open : null; continue; }
    const ev = [n.t, n.d, n.midi];
    melody[n.bar].push(ev);
    open = n.tie ? { ref: ev } : null;
  }
  for (const ev of melody.flat()) ev[1] = Math.round(ev[1] * 1000) / 1000;

  const pitches = order.filter((n) => !n.rest).map((n) => n.midi);
  return {
    meter: mNum, beatUnit: mDen, key: ks, pickup, bars, chords, melody, order, warnings, toks,
    range: { lo: Math.min(...pitches), hi: Math.max(...pitches) },
    lastChord: [...chords].reverse().map((c) => (Array.isArray(c) ? c[c.length - 1].c : c)).find(Boolean) || null,
  };
}

/** Acorde que suena en un compás y pulso concretos (para pantallas y teclado). */
export function chordAtBeat(entry, beat = 0) {
  if (!entry) return null;
  if (typeof entry === 'string') return entry;
  let c = entry[0].c;
  for (const s of entry) if (s.at <= beat + EPS) c = s.c;
  return c;
}

/**
 * Texto ABC completo para dibujar la partitura.
 * opts: { names, fingers, chords, barsPerLine, title }
 */
export function displayAbc(piece, parsed, { names = true, fingers = false, chords = false, barsPerLine = 4, title = false } = {}) {
  let body = '';
  let barCount = 0;
  for (const t of parsed.toks) {
    if (t.type === 'chord') { if (chords) body += `"${t.sym}"`; continue; }
    if (t.type === 'space') { body += t.raw.replace(/\n/g, ' '); continue; }
    if (t.type === 'bar') {
      barCount++;
      body += t.raw;
      if (!t.end && barCount % barsPerLine === 0) body += '\n';
      continue;
    }
    if (t.type === 'note' && t.note && !t.rest && !t.note.tiedFrom) {
      if (fingers) { const f = violinFinger(t.note.midi); if (f !== null) body += `"^${f}"`; }
      if (names) body += `"_${t.note.name}"`;
    }
    body += t.raw;
  }
  const head = [
    'X:1',
    title ? `T:${piece.title}` : null,
    `M:${piece.meter}`,
    `L:${piece.unit}`,
    `K:${piece.key}`,
  ].filter(Boolean);
  return head.join('\n') + '\n' + body.trim() + '\n';
}

// ---------------------------------------------------------------- escribir ABC desde notas
const SHARP_SPELL = [['C', 0], ['C', 1], ['D', 0], ['D', 1], ['E', 0], ['F', 0], ['F', 1], ['G', 0], ['G', 1], ['A', 0], ['A', 1], ['B', 0]];
const FLAT_SPELL = [['C', 0], ['D', -1], ['D', 0], ['E', -1], ['E', 0], ['F', 0], ['G', -1], ['G', 0], ['A', -1], ['A', 0], ['B', -1], ['B', 0]];
// duraciones que se pueden escribir con una sola figura, en pulsos de negra
const FIGURES = [4, 3, 2, 1.5, 1, 0.75, 0.5, 0.25];

function lenText(beats, unitBeats) {
  const r = beats / unitBeats;
  for (const [num, den] of [[1, 1], [2, 1], [3, 1], [4, 1], [6, 1], [8, 1], [12, 1], [16, 1], [1, 2], [3, 2], [1, 4], [3, 4]]) {
    if (Math.abs(num / den - r) < EPS) return den === 1 ? (num === 1 ? '' : String(num)) : num === 1 ? '/' + (den === 2 ? '' : den) : `${num}/${den}`;
  }
  throw new Error('Duración no representable: ' + beats);
}

function splitFigures(beats) {
  const out = [];
  let left = beats;
  while (left > EPS) {
    const f = FIGURES.find((x) => x <= left + EPS);
    if (!f) break;
    out.push(f); left -= f;
  }
  return out;
}

/**
 * Convierte notas [{ midi|null, d (pulsos de negra) }] en cuerpo ABC con L:1/8,
 * repartiendo en compases (con ligaduras) y escribiendo alteraciones según la armadura.
 * chords: lista opcional de acordes por compás.
 */
export function notesToAbc(notes, { meter = 4, key = 'C', chords = null } = {}) {
  const ks = keySignature(key);
  const spell = ks.fifths < 0 ? FLAT_SPELL : SHARP_SPELL;
  const unitBeats = 0.5;
  let out = '';
  let pos = 0;
  let bar = 0;
  let barAcc = {};
  const startBar = () => { if (chords && chords[bar]) out += `"${chords[bar]}"`; };
  startBar();
  notes.forEach((n) => {
    let left = n.d;
    let first = true;
    while (left > EPS) {
      const room = meter - pos;
      const take = Math.min(left, room);
      const figs = splitFigures(take);
      figs.forEach((f, k) => {
        if (n.midi === null || n.midi === undefined) { out += 'z' + lenText(f, unitBeats) + ' '; return; }
        const [letter, acc] = spell[((n.midi % 12) + 12) % 12];
        const octave = Math.floor(n.midi / 12) - 1;
        const slot = letter + octave;
        const effective = barAcc[slot] ?? ks.acc[letter] ?? 0;
        let mark = '';
        if (effective !== acc) { mark = acc === 1 ? '^' : acc === -1 ? '_' : '='; barAcc[slot] = acc; }
        let name = octave >= 5 ? letter.toLowerCase() : letter;
        if (octave > 5) name += "'".repeat(octave - 5);
        if (octave < 4) name += ','.repeat(4 - octave);
        const tieOut = !(k === figs.length - 1 && take >= left - EPS);
        out += mark + name + lenText(f, unitBeats) + (tieOut ? '-' : '') + ' ';
        first = false;
      });
      left -= take;
      pos += take;
      if (pos >= meter - EPS) {
        pos = 0; bar++; barAcc = {};
        out = out.trimEnd() + ' | ';
        startBar();
      }
    }
  });
  if (pos > EPS) {
    for (const f of splitFigures(meter - pos)) out += 'z' + lenText(f, unitBeats) + ' ';
    out = out.trimEnd() + ' |]';
  } else {
    out = out.replace(/\s*\|\s*("[^"]*")?\s*$/, ' |]');
  }
  return out.trim();
}

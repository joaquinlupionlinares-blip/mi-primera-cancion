// Guitarra: dónde se toca cada nota (cuerda y traste) y los acordes con su dibujo.
// Las notas son las escritas: la guitarra se escribe una octava más aguda de lo que suena.
// Afinación normal: 6ª Mi, 5ª La, 4ª Re, 3ª Sol, 2ª Si, 1ª Mi (escritas Mi3 La3 Re4 Sol4 Si4 Mi5).

const SOLFEO = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'];
/** Cuerdas al aire (nota escrita), de la 1ª (Mi agudo) a la 6ª (Mi grave). */
export const OPEN = [76, 71, 67, 62, 57, 52];
export const STRING_NAME = ['Mi', 'Si', 'Sol', 'Re', 'La', 'Mi'];
export const GUITAR_RANGE = { lo: 52, hi: 84 };

/**
 * Cuerda y traste de una nota escrita, en la posición más baja (la que usa la tablatura de la partitura):
 * la cuerda más aguda que llega a esa nota. null si es más grave que la 6ª al aire.
 */
export function tabPos(m) {
  for (let k = 0; k < 6; k++) if (m >= OPEN[k]) return { string: k + 1, fret: m - OPEN[k] };
  return null;
}

export const writtenName = (m) => SOLFEO[((m % 12) + 12) % 12];

// acordes: trastes de la 6ª a la 1ª (-1 = no se toca). nivel 0 = abierto, 1 = versión fácil de uno difícil, 2 = con cejilla
const SHAPES = {
  'C': [-1, 3, 2, 0, 1, 0], 'Cmaj7': [-1, 3, 2, 0, 0, 0], 'C7': [-1, 3, 2, 3, 1, 0],
  'D': [-1, -1, 0, 2, 3, 2], 'Dm': [-1, -1, 0, 2, 3, 1], 'D7': [-1, -1, 0, 2, 1, 2], 'Dm7': [-1, -1, 0, 2, 1, 1], 'Dmaj7': [-1, -1, 0, 2, 2, 2], 'Dsus4': [-1, -1, 0, 2, 3, 3],
  'E': [0, 2, 2, 1, 0, 0], 'Em': [0, 2, 2, 0, 0, 0], 'E7': [0, 2, 0, 1, 0, 0], 'Em7': [0, 2, 0, 0, 0, 0], 'Esus4': [0, 2, 2, 2, 0, 0],
  'F': [-1, -1, 3, 2, 1, 1], 'Fmaj7': [-1, -1, 3, 2, 1, 0],
  'G': [3, 2, 0, 0, 0, 3], 'G7': [3, 2, 0, 0, 0, 1], 'Gmaj7': [3, 2, 0, 0, 0, 2],
  'A': [-1, 0, 2, 2, 2, 0], 'Am': [-1, 0, 2, 2, 1, 0], 'A7': [-1, 0, 2, 0, 2, 0], 'Am7': [-1, 0, 2, 0, 1, 0], 'Amaj7': [-1, 0, 2, 1, 2, 0], 'Asus4': [-1, 0, 2, 2, 3, 0],
  'B7': [-1, 2, 1, 2, 0, 2], 'Bm': [-1, -1, 4, 4, 3, 2], 'Bm7': [-1, 2, 0, 2, 0, 2],
};
const EASY_ONES = new Set(['F', 'Fmaj7', 'Bm']); // versiones de 4 cuerdas, sin cejilla
const PC_NAME = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const LETTER = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
// cejilla: forma de Mi (raíz en la 6ª) o de La (raíz en la 5ª)
const BARRE = {
  E: { '': [0, 2, 2, 1, 0, 0], m: [0, 2, 2, 0, 0, 0], 7: [0, 2, 0, 1, 0, 0], m7: [0, 2, 0, 0, 0, 0] },
  A: { '': [-1, 0, 2, 2, 2, 0], m: [-1, 0, 2, 2, 1, 0], 7: [-1, 0, 2, 0, 2, 0], m7: [-1, 0, 2, 0, 1, 0] },
};

/** Lee un acorde: raíz (0–11) y tipo. 'D/F#' → Re (el bajo no cambia el dibujo). */
export function parseChordSym(sym) {
  const m = /^([A-G])([#b]?)(m(?!aj))?(maj7|7|sus4|sus2|6|9|dim|aug)?/.exec(sym || '');
  if (!m) return null;
  const pc = (LETTER[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12;
  return { pc, minor: !!m[3], ext: m[4] || '' };
}

/**
 * Dibujo de un acorde: { name, frets (6ª→1ª), base (traste de arriba), barre, level }.
 * Primero las formas abiertas; si no hay, con cejilla en el traste más bajo posible.
 */
export function chordShape(sym) {
  const c = parseChordSym(sym);
  if (!c) return null;
  const tri = PC_NAME[c.pc] + (c.minor ? 'm' : '');
  for (const name of [tri + (['7', 'maj7', 'sus4'].includes(c.ext) ? c.ext : ''), tri]) {
    if (SHAPES[name]) return { sym, frets: SHAPES[name], base: 1, barre: 0, level: EASY_ONES.has(name) ? 1 : 0 };
  }
  const kind = c.minor ? (c.ext === '7' ? 'm7' : 'm') : c.ext === '7' ? '7' : '';
  const fE = (c.pc - 4 + 12) % 12 || 12, fA = (c.pc - 9 + 12) % 12 || 12;
  const [root, fret] = fA < fE ? ['A', fA] : ['E', fE];
  return { sym, frets: BARRE[root][kind].map((f) => (f < 0 ? -1 : f + fret)), base: fret, barre: fret, level: 2 };
}

/** Lo difícil que es un acorde para empezar: 0 abierto, 1 versión fácil, 2 cejilla. */
export const chordLevel = (sym) => chordShape(sym)?.level ?? 2;

/** Dibujo SVG de un acorde (vertical, como en los cancioneros): cuerdas, trastes, dedos, x y o. */
export function chordSvg(shape, { size = 1 } = {}) {
  const s = size, W = 74 * s, H = 96 * s, x0 = 12 * s, y0 = 22 * s, dx = 10 * s, dy = 15 * s;
  const played = shape.frets.filter((f) => f > 0);
  const top = shape.barre ? shape.barre : played.length && Math.max(...played) > 4 ? Math.min(...played) : 1;
  let out = '';
  for (let k = 0; k < 6; k++) out += `<line x1="${x0 + k * dx}" x2="${x0 + k * dx}" y1="${y0}" y2="${y0 + 4 * dy}" class="str"/>`;
  for (let r = 0; r <= 4; r++) out += `<line x1="${x0}" x2="${x0 + 5 * dx}" y1="${y0 + r * dy}" y2="${y0 + r * dy}" class="${r === 0 && top === 1 ? 'nut' : 'fret'}"/>`;
  if (top > 1) out += `<text x="${x0 + 5 * dx + 4 * s}" y="${y0 + dy * 0.7}" class="fr">${top}</text>`;
  if (shape.barre) {
    const k0 = shape.frets.findIndex((f) => f >= 0);
    out += `<rect x="${x0 + k0 * dx - 4 * s}" y="${y0 + 0.5 * dy - 4 * s}" width="${(5 - k0) * dx + 8 * s}" height="${8 * s}" rx="${4 * s}" class="dot"/>`;
  }
  shape.frets.forEach((f, k) => {
    const x = x0 + k * dx;
    if (f < 0) out += `<text x="${x}" y="${y0 - 6 * s}" class="mark">×</text>`;
    else if (f === 0) out += `<circle cx="${x}" cy="${y0 - 9 * s}" r="${3.2 * s}" class="open"/>`;
    else if (!(shape.barre && f === shape.barre)) out += `<circle cx="${x}" cy="${y0 + (f - top + 0.5) * dy}" r="${4.2 * s}" class="dot"/>`;
  });
  return `<svg class="gtr-chord" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Acorde ${shape.sym}">${out}</svg>`;
}

/** Dibujo de dónde va el dedo para una nota sola: el mástil con un punto (o la cuerda al aire marcada). */
export function noteSvg(pos, { size = 1 } = {}) {
  const frets = new Array(6).fill(-1);
  frets[6 - pos.string] = pos.fret;
  // sin las × de las otras cuerdas: aquí solo importa dónde va el dedo
  return chordSvg({ sym: `cuerda ${pos.string}, traste ${pos.fret}`, frets, base: 1, barre: 0 }, { size })
    .replace('class="gtr-chord"', 'class="gtr-chord gtr-note"').replace(/<text [^>]*class="mark">×<\/text>/g, '');
}

/** En palabras: «2ª cuerda (Si) · traste 1» o «3ª cuerda (Sol) al aire». */
export function posText(pos) {
  return `${pos.string}ª cuerda (${STRING_NAME[pos.string - 1]}) · ${pos.fret === 0 ? 'al aire' : 'traste ' + pos.fret}`;
}

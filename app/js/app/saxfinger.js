// Digitaciones del saxofón (notas escritas; iguales en alto, tenor y soprano).
// Dibujo sencillo para una niña que empieza: los seis botones grandes (3 de la mano izquierda
// arriba, 3 de la derecha abajo), la llave de octava y, aparte, las llaves extra con su nombre.

const SOLFEO = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'];

// izq: botones de la mano izquierda tapados (1 índice, 2 corazón, 3 anular); dcha: igual con la derecha.
// extra: llaves adicionales. Digitación básica, la que se enseña primero.
const BASE = {
  58: { izq: [1, 2, 3], dcha: [1, 2, 3], extra: ['Si♭ grave (meñique izq.)'] },
  59: { izq: [1, 2, 3], dcha: [1, 2, 3], extra: ['Si grave (meñique izq.)'] },
  60: { izq: [1, 2, 3], dcha: [1, 2, 3], extra: ['Do grave (meñique dcho.)'] },
  61: { izq: [1, 2, 3], dcha: [1, 2, 3], extra: ['Do♯ grave (meñique izq.)'] },
  62: { izq: [1, 2, 3], dcha: [1, 2, 3], extra: [] },
  63: { izq: [1, 2, 3], dcha: [1, 2, 3], extra: ['Mi♭ (meñique dcho.)'] },
  64: { izq: [1, 2, 3], dcha: [1, 2], extra: [] },
  65: { izq: [1, 2, 3], dcha: [1], extra: [] },
  66: { izq: [1, 2, 3], dcha: [2], extra: [] },
  67: { izq: [1, 2, 3], dcha: [], extra: [] },
  68: { izq: [1, 2, 3], dcha: [], extra: ['Sol♯ (meñique izq.)'] },
  69: { izq: [1, 2], dcha: [], extra: [] },
  70: { izq: [1], dcha: [], extra: ['Bis (botoncito bajo el índice izq.)'], bis: true },
  71: { izq: [1], dcha: [], extra: [] },
  72: { izq: [2], dcha: [], extra: [] },
  73: { izq: [], dcha: [], extra: [] },
};
const HIGH = {
  86: { izq: [], dcha: [], extra: ['Palma Re'] },
  87: { izq: [], dcha: [], extra: ['Palma Re', 'Palma Mi♭'] },
  88: { izq: [], dcha: [], extra: ['Palma Re', 'Palma Mi♭', 'Lateral Mi (mano dcha.)'] },
  89: { izq: [], dcha: [], extra: ['Palma Re', 'Palma Mi♭', 'Palma Fa', 'Lateral Mi (mano dcha.)'] },
};

/** Digitación de una nota escrita (MIDI). null si se sale del saxo (Si♭3 a Fa6). */
export function saxFingering(m) {
  if (BASE[m]) return { ...BASE[m], octava: false };
  if (m >= 74 && m <= 85) return { ...BASE[m - 12], octava: true }; // segunda octava: igual + llave de octava
  if (HIGH[m]) return { ...HIGH[m], octava: true };
  return null;
}

export const writtenName = (m) => SOLFEO[((m % 12) + 12) % 12];

/** Dibujo SVG (vertical) de una digitación. */
export function fingeringSvg(f, { size = 1 } = {}) {
  const w = 54 * size, h = 150 * size;
  const r = 9 * size, x = w / 2 + 6 * size;
  const ys = [22, 44, 66, 96, 118, 140].map((y) => y * size - 6 * size);
  const holes = ys.map((y, i) => {
    const on = i < 3 ? f.izq.includes(i + 1) : f.dcha.includes(i - 2);
    return `<circle cx="${x}" cy="${y}" r="${r}" class="${on ? 'on' : 'off'}"/>`;
  }).join('');
  const oct = `<ellipse cx="${x - 20 * size}" cy="${ys[0] + 2 * size}" rx="${5 * size}" ry="${8 * size}" class="${f.octava ? 'on' : 'off'}"/>`;
  const bis = f.bis ? `<circle cx="${x}" cy="${(ys[0] + ys[1]) / 2}" r="${3.4 * size}" class="on"/>` : '';
  const sep = `<line x1="${x - 14 * size}" x2="${x + 14 * size}" y1="${(ys[2] + ys[3]) / 2}" y2="${(ys[2] + ys[3]) / 2}" class="sep"/>`;
  return `<svg class="sax-fing" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${f.octava ? 'Llave de octava. ' : ''}Mano izquierda: ${f.izq.join(', ') || 'nada'}. Mano derecha: ${f.dcha.join(', ') || 'nada'}.">${oct}${holes}${bis}${sep}</svg>`;
}

/** Tarjeta: nombre, dibujo y llaves extra. */
export function fingeringCard(m) {
  const f = saxFingering(m);
  if (!f) return `<div class="fing-card"><b>${writtenName(m)}</b><small>Fuera del saxo</small></div>`;
  return `<div class="fing-card"><b>${writtenName(m)}${m >= 74 ? ' agudo' : m < 62 ? ' grave' : ''}</b>${fingeringSvg(f)}
    ${f.octava ? '<small>+ llave de octava (pulgar)</small>' : ''}${f.extra.map((e) => `<small>+ ${e}</small>`).join('')}</div>`;
}

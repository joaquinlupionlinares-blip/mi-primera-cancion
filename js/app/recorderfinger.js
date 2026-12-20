// Digitaciones de la flauta dulce soprano (notas escritas: suena una octava más aguda).
// Fuente de las digitaciones barrocas: tabla de Barnaby Walters (waterpigs.co.uk/recorder, CC0).
// Las alemanas solo cambian Fa y Fa♯ (graves y agudos) y Sol♯ agudo: tabla de Kirstein (Ratgeber
// Blockflöten-Griffweise). Agujeros: pulgar por detrás y 1–7 por delante (1–3 mano izquierda,
// 4–7 derecha; 6 y 7 son dobles). c tapado · o destapado · h medio (pulgar pellizcado o un solo
// agujerito del doble).

const SOLFEO = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'];

// nota escrita → [pulgar, agujeros 1..7]
const BARROCA = {
  60: ['c', 'ccccccc'], 61: ['c', 'cccccch'], 62: ['c', 'cccccco'], 63: ['c', 'cccccho'],
  64: ['c', 'cccccoo'], 65: ['c', 'ccccocc'], 66: ['c', 'cccocco'], 67: ['c', 'cccoooo'],
  68: ['c', 'ccoccho'], 69: ['c', 'ccooooo'], 70: ['c', 'coccooo'], 71: ['c', 'coooooo'],
  72: ['c', 'ocooooo'], 73: ['o', 'ccooooo'], 74: ['o', 'ocooooo'], 75: ['o', 'cccccco'],
  76: ['h', 'cccccoo'], 77: ['h', 'ccccoco'], 78: ['h', 'cccocoo'], 79: ['h', 'cccoooo'],
  80: ['h', 'ccocooo'], 81: ['h', 'ccooooo'], 82: ['h', 'ccoocco'], 83: ['h', 'ccoccoo'],
  84: ['h', 'cooccoo'], 85: ['h', 'coccoco', 'campana'], 86: ['h', 'coccoco'],
};
const ALEMANA = {
  65: ['c', 'ccccooo'], 66: ['c', 'cccoccc'],
  77: ['h', 'ccccooo'], 78: ['h', 'cccococ'], 80: ['h', 'cccoccc'],
};

export const RECORDER_RANGE = { lo: 60, hi: 86 };

/** Digitación de una nota escrita (MIDI). null si se sale de la flauta (Do4 a Re6 escritos). */
export function recorderFingering(m, system = 'barroca') {
  const e = (system === 'alemana' && ALEMANA[m]) || BARROCA[m];
  if (!e) return null;
  const [t, holes, extra] = e;
  return { thumb: t, holes: holes.split(''), bell: extra === 'campana', system: system === 'alemana' && ALEMANA[m] ? 'alemana' : 'igual' };
}

export const writtenName = (m) => SOLFEO[((m % 12) + 12) % 12];
export const octaveWord = (m) => (m >= 74 ? ' agudo' : '');

/** Dibujo SVG (vertical): el pulgar a un lado, arriba la mano izquierda, abajo la derecha. */
export function recorderSvg(f, { size = 1 } = {}) {
  const s = size, w = 58 * s, h = 196 * s, x = 34 * s, r = 8.5 * s;
  const ys = [18, 40, 62, 96, 118, 140, 166].map((y) => y * s);
  const circle = (cx, cy, rr, st) => (st === 'h'
    ? `<circle cx="${cx}" cy="${cy}" r="${rr}" class="off"/><path d="M${cx - rr} ${cy} A${rr} ${rr} 0 0 0 ${cx + rr} ${cy} Z" class="on"/>`
    : `<circle cx="${cx}" cy="${cy}" r="${rr}" class="${st === 'c' ? 'on' : 'off'}"/>`);
  // pulgar: a la izquierda, a la altura del primer agujero
  let out = circle(10 * s, ys[0] + 4 * s, 6.5 * s, f.thumb);
  f.holes.forEach((st, i) => {
    if (i < 5) { out += circle(x, ys[i], r, st); return; }
    // dobles (6 y 7): dos agujeritos; a medias = solo uno tapado (como en las tablas)
    const one = st === 'o' ? 'o' : 'c', two = st === 'c' ? 'c' : 'o';
    out += circle(x - 6 * s, ys[i], r * 0.62, one) + circle(x + 7 * s, ys[i], r * 0.62, two);
  });
  const sep = `<line x1="${x - 15 * s}" x2="${x + 15 * s}" y1="${(ys[2] + ys[3]) / 2}" y2="${(ys[2] + ys[3]) / 2}" class="sep"/>`;
  const label = `Pulgar ${f.thumb === 'c' ? 'tapado' : f.thumb === 'h' ? 'a medias' : 'destapado'}. Tapados: ${f.holes.map((st, i) => (st === 'c' ? i + 1 : st === 'h' ? `${i + 1} a medias` : null)).filter(Boolean).join(', ') || 'ninguno'}.`;
  return `<svg class="rec-fing" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">${out}${sep}</svg>`;
}

/** Lo que hay que hacer además del dibujo, en palabras. */
export function recorderExtras(f) {
  const out = [];
  if (f.thumb === 'h') out.push('pulgar a medias (pellizco)');
  if (f.thumb === 'o') out.push('pulgar destapado');
  if (f.holes[5] === 'h' || f.holes[6] === 'h') out.push('tapa solo uno de los dos agujeritos');
  if (f.bell) out.push('tapa el final de la flauta con la pierna');
  return out;
}

/** Tarjeta: nombre, dibujo y avisos. */
export function recorderCard(m, system = 'barroca') {
  const f = recorderFingering(m, system);
  if (!f) return `<div class="fing-card"><b>${writtenName(m)}</b><small>Fuera de la flauta</small></div>`;
  return `<div class="fing-card"><b>${writtenName(m)}${octaveWord(m)}</b>${recorderSvg(f)}${recorderExtras(f).map((e) => `<small>+ ${e}</small>`).join('')}</div>`;
}

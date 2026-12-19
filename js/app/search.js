// Buscador de canciones: sin tildes ni mayúsculas, por palabras, lo que empieza igual primero.

/** «¡Canción  Ñoña!» → «cancion nona» */
export function norm(s) {
  return String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

/**
 * Filtra y ordena piezas ({ title, origin, artist? }) por el texto q.
 * Tienen que aparecer todas las palabras (en el título, el origen o el artista).
 */
export function searchPieces(list, q) {
  const words = norm(q).split(' ').filter(Boolean);
  if (!words.length) return [];
  const out = [];
  list.forEach((p, i) => {
    const title = norm(p.title);
    const all = `${title} ${norm(p.origin)} ${norm(p.artist ?? p.from?.song?.artist)}`;
    if (!words.every((w) => all.includes(w))) return;
    const full = words.join(' ');
    let score = 0;
    if (title.startsWith(full)) score = 4;
    else if ((' ' + title).includes(' ' + full)) score = 3;
    else if (words.every((w) => title.includes(w))) score = 2;
    else score = 1;
    out.push({ p, score, i });
  });
  return out.sort((a, b) => b.score - a.score || a.i - b.i).map((x) => x.p);
}

// Canciones compartidas desde Spotify, YouTube Music o YouTube.
// Solo se lee el texto que llega al compartir o pegar (nombre y enlace). La app no descarga
// nada de esos servicios: el enlace sirve para abrir la canción allí y escucharla mientras se canta.

export const SERVICE_NAME = { spotify: 'Spotify', ytmusic: 'YouTube Music', youtube: 'YouTube' };

const HOSTS = [
  [/^(?:[a-z0-9-]+\.)*spotify\.(?:com|link)$/, 'spotify'],
  [/^music\.youtube\.com$/, 'ytmusic'],
  [/^(?:[a-z0-9-]+\.)*(?:youtube\.com|youtu\.be)$/, 'youtube'],
];
const URL_RE = /\bhttps?:\/\/[^\s<>"'«»]+/gi;
const URI_RE = /\bspotify:(track|album|playlist|artist|episode):([A-Za-z0-9]{10,40})\b/;

/** Primer enlace reconocido en el texto: { url, service } o null. Solo https y servicios conocidos. */
export function findLink(str) {
  const s = String(str ?? '').slice(0, 2000);
  const uri = s.match(URI_RE);
  for (const raw of s.match(URL_RE) || []) {
    let u;
    try { u = new URL(raw.replace(/[).,;:!?]+$/, '')); } catch { continue; }
    const host = u.hostname.toLowerCase();
    const hit = HOSTS.find(([re]) => re.test(host));
    if (!hit) continue;
    u.protocol = 'https:';
    u.username = ''; u.password = ''; u.port = '';
    const url = u.toString();
    if (url.length > 500) continue;
    return { url, service: hit[1] };
  }
  if (uri) return { url: `https://open.spotify.com/${uri[1]}/${uri[2]}`, service: 'spotify' };
  return null;
}

const SERVICE_WORDS = /^(?:spotify|youtube(?: music)?|yt music)$/i;
const VIDEO_TAGS = /\s*[([](?:official|oficial|video|vídeo|audio|lyric|lyrics|letra|visualizer|music video|videoclip)[^)\]]*[)\]]/gi;

/** Nombre de la canción a partir del texto compartido: { title, artist } o null. */
export function songName(text) {
  let s = String(text ?? '').slice(0, 400).replace(URL_RE, ' ').replace(URI_RE, ' ').replace(/\s+/g, ' ').trim();
  s = s.replace(/[\s:–—-]+$/, '').trim();
  if (!s) return null;
  let title = s;
  let artist = '';
  let m;
  // el título va con «.+» voraz: «Escucha Hijo de la luna de Mecano en Spotify» parte en el último «de»
  if ((m = s.match(/^(?:listen to|watch)\s+(.+)\s+by\s+(.+?)\s+on\s+(?:spotify|youtube music|youtube)\b/i))
    || (m = s.match(/^(?:escucha|escuchar|mira)\s+(.+)\s+(?:de|por)\s+(.+?)\s+en\s+(?:spotify|youtube music|youtube)\b/i))) {
    [, title, artist] = m;
  } else if ((m = s.match(/^(.+?)\s+[-–]\s+(?:song(?: and lyrics)? by|canción(?: y letra)? de|single by|sencillo de)\s+(.+?)\s*(?:\|\s*spotify)?$/i))) {
    [, title, artist] = m;
  } else {
    title = s.replace(/^(?:listen to|escucha|escuchar|mira|watch)\s+/i, '')
      .replace(/\s+(?:on|en)\s+(?:spotify|youtube music|youtube)\s*$/i, '')
      .replace(/\s*[-|·–]\s*(?:spotify|youtube music|youtube)\s*$/i, '');
    const dot = title.split(/\s+·\s+/);
    if (dot.length === 2) [title, artist] = dot;
  }
  const clean = (x) => x.replace(VIDEO_TAGS, '').replace(/^[\s"'«“‘]+|[\s"'»”’]+$/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
  title = clean(title);
  artist = clean(artist);
  if (!title || SERVICE_WORDS.test(title)) return null;
  return { title, artist };
}

/**
 * Lo que llega al compartir (campos title, text, url) o al pegar (text).
 * Devuelve { url, service, title, artist } o null si no hay ni enlace ni nombre.
 */
export function parseShared({ title, text, url } = {}) {
  const link = findLink(url) || findLink(text) || findLink(title);
  let name = songName(title) || songName(text);
  if (name && !name.artist && /\s[-–—|]\s/.test(name.title)) name = tidyTitle(name.title); // «Gisela - ¡Suéltalo!»
  if (!link && !name) return null;
  return { url: link?.url || null, service: link?.service || null, title: name?.title || '', artist: name?.artist || '' };
}

const EXTRA_TAGS = /\s*[([](?:de|del|from|feat\.?|ft\.?|con|remix|karaoke|instrumental|en vivo|live|\+[^)\]]*)\b[^)\]]*[)\]]/gi;

/**
 * Título de un vídeo de YouTube hecho nombre de canción: «Gisela - ¡Suéltalo! (De "Frozen")» → título «¡Suéltalo!», artista «Gisela».
 * El artista que llega (a menudo el nombre del canal) solo se usa si el título no lo trae.
 */
export function tidyTitle(title, artist = '') {
  let t = String(title ?? '').slice(0, 200).replace(VIDEO_TAGS, '').replace(EXTRA_TAGS, '').replace(/\s+/g, ' ').trim();
  let a = String(artist ?? '').trim();
  const m = t.match(/^(.+?)\s+[-–—|]\s+(.+)$/);
  if (m) {
    // «Artista - Canción»; si el artista conocido va a la derecha, es «Canción - Artista»
    const [, left, right] = m;
    const al = a.toLowerCase();
    if (al && right.toLowerCase().includes(al) && !left.toLowerCase().includes(al)) t = left;
    else { t = right; a = left; }
  }
  t = t.replace(/^[\s"'«“‘]+|[\s"'»”’]+$/g, '').trim().slice(0, 80);
  return { title: t || String(title ?? '').trim().slice(0, 80), artist: a.replace(/\s*-\s*Topic$/i, '').slice(0, 80) };
}

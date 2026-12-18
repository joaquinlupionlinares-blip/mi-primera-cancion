// Guardado en el propio móvil (IndexedDB). Nada sale del dispositivo.
const DB_NAME = 'mi-primera-cancion';
const VERSION = 1;
let dbp = null;

function open() {
  if (dbp) return dbp;
  dbp = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('songs')) db.createObjectStore('songs', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('audio')) db.createObjectStore('audio', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta');
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbp;
}

async function tx(store, mode, fn) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const t = db.transaction(store, mode);
    const s = t.objectStore(store);
    let out;
    const r = fn(s);
    if (r) r.onsuccess = () => { out = r.result; };
    t.oncomplete = () => resolve(out);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error || new Error('Guardado cancelado'));
  });
}

export const putSong = (song) => tx('songs', 'readwrite', (s) => s.put(JSON.parse(JSON.stringify(song))));
export const getSong = (id) => tx('songs', 'readonly', (s) => s.get(id));
export const listSongs = async () => ((await tx('songs', 'readonly', (s) => s.getAll())) || []).sort((a, b) => b.updatedAt - a.updatedAt);
export const deleteSongRecord = (id) => tx('songs', 'readwrite', (s) => s.delete(id));

/** Guarda audio mono en coma flotante (la toma original, sin pérdidas). */
export const putAudio = (id, sr, data) => tx('audio', 'readwrite', (s) => s.put({ id, sr, data: data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) }));
export async function getAudio(id) {
  const r = await tx('audio', 'readonly', (s) => s.get(id));
  return r ? { sr: r.sr, data: new Float32Array(r.data) } : null;
}
export const deleteAudio = (id) => tx('audio', 'readwrite', (s) => s.delete(id));
export const allAudioIds = () => tx('audio', 'readonly', (s) => s.getAllKeys());

export const getMeta = (k) => tx('meta', 'readonly', (s) => s.get(k));
export const setMeta = (k, v) => tx('meta', 'readwrite', (s) => s.put(v, k));

/** Borra una canción y las grabaciones que solo usa ella. */
export async function deleteSong(id) {
  const songs = await listSongs();
  const song = songs.find((s) => s.id === id);
  if (!song) return;
  const used = new Set();
  for (const s of songs) if (s.id !== id) for (const a of audioIdsOf(s)) used.add(a);
  for (const a of audioIdsOf(song)) if (!used.has(a)) await deleteAudio(a);
  await deleteSongRecord(id);
}

export function audioIdsOf(song) {
  const ids = [];
  for (const t of song.tracks || []) for (const k of t.takes || []) { if (k.audioId) ids.push(k.audioId); if (k.enhancedId) ids.push(k.enhancedId); }
  return ids;
}

/** Pide al navegador que no borre los datos por falta de espacio. */
export async function persist() {
  try { return navigator.storage?.persist ? await navigator.storage.persist() : false; } catch { return false; }
}

export async function usage() {
  try { return navigator.storage?.estimate ? await navigator.storage.estimate() : null; } catch { return null; }
}

export const uid = (p = '') => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

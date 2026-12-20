// «El ordenador de casa»: un servidor propio (server/servidor.py) que descarga la canción, separa la voz
// y devuelve sus notas. Aquí solo hay lo que el móvil necesita: emparejar, llamar y elegir el trozo.
// La clave llega con el QR del ordenador y se guarda solo en este móvil.

/** Lee el código de emparejamiento (el enlace del QR o el código suelto): { u, k, code } o null. */
export function decodePair(text) {
  const s = String(text ?? '').trim().slice(0, 2000);
  const m = s.match(/emparejar=([A-Za-z0-9_-]+)/);
  const code = m ? m[1] : /^[A-Za-z0-9_-]{40,}$/.test(s) ? s : null;
  if (!code) return null;
  try {
    const b64 = code.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (code.length % 4)) % 4);
    const bin = atob(b64);
    const json = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    const u = new URL(json.u);
    const local = u.protocol === 'http:' && (u.hostname === '127.0.0.1' || u.hostname === 'localhost');
    if ((u.protocol !== 'https:' && !local) || u.username || u.password || u.search || u.hash) return null;
    if (typeof json.k !== 'string' || !/^[A-Za-z0-9_-]{20,200}$/.test(json.k)) return null;
    return { u: (u.origin + u.pathname).replace(/\/+$/, ''), k: json.k, code };
  } catch {
    return null;
  }
}

/** Llama al servidor. Errores con .status: 0 sin respuesta, 401 clave mala, 4xx/5xx con su mensaje. */
export async function srvCall(srv, path, { method = 'GET', body, timeout = 15000 } = {}) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeout);
  let r;
  try {
    r = await fetch(srv.u + path, {
      method,
      headers: { Authorization: 'Bearer ' + srv.k, ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      signal: ctl.signal,
      cache: 'no-store',
      credentials: 'omit',
    });
  } catch {
    const e = new Error('El ordenador de casa no responde. Puede que esté apagado o dormido.');
    e.status = 0;
    throw e;
  } finally {
    clearTimeout(t);
  }
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(r.status === 401 ? 'Este móvil no tiene la clave buena del ordenador de casa. Vuelve a emparejarlo.' : data.error || `Error ${r.status}`);
    e.status = r.status;
    throw e;
  }
  return data;
}

/** Descarga del servidor algo que no es JSON (el audio de un trozo). Devuelve { data: ArrayBuffer, type }. */
export async function srvBlob(srv, path, { timeout = 90000 } = {}) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeout);
  try {
    const r = await fetch(srv.u + path, { headers: { Authorization: 'Bearer ' + srv.k }, signal: ctl.signal, cache: 'no-store', credentials: 'omit' });
    if (!r.ok) {
      const data = await r.json().catch(() => ({}));
      const e = new Error(data.error || `Error ${r.status}`);
      e.status = r.status;
      throw e;
    }
    return { data: await r.arrayBuffer(), type: r.headers.get('Content-Type') || 'audio/mp4' };
  } catch (e) {
    if (e.status) throw e;
    const err = new Error('El ordenador de casa no responde. Puede que esté apagado o dormido.');
    err.status = 0;
    throw err;
  } finally {
    clearTimeout(t);
  }
}

/**
 * Qué trozo de la grabación hace falta para tocar encima: un compás antes de la primera nota
 * (para entrar a tiempo) hasta un segundo después del final. beats: segundos de la canción.
 */
export function clipRange(beats, meter = 4) {
  const ibi = beats[1] - beats[0];
  const start = Math.max(0, beats[0] - meter * ibi);
  const end = beats[beats.length - 1] + 1;
  return { start: Math.round(start * 1000) / 1000, dur: Math.round(Math.min(120, end - start) * 1000) / 1000 };
}

/** Notas dentro del trozo [start, start+len), con el tiempo contado desde el principio del trozo. */
export function sliceNotes(notes, start, len) {
  return notes
    .filter((n) => n.s >= start && n.s < start + len)
    .map((n) => ({ ...n, s: n.s - start, d: Math.min(n.d, start + len - n.s) }));
}

/** Segundos de voz cantada dentro de un trozo. */
export const sungIn = (notes, start, len) => sliceNotes(notes, start, len).reduce((a, n) => a + n.d, 0);

/**
 * Dónde empezar para que el trozo tenga la mayor cantidad de canto (por segundos enteros).
 * A igualdad, gana el que empieza justo donde se empieza a cantar (sin silencio delante).
 */
export function bestWindow(notes, total, len) {
  let best = 0;
  let bestV = -Infinity;
  for (let s = 0; s + Math.min(len, total) <= total + 0.001; s += 1) {
    const inside = sliceNotes(notes, s, len);
    const sung = inside.reduce((a, n) => a + n.d, 0);
    const lead = inside.length ? inside[0].s : len;
    const v = sung - 0.05 * lead;
    if (v > bestV + 1e-9) { bestV = v; best = s; }
  }
  return best;
}

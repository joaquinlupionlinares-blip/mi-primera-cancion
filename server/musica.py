"""Buscar canciones por su nombre en el catálogo de YouTube Music (canciones de estudio, con artista y álbum).

Se usa ytmusicapi sin cuenta: solo lee el catálogo público. El audio de estudio es lo que mejor se separa,
y las versiones sin voz (karaoke, instrumental) se quitan porque de ellas no sale melodía.
Las canciones marcadas como explícitas no se enseñan: la app es para una niña.
"""
import re

from enlaces import YT_ID

# versiones sin voz o deformadas: de ellas no sale la melodía que se canta
NO_VOICE = re.compile(r"karaoke|instrumental|pista\b|backing track|\b8d\b|nightcore|slowed|sped up|speed up|reverb|bass boosted|8[- ]?bit|emulation|chiptune|music ?box|lullaby|canci[oó]n de cuna version|tribute|tributo|ringtone|tono de llamada", re.I)
# se aceptan, pero detrás de la versión original
LESS = re.compile(r"\b(remix|live|en vivo|en directo|directo|acoustic|ac[uú]stic[oa]|cover|versi[oó]n|mashup|medley|edit)\b", re.I)
THUMB = re.compile(r"^https://(lh3|yt3)\.googleusercontent\.com/[A-Za-z0-9_\-/=.]+$|^https://i\.ytimg\.com/vi/[A-Za-z0-9_-]{11}/[a-z0-9_]+\.jpg$")
MIN_S, MAX_S = 30, 10 * 60


def _norm(s):
    s = str(s or "").lower()
    for a, b in (("á", "a"), ("é", "e"), ("í", "i"), ("ó", "o"), ("ú", "u"), ("ü", "u"), ("ñ", "n")):
        s = s.replace(a, b)
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def rank_songs(entries, q, limit=6):
    """Resultados de ytmusicapi (filter='songs') → lista limpia y ordenada para la app."""
    words = set(_norm(q).split())
    out = []
    for i, e in enumerate(entries or []):
        vid = str(e.get("videoId") or "")
        secs = int(e.get("duration_seconds") or 0)
        title = str(e.get("title") or "").strip()
        artists = ", ".join(a.get("name", "") for a in (e.get("artists") or []) if a.get("name"))
        album = str((e.get("album") or {}).get("name") or "")
        if not YT_ID.match(vid) or not title or not (MIN_S <= secs <= MAX_S):
            continue
        if e.get("isExplicit"):
            continue
        if NO_VOICE.search(f"{title} {artists} {album}"):
            continue
        tw, aw = set(_norm(title).split()), set(_norm(artists).split())
        n = max(1, len(words))
        hit = len(words & (tw | aw)) / n           # cuánto de lo escrito aparece
        in_title = len(words & tw) / n
        by_artist = 1.0 if words & aw else 0.0     # si escribió el artista, que sea de verdad el artista
        extra = len(tw - words)                    # palabras de más en el título: «(8-Bit … Emulation)», «(feat. …)»
        score = hit * 3 + in_title * 2 + by_artist * 1.5 - extra * 0.15 - (1.5 if LESS.search(title) else 0) - i * 0.05
        thumbs = [t.get("url", "") for t in (e.get("thumbnails") or [])]
        thumb = next((t for t in reversed(thumbs) if THUMB.match(t)), "")
        out.append({"id": vid, "titulo": title[:120], "artista": artists[:120], "canal": artists[:80], "album": album[:120],
                    "segundos": secs, "portada": thumb, "fuente": "ytmusic", "_s": score})
    seen, res = set(), []
    for r in sorted(out, key=lambda r: -r["_s"]):
        k = (_norm(r["titulo"]), _norm(r["artista"]))
        if k in seen:
            continue
        seen.add(k)
        r.pop("_s")
        res.append(r)
        if len(res) >= limit:
            break
    return res


_YT = None


def search_ytmusic(q, limit=6):
    """Canciones del catálogo de YouTube Music para q (ya limpio)."""
    global _YT
    from ytmusicapi import YTMusic

    if _YT is None:
        _YT = YTMusic(location="ES")  # con language='es' devuelve 0 canciones (ytmusicapi 1.12)
    return rank_songs(_YT.search(q, filter="songs", limit=20), q, limit)

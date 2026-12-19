"""Qué enlaces acepta el servidor. Nunca se pasa a yt-dlp el texto que llega: se reconstruye la dirección.

- YouTube y YouTube Music: se saca el identificador del vídeo (11 caracteres) y se descarga ese vídeo.
- Spotify: solo canciones (track). Se lee su nombre y artista en la página pública y se busca en YouTube.
"""
import html
import re
import urllib.request
from urllib.parse import parse_qs, urlparse

YT_ID = re.compile(r"^[A-Za-z0-9_-]{11}$")
SP_ID = re.compile(r"^[A-Za-z0-9]{10,40}$")
UA = "Mozilla/5.0 (compatible; MPC-servidor/1.0)"


def _host(u):
    return (u.hostname or "").lower().rstrip(".")


def _is(host, domain):
    return host == domain or host.endswith("." + domain)


def parse_link(text):
    """('youtube', id) | ('spotify', id) | ('spotify-corto', url) | None"""
    s = str(text or "").strip()[:500]
    m = re.match(r"^spotify:track:([A-Za-z0-9]{10,40})$", s)
    if m:
        return ("spotify", m.group(1))
    try:
        u = urlparse(s)
    except ValueError:
        return None
    if u.scheme not in ("http", "https") or u.username or u.password:
        return None
    host = _host(u)
    path = [p for p in u.path.split("/") if p]
    if host == "youtu.be" and path and YT_ID.match(path[0]):
        return ("youtube", path[0])
    if _is(host, "youtube.com"):
        if path[:1] == ["watch"]:
            v = parse_qs(u.query).get("v", [""])[0]
            return ("youtube", v) if YT_ID.match(v) else None
        if len(path) >= 2 and path[0] in ("shorts", "embed", "live") and YT_ID.match(path[1]):
            return ("youtube", path[1])
        return None
    if host == "open.spotify.com":
        # /track/ID o /intl-es/track/ID
        if path and path[0].startswith("intl-"):
            path = path[1:]
        if len(path) >= 2 and path[0] == "track" and SP_ID.match(path[1]):
            return ("spotify", path[1])
        return None
    if host == "spotify.link" and len(path) == 1 and re.match(r"^[A-Za-z0-9]{4,20}$", path[0]):
        return ("spotify-corto", f"https://spotify.link/{path[0]}")
    return None


def youtube_url(video_id):
    assert YT_ID.match(video_id)
    return f"https://www.youtube.com/watch?v={video_id}"


def resolve_short(url, timeout=10):
    """spotify.link → ('spotify', id) siguiendo la redirección, o None."""
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        final = r.geturl()
    p = parse_link(final)
    return p if p and p[0] == "spotify" else None


def _meta(page, prop):
    m = re.search(r'<meta[^>]+property="' + re.escape(prop) + r'"[^>]+content="([^"]*)"', page)
    return html.unescape(m.group(1)).strip() if m else ""


def spotify_info(track_id, timeout=10):
    """Nombre y artista de una canción de Spotify, leídos de su página pública."""
    assert SP_ID.match(track_id)
    req = urllib.request.Request(f"https://open.spotify.com/track/{track_id}", headers={"User-Agent": UA, "Accept-Language": "es"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        page = r.read(600_000).decode("utf-8", "replace")
    title = _meta(page, "og:title")
    desc = _meta(page, "og:description")  # «Miley Cyrus · Flowers · Song · 2023»
    artist = desc.split(" · ")[0].strip() if " · " in desc else ""
    return {"title": title[:120], "artist": artist[:120]}


def clean_search(text):
    """Texto del buscador de la app → texto seguro para buscar, o None. Nunca es una dirección ni una opción."""
    # sin «:» no puede parecer una dirección ni otro buscador (https:, ytsearch:); sin «-» delante, ni una opción
    q = re.sub(r"[\x00-\x1f\x7f\"\\<>:]", " ", str(text or ""))
    q = re.sub(r"\s+", " ", q).strip().lstrip("-").strip()[:80]
    return q if len(q) >= 2 else None


def search_query(title, artist):
    q = re.sub(r"[\"\\\n\r\t]", " ", f"{artist} {title}").strip()
    q = re.sub(r"\s+", " ", q)[:150]
    return f"ytsearch5:{q} audio" if q else None

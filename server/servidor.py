"""Servidor de «Mi Primera Canción» (este ordenador).

Recibe el enlace de una canción (YouTube, YouTube Music o Spotify), descarga su audio de YouTube,
separa la voz y devuelve sus notas y sus golpes. Las notas se guardan en una caché para no repetir el trabajo;
la canción (original y sin voz) se guarda en datos/audio para tocar encima, y solo se entrega con la clave.
La partitura la escribe la app en el móvil.

Dos puertos, los dos solo en 127.0.0.1:
  - API (MPC_PORT, 8841): es lo único que se publica con Tailscale Funnel. Pide la clave en cada petición.
  - Emparejar (MPC_PAIR_PORT, 8842): muestra el QR con la clave. Nunca se publica.

Arranque:  server\\.venv\\Scripts\\python server\\servidor.py
"""
import base64
import hmac
import json
import os
import queue
import secrets
import shutil
import sys
import threading
import time
import traceback
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE / "datos"  # fuera de git: clave, caché de notas, temporales
TMP = DATA / "tmp"
CACHE = DATA / "cache"
for d in (TMP, CACHE):
    d.mkdir(parents=True, exist_ok=True)

VERSION = "1"
PORT = int(os.environ.get("MPC_PORT", "8841"))
PAIR_PORT = int(os.environ.get("MPC_PAIR_PORT", "8842"))
APP_URL = os.environ.get("MPC_APP_URL", "https://joaquinlupionlinares-blip.github.io/mi-primera-cancion/")
ORIGINS = {"https://joaquinlupionlinares-blip.github.io"}
MAX_SECONDS = 15 * 60
MAX_QUEUE = 3
JOB_TTL = 3600

import cancion_audio  # noqa: E402
from enlaces import YT_ID, clean_search, parse_link, resolve_short, search_query, spotify_info, youtube_url  # noqa: E402


# ---------------------------------------------------------------- voz de la profe con nombre
# Frases que dicen el nombre de la niña: se generan en este ordenador (tools/voz/generar.py --nombre …)
# y se guardan en datos/voz/<nombre>/. Nunca van en la web pública; la app las pide con la clave.
import re  # noqa: E402

VOZ_DIR = DATA / "voz"
VOZ_ID = re.compile(r"[A-Za-z0-9_]{1,40}")


def voz_indice():
    if not VOZ_DIR.is_dir():
        return None
    for d in sorted(VOZ_DIR.iterdir(), key=lambda x: x.stat().st_mtime, reverse=True):
        f = d / "indice.json"
        if d.is_dir() and f.exists():
            try:
                ix = json.loads(f.read_text(encoding="utf-8"))
            except ValueError:
                continue
            if ix.get("nombre") and ix.get("dur"):
                ix["dur"] = {k: v for k, v in ix["dur"].items() if VOZ_ID.fullmatch(k) and (d / f"{k}.mp3").exists()}
                ix["_dir"] = d
                return ix
    return None


# ---------------------------------------------------------------- clave
def load_key():
    f = DATA / "clave.txt"
    if not f.exists():
        f.write_text(secrets.token_urlsafe(32), encoding="utf-8")
    return f.read_text(encoding="utf-8").strip()


KEY = load_key()


def public_url():
    f = DATA / "url_publica.txt"
    return os.environ.get("MPC_PUBLIC_URL") or (f.read_text(encoding="utf-8").strip() if f.exists() else "")


def origin_ok(origin):
    if not origin:
        return False
    if origin in ORIGINS:
        return True
    # pruebas en este ordenador
    return origin.startswith("http://127.0.0.1:") or origin.startswith("http://localhost:")


def log(*a):
    print(time.strftime("%H:%M:%S"), *a, flush=True)


# ---------------------------------------------------------------- trabajos
JOBS = {}
LOCK = threading.Lock()
Q = queue.Queue()


def job_public(j):
    out = {k: j[k] for k in ("id", "estado", "fase", "progreso", "titulo", "artista", "segundos", "error", "dispositivo") if k in j}
    if j.get("estado") == "listo":
        out["notas"] = j["notas"]
        for k in ("pulsos", "tempo", "audio"):
            if j.get(k) is not None:
                out[k] = j[k]
    return out


def set_job(j, **kw):
    with LOCK:
        j.update(kw)
        j["t"] = time.time()


def new_job(link, title, artist):
    with LOCK:
        now = time.time()
        for k in [k for k, v in JOBS.items() if now - v["t"] > JOB_TTL]:
            del JOBS[k]
        waiting = sum(1 for v in JOBS.values() if v["estado"] in ("cola", "trabajando"))
        if waiting >= MAX_QUEUE:
            return None
        j = {"id": uuid.uuid4().hex, "estado": "cola", "fase": "En cola", "progreso": 0, "titulo": title, "artista": artist,
             "link": link, "t": now}
        JOBS[j["id"]] = j
    Q.put(j["id"])
    return j


def cache_get(key):
    f = CACHE / f"{key}.json"
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else None


def cache_put(key, data):
    (CACHE / f"{key}.json").write_text(json.dumps(data), encoding="utf-8")


def download(target, workdir, j, search=False):
    """Descarga el audio con yt-dlp (en este proceso, sin consola). Devuelve (ruta, info)."""
    import yt_dlp

    def hook(d):
        if d.get("status") == "downloading" and d.get("total_bytes"):
            set_job(j, progreso=0.05 + 0.25 * d["downloaded_bytes"] / d["total_bytes"])

    # YouTube exige resolver sus retos en JavaScript: Node (ya instalado) y los scripts oficiales de yt-dlp (yt-dlp-ejs)
    base = {"quiet": True, "no_warnings": True, "noplaylist": True, "cachedir": False, "socket_timeout": 20,
            "js_runtimes": {"node": {}}}
    if search:
        with yt_dlp.YoutubeDL({**base, "extract_flat": "in_playlist"}) as y:
            res = y.extract_info(target, download=False)
        cands = [e for e in (res.get("entries") or []) if e.get("id") and 60 <= (e.get("duration") or 0) <= MAX_SECONDS]
        if not cands:
            raise RuntimeError("No he encontrado esa canción en YouTube.")
        target = youtube_url(cands[0]["id"])
    opts = {**base, "format": "bestaudio/best", "outtmpl": str(workdir / "audio.%(ext)s"), "progress_hooks": [hook],
            "max_filesize": 80 * 1024 * 1024}
    with yt_dlp.YoutubeDL(opts) as y:
        info = y.extract_info(target, download=False)
        if (info.get("duration") or 0) > MAX_SECONDS:
            raise RuntimeError("Esa canción es muy larga (más de 15 minutos).")
        info = y.extract_info(target, download=True)
        path = Path(y.prepare_filename(info))
    if not path.exists():
        found = list(workdir.glob("audio.*"))
        if not found:
            raise RuntimeError("No se ha podido descargar la canción.")
        path = found[0]
    return path, info


SEARCH_LOCK = threading.Lock()  # una búsqueda a la vez
CLIP_LOCK = threading.Semaphore(2)  # trozos de audio preparándose a la vez
SEARCH_CACHE = {}  # texto → (hora, resultados)


def search_songs(q):
    """Primero el catálogo de YouTube Music (canciones de estudio con artista); si falla o no hay nada, YouTube."""
    key = "m:" + q.lower()
    hit = SEARCH_CACHE.get(key)
    if hit and time.time() - hit[0] < 3600:
        return hit[1]
    out = []
    try:
        from musica import search_ytmusic

        out = search_ytmusic(q)
    except Exception as e:  # noqa: BLE001
        log("YouTube Music no responde, busco en YouTube:", type(e).__name__, str(e)[:150])
    if not out:
        out = search_youtube(q)
    if len(SEARCH_CACHE) > 100:
        SEARCH_CACHE.clear()
    SEARCH_CACHE[key] = (time.time(), out)
    return out


def search_youtube(q):
    """Hasta 6 canciones de YouTube para el texto q (ya limpio). Solo id, título, canal y duración."""
    key = q.lower()
    hit = SEARCH_CACHE.get(key)
    if hit and time.time() - hit[0] < 3600:
        return hit[1]
    import yt_dlp

    opts = {"quiet": True, "no_warnings": True, "cachedir": False, "socket_timeout": 15, "extract_flat": "in_playlist",
            "js_runtimes": {"node": {}}}
    with yt_dlp.YoutubeDL(opts) as y:
        res = y.extract_info(f"ytsearch10:{q}", download=False)
    out = []
    for e in res.get("entries") or []:
        vid, secs = str(e.get("id") or ""), e.get("duration") or 0
        if YT_ID.match(vid) and 30 <= secs <= MAX_SECONDS:
            out.append({"id": vid, "titulo": str(e.get("title") or "")[:120], "canal": str(e.get("channel") or e.get("uploader") or "")[:80],
                        "segundos": int(secs)})
        if len(out) >= 6:
            break
    if len(SEARCH_CACHE) > 100:
        SEARCH_CACHE.clear()
    SEARCH_CACHE[key] = (time.time(), out)
    return out


def ready(cached, ckey):
    """Lo guardado sirve si tiene las notas y el audio para tocar encima; los golpes antiguos se recalculan con ese audio."""
    if not (cached and "pulsos" in cached and cancion_audio.has_audio(ckey)):
        return None
    if cached.get("pulsos_v") != cancion_audio.PULSOS_V:
        cached["pulsos"], cached["tempo"] = cancion_audio.beats_from_saved(ckey)
        cached["pulsos_v"] = cancion_audio.PULSOS_V
        cache_put(ckey, cached)
    return cached


def process(j):
    from notas import detect_notes
    from separar import separate_full

    kind, ident = j["link"]
    if kind == "spotify-corto":
        r = resolve_short(ident)
        if not r:
            raise RuntimeError("Ese enlace corto de Spotify no lleva a una canción.")
        kind, ident = r
    title, artist = j.get("titulo") or "", j.get("artista") or ""
    if kind == "spotify":
        set_job(j, fase="Buscando la canción…", progreso=0.02)
        cached = ready(cache_get(f"sp_{ident}"), f"sp_{ident}")
        if cached:
            return cached
        info = spotify_info(ident)
        title, artist = info["title"] or title, info["artist"] or artist
        q = search_query(title, artist)
        if not q:
            raise RuntimeError("No he podido leer el nombre de esa canción en Spotify.")
        target, search, ckey = q, True, f"sp_{ident}"
    else:
        cached = ready(cache_get(f"yt_{ident}"), f"yt_{ident}")
        if cached:
            return cached
        target, search, ckey = youtube_url(ident), False, f"yt_{ident}"
    workdir = TMP / j["id"]
    workdir.mkdir(parents=True, exist_ok=True)
    try:
        set_job(j, fase="Descargando la canción…", progreso=0.05)
        path, info = download(target, workdir, j, search=search)
        if not title:
            title = (info.get("track") or info.get("title") or "")[:120]
            artist = artist or (info.get("artist") or info.get("uploader") or "")[:120]
        set_job(j, fase="Separando la voz…", progreso=0.35, titulo=title, artista=artist)
        voz, inst, mix, dev, secs = separate_full(path, max_seconds=MAX_SECONDS)
        set_job(j, fase="Escuchando la voz…", progreso=0.75, dispositivo=dev, segundos=round(secs, 1))
        notes = detect_notes(voz, 22050)
        set_job(j, fase="Preparando la música para tocar encima…", progreso=0.9)
        pulsos, tempo = cancion_audio.beats(mix)
        cancion_audio.save(ckey, mix, inst)  # la original y sin voz, para tocar encima (solo aquí y con la clave)
    finally:
        shutil.rmtree(workdir, ignore_errors=True)  # la descarga original no se guarda
    res = {"titulo": title, "artista": artist, "segundos": round(secs, 1), "notas": notes, "dispositivo": dev,
           "pulsos": pulsos, "tempo": tempo, "pulsos_v": cancion_audio.PULSOS_V, "audio": ckey}
    cache_put(ckey, res)
    return res


def worker():
    while True:
        jid = Q.get()
        j = JOBS.get(jid)
        if not j:
            continue
        set_job(j, estado="trabajando")
        t0 = time.time()
        try:
            res = process(j)
            set_job(j, estado="listo", fase="Listo", progreso=1, titulo=res["titulo"], artista=res["artista"],
                    segundos=res["segundos"], notas=res["notas"], dispositivo=res.get("dispositivo"),
                    pulsos=res.get("pulsos"), tempo=res.get("tempo"), audio=res.get("audio"))
            log(f"listo: «{res['titulo']}» · {len(res['notas'])} notas · {time.time() - t0:.0f} s")
        except Exception as e:  # noqa: BLE001
            msg = str(e) if isinstance(e, RuntimeError) else "No he podido sacar esa canción. Prueba con otro enlace."
            if "Sign in to confirm" in str(e) or "bot" in str(e).lower():
                msg = "YouTube no deja descargar esa canción ahora. Prueba más tarde o con otro enlace."
            set_job(j, estado="error", fase="Error", error=msg)
            log("error:", type(e).__name__, str(e)[:300])
            traceback.print_exc(limit=2)


# ---------------------------------------------------------------- API (lo que se publica)
class Api(BaseHTTPRequestHandler):
    server_version = "MPC"
    sys_version = ""

    def log_message(self, fmt, *args):  # sin direcciones ni claves en el registro
        pass

    def _cors(self):
        o = self.headers.get("Origin", "")
        if origin_ok(o):
            self.send_header("Access-Control-Allow-Origin", o)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Headers", "Authorization, Content-Type")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Max-Age", "600")

    def _send(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self._cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _auth(self):
        h = self.headers.get("Authorization", "")
        ok = h.startswith("Bearer ") and hmac.compare_digest(h[7:].encode(), KEY.encode())
        if not ok:
            time.sleep(0.5)
            self._send(401, {"error": "Falta la clave de este móvil."})
        return ok

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        p = self.path.split("?")[0]
        if not p.startswith("/api/"):
            return self._send(404, {"error": "No existe."})
        if not self._auth():
            return
        if p == "/api/salud":
            return self._send(200, {"ok": True, "version": VERSION})
        if p.startswith("/api/canciones/"):
            j = JOBS.get(p.rsplit("/", 1)[1])
            return self._send(200, job_public(j)) if j else self._send(404, {"error": "No encuentro ese trabajo."})
        if p == "/api/buscar":
            from urllib.parse import parse_qs, urlsplit

            q = clean_search(parse_qs(urlsplit(self.path).query).get("q", [""])[0])
            if not q:
                return self._send(400, {"error": "Escribe el nombre de una canción."})
            if not SEARCH_LOCK.acquire(timeout=20):
                return self._send(429, {"error": "Estoy buscando otra cosa. Prueba en un momento."})
            try:
                res = search_songs(q)
            except Exception as e:  # noqa: BLE001
                log("error al buscar:", type(e).__name__, str(e)[:200])
                return self._send(502, {"error": "No he podido buscar ahora. Prueba en un rato."})
            finally:
                SEARCH_LOCK.release()
            log(f"búsqueda: {len(res)} resultados")
            return self._send(200, {"resultados": res})
        if p.startswith("/api/audio/"):
            return self._audio(p.rsplit("/", 1)[1])
        if p == "/api/voz":
            ix = voz_indice()
            if not ix:
                return self._send(404, {"error": "No hay frases con nombre."})
            return self._send(200, {"nombre": ix["nombre"], "version": ix.get("version", ""), "dur": ix["dur"]})
        if p.startswith("/api/voz/"):
            return self._voz(p.rsplit("/", 1)[1])
        return self._send(404, {"error": "No existe."})

    def _voz(self, fid):
        """Una frase de la profe que dice el nombre de la niña (privada: solo con la clave)."""
        ix = voz_indice()
        if not ix or not VOZ_ID.fullmatch(fid) or fid not in ix["dur"]:
            return self._send(404, {"error": "No existe."})
        body = (ix["_dir"] / f"{fid}.mp3").read_bytes()
        self.send_response(200)
        self._cors()
        self.send_header("Content-Type", "audio/mpeg")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _audio(self, key):
        """El trozo de la canción (original o sin voz) en el tono de la partitura, para tocar encima."""
        from urllib.parse import parse_qs, urlsplit

        req = cancion_audio.parse_clip(key, parse_qs(urlsplit(self.path).query))
        if not req:
            return self._send(400, {"error": "Petición no válida."})
        if not cancion_audio.has_audio(req[0]):
            return self._send(404, {"error": "No tengo guardada esa canción. Sácala otra vez."})
        if not CLIP_LOCK.acquire(timeout=60):
            return self._send(429, {"error": "Estoy preparando otra canción. Prueba en un momento."})
        try:
            body = cancion_audio.clip(*req)
        except Exception as e:  # noqa: BLE001
            log("error al cortar el audio:", type(e).__name__, str(e)[:200])
            return self._send(500, {"error": "No he podido preparar la música."})
        finally:
            CLIP_LOCK.release()
        if body is None:
            return self._send(404, {"error": "No tengo guardada esa canción. Sácala otra vez."})
        self.send_response(200)
        self._cors()
        self.send_header("Content-Type", "audio/mp4")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
        log(f"audio: {req[1]} {req[3]:.0f} s, {req[4]:+d} semitonos, {len(body) // 1024} KB")

    def do_POST(self):
        p = self.path.split("?")[0]
        if p != "/api/canciones":
            return self._send(404, {"error": "No existe."})
        if not self._auth():
            return
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > 4096:
            return self._send(400, {"error": "Petición no válida."})
        try:
            body = json.loads(self.rfile.read(n))
        except ValueError:
            return self._send(400, {"error": "Petición no válida."})
        link = parse_link(body.get("url"))
        if not link:
            return self._send(400, {"error": "Ese enlace no es de una canción de YouTube, YouTube Music o Spotify."})
        title = str(body.get("titulo") or "")[:120]
        artist = str(body.get("artista") or "")[:120]
        j = new_job(link, title, artist)
        if not j:
            return self._send(429, {"error": "Hay otras canciones en marcha. Prueba en un rato."})
        log(f"nueva: {link[0]} «{title}»")
        return self._send(202, job_public(j))


# ---------------------------------------------------------------- emparejar (solo en este ordenador)
class Pair(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass

    def do_GET(self):
        if self.client_address[0] != "127.0.0.1" or self.headers.get("Host", "").split(":")[0] not in ("127.0.0.1", "localhost"):
            self.send_response(403)
            self.end_headers()
            return
        url = public_url()
        if not url:
            page = "<p>Falta la dirección pública del servidor (datos/url_publica.txt).</p>"
        else:
            import qrcode
            import qrcode.image.svg

            code = base64.urlsafe_b64encode(json.dumps({"u": url, "k": KEY}).encode()).decode().rstrip("=")
            link = f"{APP_URL}#emparejar={code}"
            svg = qrcode.make(link, image_factory=qrcode.image.svg.SvgPathImage, box_size=12).to_string().decode()
            page = f"""<h1>Emparejar su móvil</h1>
<ol><li>Abre la cámara de su móvil y apunta a este código.</li>
<li>Toca el aviso para abrir «Mi Primera Canción». Saldrá «Conectado con el ordenador de casa».</li>
<li>En iPhone, si usa la app desde la pantalla de inicio, en el aviso toca «Copiar código» y pégalo dentro de la app
(Sacar la partitura → Conectar con el ordenador de casa).</li></ol>
<div style="max-width:360px">{svg}</div>
<p>No compartas este código: con él se puede usar el servidor.</p>"""
        body = f"""<!doctype html><meta charset="utf-8"><title>Emparejar</title>
<body style="font-family:system-ui;max-width:640px;margin:24px auto;line-height:1.5">{page}</body>""".encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def update_ytdlp():
    """YouTube cambia a menudo y yt-dlp se arregla con actualizaciones: como mucho una vez cada 3 días."""
    import subprocess

    stamp = DATA / "ytdlp_actualizado.txt"
    if stamp.exists() and time.time() - stamp.stat().st_mtime < 3 * 86400:
        return
    try:
        r = subprocess.run([sys.executable.replace("pythonw.exe", "python.exe"), "-m", "pip", "install", "-q", "-U", "yt-dlp", "yt-dlp-ejs"],
                           capture_output=True, text=True, timeout=600, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
        stamp.write_text(time.strftime("%Y-%m-%d %H:%M"), encoding="utf-8")
        log("yt-dlp actualizado" if r.returncode == 0 else f"no se pudo actualizar yt-dlp: {r.stderr[-200:]}")
    except Exception as e:  # noqa: BLE001
        log("no se pudo actualizar yt-dlp:", e)


def main():
    if "--consola" not in sys.argv:  # sin ventana: el registro va a datos/servidor.log
        sys.stdout = sys.stderr = open(DATA / "servidor.log", "a", encoding="utf-8", buffering=1)
    if "--sin-actualizar" not in sys.argv:
        threading.Thread(target=update_ytdlp, daemon=True).start()
    threading.Thread(target=worker, daemon=True).start()
    api = ThreadingHTTPServer(("127.0.0.1", PORT), Api)
    pair = ThreadingHTTPServer(("127.0.0.1", PAIR_PORT), Pair)
    threading.Thread(target=pair.serve_forever, daemon=True).start()
    log(f"servidor listo en 127.0.0.1:{PORT} · emparejar en http://127.0.0.1:{PAIR_PORT}/")
    try:
        api.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    sys.exit(main())

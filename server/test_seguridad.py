"""Comprueba que el servidor arrancado rechaza lo que debe (sin mostrar la clave).

Uso:  .venv\\Scripts\\python test_seguridad.py [--base https://…]   (por defecto http://127.0.0.1:8841)
Con --base apuntando a la dirección pública se comprueba también desde fuera; la página de emparejar
se comprueba siempre en este ordenador y, con --base, que desde fuera NO se ve.
"""
import sys
import urllib.error
import urllib.request

from probar import KEY, base

APP = "https://joaquinlupionlinares-blip.github.io"
PAIR = "http://127.0.0.1:8842"


def raw(path, method="GET", headers=None, body=None, at=None):
    req = urllib.request.Request((at or base) + path, data=body, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers)


def post(url, key=KEY):
    import json
    return raw("/api/canciones", "POST", {"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
               json.dumps({"url": url}).encode())[0]


checks = [
    ("sin clave → 401", raw("/api/salud")[0] == 401),
    ("clave falsa → 401", raw("/api/salud", headers={"Authorization": "Bearer " + "x" * 43})[0] == 401),
    ("clave buena → 200", raw("/api/salud", headers={"Authorization": f"Bearer {KEY}"})[0] == 200),
    ("pedir canción sin clave → 401", post("https://www.youtube.com/watch?v=caGafdRv4uU", key="mala") == 401),
]
for bad in ["https://example.com/a", "file:///C:/Windows/win.ini", "https://www.youtube.com/watch?v=--exec=calc",
            "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M", "ytsearch:algo", "https://youtube.com.evil.example/watch?v=caGafdRv4uU"]:
    checks.append((f"enlace trampa {bad[:45]} → 400", post(bad) == 400))
checks += [
    ("cuerpo enorme → 400", raw("/api/canciones", "POST", {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"}, b"x" * 5000)[0] == 400),
    ("otra web no recibe permiso CORS", "Access-Control-Allow-Origin" not in raw("/api/salud", headers={"Authorization": f"Bearer {KEY}", "Origin": "https://web-mala.example"})[1]),
    ("la app sí recibe permiso CORS", raw("/api/salud", headers={"Authorization": f"Bearer {KEY}", "Origin": APP})[1].get("Access-Control-Allow-Origin") == APP),
    ("la API no sirve páginas → 404", raw("/")[0] == 404),
    ("buscar sin clave → 401", raw("/api/buscar?q=hola")[0] == 401),
    ("buscar vacío → 400", raw("/api/buscar?q=%20", headers={"Authorization": f"Bearer {KEY}"})[0] == 400),
    ("trabajo inexistente → 404", raw("/api/canciones/noexiste", headers={"Authorization": f"Bearer {KEY}"})[0] == 404),
    ("audio sin clave → 401", raw("/api/audio/yt_l1T1fvkMEoc?tipo=mix&inicio=0&dur=5")[0] == 401),
    ("audio con nombre trampa → 400", raw("/api/audio/..%2Fclave?tipo=mix", headers={"Authorization": f"Bearer {KEY}"})[0] == 400),
    ("audio con tipo trampa → 400", raw("/api/audio/yt_l1T1fvkMEoc?tipo=..%2F..%2Fclave", headers={"Authorization": f"Bearer {KEY}"})[0] == 400),
    ("audio con trozo enorme → 400", raw("/api/audio/yt_l1T1fvkMEoc?tipo=mix&inicio=0&dur=9999", headers={"Authorization": f"Bearer {KEY}"})[0] == 400),
    ("audio con tono imposible → 400", raw("/api/audio/yt_l1T1fvkMEoc?tipo=mix&semitonos=12", headers={"Authorization": f"Bearer {KEY}"})[0] == 400),
    ("audio de una canción que no está → 404", raw("/api/audio/yt_nonononono0?tipo=mix&inicio=0&dur=5", headers={"Authorization": f"Bearer {KEY}"})[0] == 404),
    ("emparejar desde este ordenador → 200", raw("/", at=PAIR)[0] == 200),
    ("emparejar con un Host de fuera → 403", raw("/", at=PAIR, headers={"Host": "casa.example.ts.net"})[0] == 403),
]
if "--base" in sys.argv:
    # desde fuera, la página de emparejar no existe (la API responde 404 en «/»)
    checks.append(("desde fuera no se ve la página de emparejar", raw("/")[0] == 404))
fails = [n for n, ok in checks if not ok]
for n, ok in checks:
    print("OK   " if ok else "FALLO", n)
print(f"{len(checks) - len(fails)}/{len(checks)}")
sys.exit(1 if fails else 0)

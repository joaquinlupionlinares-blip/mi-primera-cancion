"""Prueba el servidor desde este ordenador, como lo haría la app (sin mostrar la clave).

Uso:  .venv\\Scripts\\python probar.py URL [--base http://127.0.0.1:8841]
"""
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
KEY = (HERE / "datos" / "clave.txt").read_text(encoding="utf-8").strip()
base = sys.argv[sys.argv.index("--base") + 1] if "--base" in sys.argv else "http://127.0.0.1:8841"


def call(path, body=None, key=KEY):
    req = urllib.request.Request(base + path, data=json.dumps(body).encode() if body else None, method="POST" if body else "GET",
                                 headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json",
                                          "Origin": "https://joaquinlupionlinares-blip.github.io"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, json.loads(r.read()), dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read() or b"{}"), dict(e.headers)


if __name__ == "__main__":
    t0 = time.time()
    code, j, h = call("/api/canciones", {"url": sys.argv[1], "titulo": "", "artista": ""})
    print("alta:", code, j.get("estado"), "· CORS:", h.get("Access-Control-Allow-Origin"))
    last = None
    while j.get("estado") not in ("listo", "error"):
        time.sleep(2)
        code, j, _ = call(f"/api/canciones/{j['id']}")
        if j.get("fase") != last:
            last = j.get("fase")
            print(f"{time.time() - t0:5.0f} s · {last} · {j.get('progreso', 0):.0%}")
    if j["estado"] == "error":
        print("ERROR:", j.get("error"))
        sys.exit(1)
    n = j["notas"]
    print(f"listo en {time.time() - t0:.0f} s · «{j['titulo']}» · {j['artista']} · {j['segundos']} s · {len(n)} notas · {j.get('dispositivo')}")
    print("notas de 30 a 40 s:", [x["m"] for x in n if 30 <= x["s"] < 40][:30])
    out = HERE / "datos" / "ultima_prueba.json"
    out.write_text(json.dumps({"seconds": j["segundos"], "raw": n}), encoding="utf-8")

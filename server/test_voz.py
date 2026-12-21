"""Frases de la profe con el nombre de la niña: solo con la clave, sin nombres trampa.  python -m unittest test_voz.py

Arranca la API en un puerto libre de este ordenador con una carpeta de frases de prueba (no toca las de verdad).
"""
import json
import shutil
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer
from pathlib import Path

import servidor


class Voz(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = Path(tempfile.mkdtemp())
        d = cls.tmp / "lucia"
        d.mkdir()
        (d / "hola_manana.mp3").write_bytes(b"ID3" + b"\0" * 200)
        (d / "fin_3.mp3").write_bytes(b"ID3" + b"\1" * 300)
        (d / "indice.json").write_text(json.dumps({"nombre": "Lucía", "version": "t1", "dur": {"hola_manana": 1.5, "fin_3": 3.0, "falta": 2.0, "../clave": 1}}), encoding="utf-8")
        cls.old = servidor.VOZ_DIR
        servidor.VOZ_DIR = cls.tmp
        cls.srv = ThreadingHTTPServer(("127.0.0.1", 0), servidor.Api)
        cls.base = f"http://127.0.0.1:{cls.srv.server_address[1]}"
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()
        servidor.VOZ_DIR = cls.old
        shutil.rmtree(cls.tmp, ignore_errors=True)

    def get(self, path, key=True):
        h = {"Authorization": f"Bearer {servidor.KEY}"} if key else {}
        try:
            with urllib.request.urlopen(urllib.request.Request(self.base + path, headers=h), timeout=10) as r:
                return r.status, r.headers.get("Content-Type"), r.read()
        except urllib.error.HTTPError as e:
            return e.code, e.headers.get("Content-Type"), e.read()

    def test_indice_con_clave(self):
        code, ctype, body = self.get("/api/voz")
        self.assertEqual(code, 200)
        ix = json.loads(body)
        self.assertEqual(ix["nombre"], "Lucía")
        # solo las frases que existen y con nombre válido
        self.assertEqual(set(ix["dur"]), {"hola_manana", "fin_3"})

    def test_sin_clave_no(self):
        self.assertEqual(self.get("/api/voz", key=False)[0], 401)
        self.assertEqual(self.get("/api/voz/hola_manana", key=False)[0], 401)

    def test_frase(self):
        code, ctype, body = self.get("/api/voz/fin_3")
        self.assertEqual((code, ctype, len(body)), (200, "audio/mpeg", 303))

    def test_nombres_trampa(self):
        for p in ["/api/voz/..%2Fclave", "/api/voz/falta", "/api/voz/no_existe", "/api/voz/" + "a" * 60, "/api/voz/indice.json"]:
            self.assertEqual(self.get(p)[0], 404, p)


if __name__ == "__main__":
    unittest.main()

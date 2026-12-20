"""Audio para tocar encima: validación, golpes y tono del trozo.  python -m unittest test_audio.py"""
import subprocess
import unittest

import numpy as np

import cancion_audio as ca

SR = ca.SR
KEY = "yt_TESTtest_01"


def tone(freq, secs, sr=SR):
    t = np.arange(int(secs * sr)) / sr
    x = 0.4 * np.sin(2 * np.pi * freq * t).astype(np.float32)
    return np.stack([x, x])


def decode(data):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", "-", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                       input=data, capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.float32)


def pitch_hz(x):
    """Tono medio con pYIN (el pico de la FFT engaña con un sonido procesado)."""
    import librosa

    f0, _, _ = librosa.pyin(x.astype(float), fmin=100, fmax=600, sr=SR, frame_length=4096)
    return float(np.nanmedian(f0))


def cents(a, b):
    return 1200 * np.log2(a / b)


class Validar(unittest.TestCase):
    def test_claves(self):
        q = {"tipo": ["inst"], "inicio": ["28.5"], "dur": ["40"], "semitonos": ["-2"]}
        self.assertEqual(ca.parse_clip("yt_l1T1fvkMEoc", q), ("yt_l1T1fvkMEoc", "inst", 28.5, 40.0, -2))
        self.assertIsNotNone(ca.parse_clip("sp_" + "a" * 22, {}))
        for bad in ("../clave", "yt_short", "yt_l1T1fvkMEoc/../x", "", None, "yt_l1T1fvkMEoc.mix"):
            self.assertIsNone(ca.parse_clip(bad, q), bad)

    def test_parametros(self):
        for q in ({"tipo": ["todo"]}, {"semitonos": ["7"]}, {"dur": ["0"]}, {"dur": ["500"]}, {"inicio": ["-1"]},
                  {"inicio": ["abc"]}, {"semitonos": ["1.5"]}):
            self.assertIsNone(ca.parse_clip("yt_l1T1fvkMEoc", q), q)


class Audio(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        ca.save(KEY, tone(440, 12), tone(220, 12))

    @classmethod
    def tearDownClass(cls):
        for t in ca.TIPOS:
            ca.path(KEY, t).unlink(missing_ok=True)

    def test_guardado(self):
        self.assertTrue(ca.has_audio(KEY))
        self.assertFalse(ca.has_audio("yt_nonononono"))

    def test_trozo_mismo_tono(self):
        x = decode(ca.clip(KEY, "mix", 2.0, 6.0, 0))
        self.assertAlmostEqual(len(x) / SR, 6.0, delta=0.08)
        self.assertLess(abs(cents(pitch_hz(x[SR:5 * SR]), 440)), 15)

    def test_trozo_dos_semitonos_mas(self):
        x = decode(ca.clip(KEY, "inst", 2.0, 6.0, 2))
        self.assertAlmostEqual(len(x) / SR, 6.0, delta=0.08)  # misma duración: no cambia la velocidad
        self.assertLess(abs(cents(pitch_hz(x[SR:5 * SR]), 220 * 2 ** (2 / 12))), 15)

    def test_trozo_a_tiempo(self):
        """Un golpe en el segundo 3 de la canción cae en el 1 del trozo que empieza en el 2 (la partitura va con el audio)."""
        key = "yt_TESTtest_02"
        x = np.zeros((2, 6 * SR), dtype=np.float32)
        x[:, 3 * SR:3 * SR + 200] = 0.9
        ca.save(key, x, x)
        try:
            y = decode(ca.clip(key, "mix", 2.0, 3.5, 0))
            self.assertAlmostEqual(np.argmax(np.abs(y)) / SR, 1.0, delta=0.012)
        finally:
            for t in ca.TIPOS:
                ca.path(key, t).unlink(missing_ok=True)

    def test_sin_audio(self):
        self.assertIsNone(ca.clip("yt_nonononono", "mix", 0, 5, 0))


class Golpes(unittest.TestCase):
    def test_112_bpm(self):
        secs, bpm = 20, 112
        rng = np.random.default_rng(0)
        x = np.zeros(int(secs * SR), dtype=np.float32)
        for k in range(int(secs * bpm / 60)):
            i = int(k * 60 / bpm * SR)
            n = np.arange(2000)
            x[i:i + 2000] += (0.8 * np.sin(2 * np.pi * 60 * n / SR) * np.exp(-n / 400)).astype(np.float32)  # bombo
            x[i:i + 220] += (0.5 * rng.standard_normal(220) * np.exp(-np.arange(220) / 50)).astype(np.float32)  # y su chasquido
        bt, tempo = ca.beats(np.stack([x, x]))
        ibi = np.median(np.diff(bt))
        self.assertAlmostEqual(60 / ibi, bpm, delta=2)
        self.assertAlmostEqual(tempo, bpm, delta=3)
        # cada golpe, sobre su bombo (la partitura va con el audio): menos de 10 ms
        true = np.arange(int(secs * bpm / 60)) * 60 / bpm
        err = [np.min(np.abs(true - b)) for b in bt]
        self.assertLess(np.median(err), 0.005, f"mediana {np.median(err)*1000:.1f} ms")
        self.assertLess(np.max(err), 0.012, f"máximo {np.max(err)*1000:.1f} ms")


if __name__ == "__main__":
    unittest.main()

"""Genera la toma de la canción de ejemplo con muestras reales.
Saxofón alto (por defecto): muestras de la Universidad de Iowa ya preparadas en app/samples/sax (tools/prepare_sax.py).
Violín (--violin): VSCO 2 CE (CC0), como la primera versión.
Melodía original (la misma que la «Melodía de ejemplo» de De película), dos vueltas de 8 compases a 76 ppm.
Uso: server/.venv/Scripts/python tools/make_example.py [--violin]
"""
import sys
import json, os, glob, re, subprocess
import numpy as np
from scipy.io import wavfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 44100
BPM = 76
LEAD = 0.5  # silencio inicial conocido: la app lo usa para alinear sin depender del códec

MEL = [
    [[0, 2, 78], [2, 1, 76], [3, 1, 74]], [[0, 3, 76], [3, 1, 69]], [[0, 2, 74], [2, 1, 73], [3, 1, 71]], [[0, 2, 71], [2, 1, 74], [3, 1, 79]],
    [[0, 2, 79], [2, 1, 78], [3, 1, 76]], [[0, 2, 78], [2, 2, 74]], [[0, 1, 76], [1, 1, 78], [2, 2, 79]], [[0, 3, 76], [3, 1, 73]],
]
# Segunda vuelta con un final en Re
MEL2 = MEL[:7] + [[[0, 4, 74]]]

def load(path):
    sr, x = wavfile.read(path)
    x = x.astype(np.float64)  # se normaliza por el pico más abajo
    if x.ndim > 1:
        x = x.mean(axis=1)
    if sr != SR:
        from scipy.signal import resample_poly
        g = np.gcd(sr, SR); x = resample_poly(x, SR // g, sr // g)
    pk = np.abs(x).max() + 1e-12
    on = int(np.argmax(np.abs(x) > pk * 0.01))
    return x[max(0, on - 64):] / pk

def name_midi(n):
    m = re.match(r"([A-G])(#?)(\d)", n)
    return 12 * (int(m.group(3)) + 1) + {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}[m.group(1)] + (1 if m.group(2) else 0)

def load_mp3(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    pk = np.abs(x).max() + 1e-12
    on = int(np.argmax(np.abs(x) > pk * 0.01))
    return x[max(0, on - 64):] / pk

def main():
    violin = "--violin" in sys.argv
    samples = {}
    if violin:
        for f in glob.glob(os.path.join(ROOT, "raw", "vsco2", "violin_solo", "*.wav")):
            b = os.path.basename(f)
            m = re.search(r"ArcoVib_([A-G]#?\d)_(p|f)", b)
            if m and not (m.group(1) == "G3" and m.group(2) == "p"):
                samples.setdefault(m.group(2), {})[name_midi(m.group(1))] = load(f)
    else:
        for f in glob.glob(os.path.join(ROOT, "app", "samples", "sax", "*.mp3")):
            m = re.match(r"(p|f)_(\d+)\.mp3", os.path.basename(f))
            if m:
                samples.setdefault(m.group(1), {})[int(m.group(2))] = load_mp3(f)
    beat = 60 / BPM
    notes = []
    for rep, mel in enumerate([MEL, MEL2]):
        for b, bar in enumerate(mel):
            for t, d, n in bar:
                notes.append(((rep * 8 + b) * 4 + t, d, n))
    total = LEAD + 16 * 4 * beat + 2.5
    out = np.zeros(int(total * SR))
    rng = np.random.default_rng(3)
    for k, (t, d, n) in enumerate(notes):
        layer = "f" if (k % 4 == 0 or d >= 3) else "p"
        bank = samples[layer]
        src_m = min(bank, key=lambda m: abs(m - n) + (0.4 if n < m else 0))
        x = bank[src_m]
        ratio = 2 ** ((n - src_m) / 12)
        dur = d * beat + 0.12
        L = int(dur * SR)
        idx = np.arange(L) * ratio
        idx = idx[idx < len(x) - 1]
        seg = np.interp(idx, np.arange(len(x)), x)
        env = np.ones(len(seg))
        a = int((0.03 if violin else 0.04) * SR); r = int(0.14 * SR)
        env[:a] = np.linspace(0, 1, a)
        env[-r:] *= np.linspace(1, 0, r) ** 1.5
        # fraseo: crescendo/diminuendo suave dentro de la nota
        env *= 0.85 + 0.15 * np.sin(np.linspace(0, np.pi, len(seg)))
        vel = (0.75 if layer == "p" else 0.95) * (1 + rng.uniform(-0.06, 0.06))
        start = int((LEAD + t * beat + (rng.uniform(-0.012, 0.012) if k else 0)) * SR)  # la 1.ª nota exacta: sirve de referencia
        out[start:start + len(seg)] += seg * env * vel
    out += rng.standard_normal(len(out)) * 10 ** (-66 / 20)  # suelo de ruido de un móvil en una habitación tranquila
    out *= 10 ** (-6 / 20) / np.abs(out).max()
    os.makedirs(os.path.join(ROOT, "app", "example"), exist_ok=True)
    pcm = (out * 32767).astype(np.int16).tobytes()
    audio_name = "violin.mp3" if violin else "saxo.mp3"
    dest = os.path.join(ROOT, "app", "example", audio_name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-codec:a", "libmp3lame", "-b:a", "128k", dest], input=pcm, check=True)
    meta = {"title": "Canción de ejemplo " + ("🎻" if violin else "🎷"), "styleId": "pelicula", "parts": ["piano", "chelo", "cuerdas", "ritmo"], "bars": 16,
            "audio": audio_name, "kind": "violin" if violin else "saxo", "lead": LEAD, "startSec": -LEAD, "bpm": BPM,
            "nota": ("Melodía original; violín montado con muestras de VSCO 2 CE (CC0)." if violin else
                     "Melodía original; saxofón alto montado con muestras de la Universidad de Iowa (uso sin restricciones).")}
    json.dump(meta, open(os.path.join(ROOT, "app", "example", "ejemplo.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("ok", round(len(out) / SR, 1), "s", os.path.getsize(dest) // 1024, "KB")

if __name__ == "__main__":
    main()

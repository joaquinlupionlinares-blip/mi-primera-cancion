"""Saxofón alto para la app: corta las escalas cromáticas de la Universidad de Iowa en notas
sueltas, comprueba la afinación de cada una, iguala el nivel, hace MP3 ligeros y añade «sax»
a app/samples/manifest.json (sin tocar el resto de instrumentos).

Origen: University of Iowa Electronic Music Studios, Musical Instrument Samples (pre-2012),
Eb Alto Saxophone, Michael Giles, 1997. «May be downloaded and used for any projects, without restrictions.»
https://theremin.music.uiowa.edu/MISaltosaxophone.html

Uso:  server/.venv/Scripts/python tools/prepare_sax.py   (originales en raw/iowa/*.aiff)
"""
import json, os, subprocess, sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prepare_samples import SR, OUT, RAW, detect_f0, trim_and_shape, loudness, encode  # noqa: E402

# archivo → (capa, primera nota MIDI, número de notas). Iowa: C4 = Do central (MIDI 60).
FILES = {
    "AltoSax.Vib.mf.Db3B3.aiff": ("f", 49, 11),
    "AltoSax.Vib.mf.C4B4.aiff": ("f", 60, 12),
    "AltoSax.Vib.mf.C5Ab5.aiff": ("f", 72, 9),
    "AltoSax.NoVib.pp.Db3B3.aiff": ("p", 49, 11),
    "AltoSax.NoVib.pp.C4B4.aiff": ("p", 60, 12),
    "AltoSax.NoVib.pp.C5Ab5.aiff": ("p", 72, 9),
}
KEEP_EVERY = 2  # una muestra cada 2 semitonos: el reproductor desplaza como mucho 1 semitono
TARGET = 0.15
MAX_LEN = 4.5


def load_aiff(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)


def split_notes(x, expected):
    """Trozos con sonido separados por silencio (cámara anecoica: silencios limpios)."""
    w = int(0.02 * SR)
    env = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, mode="same"))
    for db in (-40, -36, -32, -44, -48, -28):
        on = env > env.max() * 10 ** (db / 20)
        edges = np.flatnonzero(np.diff(on.astype(int)))
        if on[0]:
            edges = np.r_[0, edges]
        if on[-1]:
            edges = np.r_[edges, len(on) - 1]
        segs = [(a, b) for a, b in zip(edges[::2], edges[1::2]) if b - a > 0.4 * SR]
        # junta trozos separados por menos de 120 ms (respiración dentro de una nota)
        merged = []
        for a, b in segs:
            if merged and a - merged[-1][1] < 0.12 * SR:
                merged[-1] = (merged[-1][0], b)
            else:
                merged.append((a, b))
        if len(merged) == expected:
            return merged, db
    return None, None


def measure(x):
    """Afinación (MIDI con decimales): mediana de varias ventanas de la parte estable, que el vibrato sube y baja."""
    vals = []
    for t in np.arange(0.3, max(0.31, len(x) / SR - 0.5), 0.15):
        seg = x[int(t * SR):]
        if len(seg) < 8192 + int(0.25 * SR):
            break
        f0 = detect_f0(seg)
        if f0 and 50 < f0 < 2000:
            vals.append(69 + 12 * np.log2(f0 / 440))
    if not vals:
        return None
    v = np.array(vals)
    base = np.median(v)
    v = v[np.abs(v - base) < 0.7]  # fuera saltos de octava sueltos
    return float(np.median(v)) if len(v) else float(base)


def retune(x, err):
    """Baja (o sube) la nota err semitonos remuestreando: exacta para la app."""
    r = 2 ** (err / 12)
    n = int(len(x) * r)
    return np.interp(np.arange(n) / r, np.arange(len(x)), x)


def main():
    report, layers = [], {"f": [], "p": []}
    for name, (layer, first, count) in FILES.items():
        x = load_aiff(os.path.join(RAW, "iowa", name))
        segs, db = split_notes(x, count)
        if not segs:
            sys.exit(f"No he podido separar {count} notas en {name}")
        for i, (a, b) in enumerate(segs):
            midi = first + i
            if (midi - 49) % KEEP_EVERY:
                continue
            note = x[max(0, a - int(0.01 * SR)):b + int(0.05 * SR)]
            det = measure(note)
            err = None if det is None else ((det - midi + 6) % 12) - 6  # el detector a veces oye la octava de arriba
            if err is None or abs(err) > 0.6:
                report.append(f"DESCARTADA {name} n.{i}: esperado {midi}, medido {det}")
                continue
            note = retune(note, err)
            after = measure(note)
            after_err = ((after - midi + 6) % 12) - 6
            note = trim_and_shape(note, MAX_LEN, fade=0.35)
            note = note * (TARGET * (0.8 if layer == "p" else 1) / loudness(note))
            rel = encode(note, f"sax/{layer}_{midi}.mp3")
            layers[layer].append({"midi": midi, "file": rel})
            report.append(f"sax {layer}_{midi}: {len(note) / SR:.1f} s · grabada {err * 100:+.0f} cent → corregida {after_err * 100:+.0f} cent")
    path = os.path.join(OUT, "manifest.json")
    man = json.load(open(path, encoding="utf-8"))
    man["instruments"]["sax"] = {"layers": {k: sorted(v, key=lambda s: s["midi"]) for k, v in layers.items() if v}}
    json.dump(man, open(path, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print("\n".join(report))
    print(f"\nsax: {len(layers['f'])} notas fuertes, {len(layers['p'])} suaves")


if __name__ == "__main__":
    main()

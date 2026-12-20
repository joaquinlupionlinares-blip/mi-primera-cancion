"""Flauta dulce soprano para la app: comprueba la afinación de cada nota, la corrige, iguala el nivel,
hace MP3 ligeros y añade «recorder» a app/samples/manifest.json (sin tocar el resto de instrumentos).

Origen: Versilian Community Sample Library (VCSL), Baroque Soprano Recorder, Sustain, micrófono Main.
Licencia CC0 1.0 (dominio público). https://github.com/sgossner/VCSL
Los archivos se llaman por la nota escrita (C4 = la más grave); la flauta soprano suena una octava más aguda.

Uso:  server/.venv/Scripts/python tools/prepare_recorder.py   (originales en raw/vcsl_recorder/*.wav)
"""
import json, os, subprocess, sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prepare_samples import SR, OUT, RAW, trim_and_shape, loudness, encode  # noqa: E402
from prepare_sax import measure, retune  # noqa: E402

NOTES = {"C4": 60, "D4": 62, "E4": 64, "Fs4": 66, "Gs4": 68, "As4": 70, "C5": 72, "D5": 74, "E5": 76,
         "Fs5": 78, "G5": 79, "As5": 82, "C6": 84}
TARGET = 0.15
MAX_LEN = 4.0


def load_wav(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)


def main():
    src = os.path.join(RAW, "vcsl_recorder")
    report, zones = [], []
    for name, written in NOTES.items():
        x = load_wav(os.path.join(src, name + ".wav"))
        # sin el silencio del principio
        w = int(0.01 * SR)
        env = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, mode="same"))
        start = int(np.argmax(env > env.max() * 0.05))
        x = x[max(0, start - int(0.005 * SR)):]
        midi = written + 12  # suena una octava más aguda de lo escrito
        det = measure(x)
        err = None if det is None else ((det - midi + 6) % 12) - 6
        if err is None or abs(err) > 0.6:
            report.append(f"DESCARTADA {name}: esperaba {midi}, medido {det}")
            continue
        oct_ok = det is not None and abs(det - midi) < 1
        x = retune(x, err)
        after = measure(x)
        after_err = ((after - midi + 6) % 12) - 6
        x = trim_and_shape(x, MAX_LEN, fade=0.3)
        x = x * (TARGET / loudness(x))
        rel = encode(x, f"recorder/f_{midi}.mp3")
        zones.append({"midi": midi, "file": rel})
        report.append(f"recorder f_{midi} (escrita {name}): {len(x) / SR:.1f} s · medida {det:.2f}{'' if oct_ok else ' (octava distinta)'} · "
                      f"grabada {err * 100:+.0f} cent → corregida {after_err * 100:+.0f} cent")
    path = os.path.join(OUT, "manifest.json")
    man = json.load(open(path, encoding="utf-8"))
    man["instruments"]["recorder"] = {"layers": {"f": sorted(zones, key=lambda s: s["midi"])}}
    json.dump(man, open(path, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print("\n".join(report))
    print(f"\nrecorder: {len(zones)} notas")


if __name__ == "__main__":
    main()

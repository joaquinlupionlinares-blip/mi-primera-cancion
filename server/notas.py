"""Notas de la voz con Basic Pitch (Spotify, Apache 2.0), modelo ONNX.

Mismos ajustes que la app en el móvil (app/js/app/transcriber.js):
umbral de inicio 0,5 · umbral de nota 0,3 · nota mínima de 5 ventanas (≈ 58 ms).
Devuelve [{s, d, m, a}] ordenadas por inicio, como detectNotes() en la app.
"""
import logging
import tempfile
from pathlib import Path

logging.getLogger().setLevel(logging.ERROR)  # avisos de backends que no se usan

from basic_pitch import ICASSP_2022_MODEL_PATH  # noqa: E402
from basic_pitch.inference import Model, predict  # noqa: E402

from separar import write_wav  # noqa: E402

_model = None


def model():
    global _model
    if _model is None:
        _model = Model(ICASSP_2022_MODEL_PATH)
    return _model


def detect_notes(data, sr=22050, tmpdir=None):
    with tempfile.TemporaryDirectory(dir=tmpdir) as d:
        f = Path(d) / "voz.wav"
        write_wav(f, data, sr)
        _, _, events = predict(
            str(f), model(), onset_threshold=0.5, frame_threshold=0.3, minimum_note_length=58,
            melodia_trick=True, multiple_pitch_bends=False,
        )
    notes = [
        {"s": round(float(s), 3), "d": round(float(e - s), 3), "m": int(p), "a": round(float(a), 3)}
        for s, e, p, a, *_ in events
    ]
    notes.sort(key=lambda n: (n["s"], n["m"]))
    return notes


if __name__ == "__main__":
    import json
    import sys
    import time

    from separar import load_audio

    t0 = time.time()
    x = load_audio(sys.argv[1], sr=22050, channels=1)[0]
    n = detect_notes(x)
    Path(sys.argv[2]).write_text(json.dumps({"seconds": len(x) / 22050, "raw": n}), encoding="utf-8")
    print(f"{len(n)} notas en {time.time() - t0:.1f} s")

"""Mide cada muestra de voz sin oírla: naturalidad estimada (UTMOS, 1–5), si se entiende (Whisper)
y cuánto varía la entonación. Uso: .venv-ligero/Scripts/python medir.py [carpeta] [frases.json opcional]
"""
import json
import os
import re
import sys
import unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
os.environ.setdefault("HF_HOME", str(AQUI / "hf"))
os.environ.setdefault("TORCH_HOME", str(AQUI / "modelos" / "torch"))
import numpy as np
NOMBRE = os.environ.get("MPC_NOMBRE", "Lucía")  # el nombre no va en el repositorio público
import librosa
import torch

CARPETA = Path(sys.argv[1]) if len(sys.argv) > 1 else AQUI / "muestras"
REF = " ".join(__import__("muestras").FRASES) if len(sys.argv) < 3 else None


def norm(t):
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-zñ ]+", " ", t).split()


def wer(ref, hyp):
    r, h = norm(ref), norm(hyp)
    d = list(range(len(h) + 1))
    for i in range(1, len(r) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            cur = min(d[j] + 1, d[j - 1] + 1, prev + (r[i - 1] != h[j - 1]))
            prev, d[j] = d[j], cur
    return d[len(h)] / max(1, len(r))


def main():
    utmos = torch.hub.load("tarepan/SpeechMOS:v1.2.0", "utmos22_strong", trust_repo=True)
    from faster_whisper import WhisperModel
    asr = WhisperModel("medium", device="cpu", compute_type="int8", download_root=str(AQUI / "modelos" / "whisper"))
    filas = []
    for f in sorted(CARPETA.glob("*.wav")):
        if f.stem.startswith("ref_"):
            continue
        y, sr = librosa.load(f, sr=16000)
        with torch.no_grad():
            mos = float(utmos(torch.from_numpy(y).unsqueeze(0), 16000).item())
        segs, _ = asr.transcribe(y.astype(np.float32), language="es", beam_size=5, initial_prompt=NOMBRE)
        txt = " ".join(s.text.strip() for s in segs)
        f0, v, _ = librosa.pyin(y, fmin=70, fmax=450, sr=16000, frame_length=1024)
        f0 = f0[v & ~np.isnan(f0)]
        st = float(np.std(12 * np.log2(f0 / np.median(f0)))) if len(f0) else 0
        filas.append({"voz": f.stem, "utmos": round(mos, 2), "wer": round(wer(REF, txt), 3) if REF else None,
                      "nombre": NOMBRE[:4].lower() in txt.lower(), "hz": round(float(np.median(f0)) if len(f0) else 0),
                      "entonacion_st": round(st, 2), "texto": txt})
        print(f"{f.stem:40s} UTMOS {mos:4.2f}  error {filas[-1]['wer']}  nombre {filas[-1]['nombre']}  {filas[-1]['hz']} Hz  ent {st:.1f}", flush=True)
    (CARPETA / "medidas.json").write_text(json.dumps(filas, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    sys.path.insert(0, str(AQUI))
    main()

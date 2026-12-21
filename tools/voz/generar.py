"""Genera todas las frases de la profe con la voz elegida y las revisa con Whisper.

Uso: <python del entorno del motor> generar.py <motor> [--nombre <nombre>] [--solo id1,id2] [--ref ruta.wav]
  motor: kokoro | chatter | xtts
Sin --nombre: las frases sin nombre → app/voz/<id>.mp3 + app/voz/indice.json (van en la app publicada).
Con --nombre: solo las que dicen el nombre → server/datos/voz/<nombre>/ (privadas, las da el ordenador de casa).
Cada frase se escucha con Whisper: si no se entiende bien o dura de más (ruidos), se repite (hasta 4 veces).
"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import time
import unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[1]
os.environ.setdefault("HF_HOME", str(AQUI / "hf"))
os.environ.setdefault("TTS_HOME", str(AQUI / "modelos"))
os.environ.setdefault("COQUI_TOS_AGREED", "1")
import numpy as np


def frases(nombre=None):
    d = json.loads((AQUI / "frases.json").read_text(encoding="utf-8"))
    out = []
    for f in d["frases"]:
        if nombre:
            if f.get("con"):
                out.append((f["id"], f["con"].replace("{N}", nombre)))
        else:
            out.append((f["id"], f["txt"]))
    if not nombre:
        n = d["notas"]
        for nota, habla in n["nombres"].items():
            k = nota.replace("♯", "s").replace("♭", "b")
            for tipo, plantilla in n["plantillas"].items():
                out.append((f"{tipo}_{k}", plantilla.replace("{X}", habla)))
    return out


# ------------------------------------------------------------------ motores
class Kokoro:
    sr = 24000

    def __init__(self, voz="ef_dora", vel=0.95, **_):
        from kokoro import KPipeline
        self.p = KPipeline(lang_code="e", repo_id="hexgrad/Kokoro-82M")
        self.voz, self.vel = voz, vel

    def decir(self, texto, intento):
        return np.concatenate([np.asarray(a) for _, _, a in self.p(texto, voice=self.voz, speed=self.vel)])


class Chatter:
    def __init__(self, ref=None, exag=0.5, cfg=0.5, semilla=1234, **_):
        import torch
        from chatterbox.mtl_tts import ChatterboxMultilingualTTS
        torch.set_num_threads(max(1, (os.cpu_count() or 4) - 1))
        self.torch = torch
        self.intentos = 3  # cada intento cuesta ~2 min en el procesador
        self.m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
        self.sr = self.m.sr
        self.ref, self.exag, self.cfg, self.semilla = ref, exag, cfg, semilla
        if ref:
            self.m.prepare_conditionals(ref, exaggeration=exag)

    def decir(self, texto, intento):
        self.torch.manual_seed(self.semilla + intento * 7919)
        kw = {} if intento == 0 else {"temperature": 0.6}  # el primer intento, igual que la muestra elegida
        w = self.m.generate(texto, language_id="es", exaggeration=self.exag, cfg_weight=self.cfg, **kw)
        return w.squeeze(0).numpy()


class Xtts:
    sr = 24000

    def __init__(self, voz="Ana Florence", **_):
        from TTS.api import TTS
        self.t = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cpu")
        self.voz = voz

    def decir(self, texto, intento):
        return np.asarray(self.t.tts(text=texto, speaker=self.voz, language="es"), dtype=np.float32)


MOTORES = {"kokoro": Kokoro, "chatter": Chatter, "xtts": Xtts}


# ------------------------------------------------------------------ revisión y guardado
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


def pulir(a, sr):
    """Quita silencios de los bordes, deja 80 ms y lo pone a un volumen parejo."""
    import librosa
    a = np.asarray(a, dtype=np.float32).reshape(-1)
    _, (i, j) = librosa.effects.trim(a, top_db=38, frame_length=1024, hop_length=256)
    a = a[max(0, i - int(sr * 0.03)): j + int(sr * 0.06)]
    pad = np.zeros(int(sr * 0.08), dtype=np.float32)
    a = np.concatenate([pad, a, pad])
    rms = float(np.sqrt(np.mean(a[np.abs(a) > 1e-3] ** 2))) if np.any(np.abs(a) > 1e-3) else 1e-3
    a = a * (10 ** (-19 / 20) / rms)
    pk = float(np.max(np.abs(a)))
    if pk > 0.95:
        a = a * (0.95 / pk)
    return a


def a_mp3(a, sr, ruta):
    import soundfile as sf
    tmp = ruta.with_suffix(".tmp.wav")
    sf.write(tmp, a, sr)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "56k", str(ruta)], check=True)
    tmp.unlink()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("motor")
    ap.add_argument("--nombre")
    ap.add_argument("--solo")
    ap.add_argument("--ref")
    ap.add_argument("--voz")
    ap.add_argument("--exag", type=float, default=0.5)
    ap.add_argument("--cfg", type=float, default=0.5)
    ap.add_argument("--salida")
    ap.add_argument("--semilla", type=int, default=1234, help="otra semilla = otras tomas al rehacer una frase")
    ap.add_argument("--intentos", type=int, help="tomas por frase (por defecto, las del motor)")
    ap.add_argument("--asr", default="medium", help="modelo de Whisper para revisar (small si falta memoria)")
    a = ap.parse_args()
    lista = frases(a.nombre)
    if a.solo:
        quiero = set(a.solo.split(","))
        lista = [x for x in lista if x[0] in quiero]
    if a.salida:
        dest = Path(a.salida)
    elif a.nombre:
        dest = RAIZ / "server" / "datos" / "voz" / norm(a.nombre)[0]
    else:
        dest = RAIZ / "app" / "voz"
    dest.mkdir(parents=True, exist_ok=True)
    kw = {"ref": a.ref, "exag": a.exag, "cfg": a.cfg, "semilla": a.semilla}
    if a.voz:
        kw["voz"] = a.voz
    motor = MOTORES[a.motor](**kw)
    if a.intentos:
        motor.intentos = a.intentos
    from faster_whisper import WhisperModel
    asr = WhisperModel(a.asr, device="cpu", compute_type="int8", download_root=str(AQUI / "modelos" / "whisper"))
    import librosa
    idx_ruta = dest / "indice.json"
    idx = json.loads(idx_ruta.read_text(encoding="utf-8")) if idx_ruta.exists() else {"dur": {}, "revision": {}}
    t0 = time.time()
    for n, (fid, texto) in enumerate(lista, 1):
        mejor = None
        for intento in range(getattr(motor, "intentos", 4)):
            audio = pulir(motor.decir(texto, intento), motor.sr)
            y16 = librosa.resample(audio, orig_sr=motor.sr, target_sr=16000)
            segs, _ = asr.transcribe(y16, language="es", beam_size=5, initial_prompt=a.nombre or None)
            oido = " ".join(s.text.strip() for s in segs)
            e = wer(texto, oido)
            dur = len(audio) / motor.sr
            # ritmo normal: ~13–17 sonidos por segundo; mucho más largo = ruidos o pausas raras
            larga = dur > 0.5 + len(texto) / 9.0
            nota = e + (0.5 if larga else 0)
            if mejor is None or nota < mejor[0]:
                mejor = (nota, audio, oido, e, dur)
            if e <= 0.08 and not larga:
                break
        nota, audio, oido, e, dur = mejor
        a_mp3(audio, motor.sr, dest / f"{fid}.mp3")
        idx["dur"][fid] = round(dur, 2)
        idx["revision"][fid] = {"error": round(e, 3), "oido": oido, "intentos": intento + 1}
        aviso = "  ⚠️ REVISAR" if e > 0.15 else ""
        print(f"[{n}/{len(lista)}] {fid}: {dur:.1f} s · error {e:.0%} · {intento + 1} int.{aviso}", flush=True)
        if n % 10 == 0:
            idx_ruta.write_text(json.dumps(idx, ensure_ascii=False, indent=1), encoding="utf-8")
    if a.nombre:
        idx["nombre"] = a.nombre
    idx["motor"] = a.motor + (f" · ref {Path(a.ref).name}" if a.ref else "") + (f" · {a.voz}" if a.voz else "")
    idx["v"] = hashlib.sha1(json.dumps(idx["dur"], sort_keys=True).encode()).hexdigest()[:8]
    idx["version"] = idx["v"]
    idx_ruta.write_text(json.dumps(idx, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"listo: {len(lista)} frases en {time.time() - t0:.0f} s → {dest}", flush=True)


if __name__ == "__main__":
    main()

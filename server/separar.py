"""Separa la voz de una canción con Demucs (htdemucs, MIT).

La gráfica se comparte con otros proyectos: solo se usa si tiene memoria libre de sobra;
si no, se trabaja con el procesador (más lento) y no se toca nada de lo que esté funcionando.

Uso para pruebas:  python separar.py entrada.mp3 salida_voz.wav
"""
import os
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
os.environ.setdefault("TORCH_HOME", str(HERE / "models"))  # pesos del modelo junto al servidor, no en C:

import torch  # noqa: E402
from demucs.apply import apply_model  # noqa: E402
from demucs.pretrained import get_model  # noqa: E402

SR_MODEL = 44100
SR_OUT = 22050  # lo que usa el detector de notas
GPU_MIN_FREE = 2.5 * 1024**3

_model = None


def model():
    global _model
    if _model is None:
        _model = get_model("htdemucs")
        _model.eval()
    return _model


def gpu_busy():
    """¿Hay otro programa usando la gráfica? (Nexaris, Tutor-IA…) Si no se puede saber, se da por ocupada."""
    try:
        out = subprocess.run(["nvidia-smi", "--query-compute-apps=pid", "--format=csv,noheader"],
                             capture_output=True, text=True, timeout=10).stdout
    except (OSError, subprocess.SubprocessError):
        return True
    pids = {int(x) for x in out.split() if x.strip().isdigit()}
    return bool(pids - {os.getpid()})


def pick_device():
    """La gráfica solo si nadie más la usa y tiene memoria de sobra; si no, el procesador (más lento)."""
    if os.environ.get("MPC_DEVICE") in ("cpu", "cuda"):
        return os.environ["MPC_DEVICE"]
    if torch.cuda.is_available() and not gpu_busy():
        try:
            free, _ = torch.cuda.mem_get_info()
            if free >= GPU_MIN_FREE:
                return "cuda"
        except RuntimeError:
            pass
    return "cpu"


def load_audio(path, sr=SR_MODEL, channels=2, max_seconds=None):
    """Decodifica cualquier formato con ffmpeg a float32 (canales, muestras)."""
    cmd = ["ffmpeg", "-v", "error", "-nostdin", "-i", str(path)]
    if max_seconds:
        cmd += ["-t", str(max_seconds)]
    cmd += ["-f", "f32le", "-ac", str(channels), "-ar", str(sr), "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, channels).T.copy()


def resample_mono(x, sr_in, sr_out):
    """Media de canales y cambio de frecuencia con ffmpeg (mismo resultado en todas las máquinas)."""
    mono = x.mean(axis=0).astype(np.float32)
    p = subprocess.run(
        ["ffmpeg", "-v", "error", "-nostdin", "-f", "f32le", "-ar", str(sr_in), "-ac", "1", "-i", "-",
         "-f", "f32le", "-ar", str(sr_out), "-ac", "1", "-"],
        input=mono.tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.float32).copy()


def separate_vocals(path, max_seconds=None, device=None):
    """Devuelve (voz mono a 22 050 Hz, dispositivo usado, segundos de audio)."""
    return separate_mix(load_audio(path, max_seconds=max_seconds), device)


def separate_full(path, max_seconds=None, device=None):
    """Para tocar encima: (voz mono 22 050 Hz, música sin voz y canción entera en estéreo 44 100 Hz, dispositivo, segundos)."""
    mix = load_audio(path, max_seconds=max_seconds)
    voz, dev, secs, inst = separate_mix(mix, device, keep_inst=True)
    return voz, inst, mix, dev, secs


def separate_mix(mix, device=None, keep_inst=False):
    """mix: float32 (2, muestras) a 44 100 Hz. Con keep_inst, también la música sin voz (44 100 Hz, estéreo)."""
    dev = device or pick_device()
    m = model()
    wav = torch.from_numpy(mix)
    ref = wav.mean(0)
    mean, std = ref.mean(), ref.std() + 1e-8
    with torch.no_grad():
        out = apply_model(m, ((wav - mean) / std)[None], device=dev, shifts=0, split=True, overlap=0.25, progress=False)[0]
    out = out * std + mean
    vi = m.sources.index("vocals")
    vocals = out[vi].cpu().numpy()
    inst = (out.sum(0) - out[vi]).cpu().numpy() if keep_inst else None
    if dev == "cuda":
        torch.cuda.empty_cache()
    res = (resample_mono(vocals, SR_MODEL, SR_OUT), dev, mix.shape[1] / SR_MODEL)
    return (*res, inst) if keep_inst else res


def write_wav(path, data, sr=SR_OUT):
    peak = float(np.abs(data).max()) or 1.0
    pcm = np.clip(data / peak * 0.9, -1, 1)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((pcm * 32767).astype("<i2").tobytes())


if __name__ == "__main__":
    import time

    t0 = time.time()
    voz, dev, secs = separate_vocals(sys.argv[1])
    write_wav(sys.argv[2], voz)
    print(f"{Path(sys.argv[1]).name}: {secs:.0f} s de audio, voz separada en {time.time() - t0:.0f} s ({dev})")

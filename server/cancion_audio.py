"""El audio de la canción para tocar encima: la original y sin voz, sus golpes, y el trozo en el tono de la partitura.

Se guarda en datos/audio (fuera de git), solo en este ordenador, y solo se entrega con la clave.
Es para uso privado en casa: la app lo baja una vez por trozo y lo guarda en la tablet.
"""
import re
import subprocess
import tempfile
from pathlib import Path

import numpy as np

AUDIO = Path(__file__).resolve().parent / "datos" / "audio"
AUDIO.mkdir(parents=True, exist_ok=True)
KEY_RE = re.compile(r"^(yt_[A-Za-z0-9_-]{11}|sp_[A-Za-z0-9]{22})$")
TIPOS = ("mix", "inst")
MAX_SONGS = 150  # las más antiguas se borran (unos 10 MB por canción)
SR = 44100


def path(key, tipo):
    return AUDIO / f"{key}.{tipo}.m4a"


def has_audio(key):
    return all(path(key, t).exists() for t in TIPOS)


def _encode(data, out):
    """data: float32 (2, muestras) a 44 100 Hz → AAC 160 kb/s en .m4a."""
    pcm = np.ascontiguousarray(np.clip(data.T, -1, 1), dtype=np.float32)
    tmp = out.with_suffix(".tmp.m4a")
    subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                    "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", str(tmp)],
                   input=pcm.tobytes(), capture_output=True, check=True)
    tmp.replace(out)


def save(key, mix, inst):
    _encode(mix, path(key, "mix"))
    _encode(inst, path(key, "inst"))
    prune()


def prune():
    songs = {}
    for f in AUDIO.glob("*.m4a"):
        k = f.name.split(".")[0]
        songs[k] = max(songs.get(k, 0), f.stat().st_mtime)
    for k in sorted(songs, key=songs.get)[:-MAX_SONGS] if len(songs) > MAX_SONGS else []:
        for t in TIPOS:
            path(k, t).unlink(missing_ok=True)


PULSOS_V = 2  # versión del cálculo de golpes: si cambia, se recalculan con el audio guardado
ATAQUE_S = 0.009  # la ventana centrada de 23 ms ve el ataque 9 ms antes de que empiece (medido con golpes de instante conocido)


def beats(mix):
    """
    Golpes de la canción (segundos), con batería y bajo: mucho más fiable que deducirlos de la voz.
    librosa los da unos milisegundos tarde y con un tempo algo rígido: cada golpe se lleva a su ataque real más cercano.
    """
    import librosa

    mono = mix.mean(axis=0)
    y = librosa.resample(mono, orig_sr=SR, target_sr=22050)
    tempo, bt = librosa.beat.beat_track(y=y, sr=22050, hop_length=256, units="time", start_bpm=110)
    hop = 32  # 1,5 ms
    spec = np.log1p(100 * np.abs(librosa.stft(y, n_fft=512, hop_length=hop)))
    flux = np.maximum(0, np.diff(spec, axis=1, prepend=spec[:, :1])).sum(0)
    t = librosa.frames_to_time(np.arange(len(flux)), sr=22050, hop_length=hop) + ATAQUE_S
    lags = np.arange(-0.06, 0.0601, 0.0025)
    lag = float(lags[int(np.argmax([np.mean(np.interp(bt + lg, t, flux)) for lg in lags]))]) if len(bt) > 4 else 0.0
    # cada golpe, al ataque claro más cercano (±35 ms); si no hay ninguno claro, se queda donde estaba
    strong = np.percentile(flux, 90)
    dt = hop / 22050
    out = []
    for x in bt + lag:
        i0, i1 = int((x - ATAQUE_S - 0.035) / dt), int((x - ATAQUE_S + 0.035) / dt) + 1
        seg = flux[max(0, i0):max(0, i1)]
        if len(seg):
            idx = np.arange(max(0, i0), max(0, i0) + len(seg))
            w = seg * np.exp(-0.5 * ((idx * dt + ATAQUE_S - x) / 0.02) ** 2)
            k = int(np.argmax(w))
            if seg[k] >= strong:
                x = idx[k] * dt + ATAQUE_S
        if x >= 0:
            out.append(round(float(x), 4))
    return out, round(float(np.atleast_1d(tempo)[0]), 1)


def beats_from_saved(key):
    """Golpes recalculados con la canción ya guardada (sin volver a descargarla ni separar la voz)."""
    from separar import load_audio

    return beats(load_audio(path(key, "mix")))


def parse_clip(key, q):
    """Valida lo que pide la app. Devuelve (key, tipo, inicio, dur, semitonos) o None."""
    if not KEY_RE.match(key or ""):
        return None
    tipo = (q.get("tipo") or ["mix"])[0]
    if tipo not in TIPOS:
        return None
    try:
        inicio = float((q.get("inicio") or ["0"])[0])
        dur = float((q.get("dur") or ["30"])[0])
        semis = int((q.get("semitonos") or ["0"])[0])
    except ValueError:
        return None
    if not (0 <= inicio <= 15 * 60 and 1 <= dur <= 120 and -4 <= semis <= 4):
        return None
    return key, tipo, inicio, dur, semis


def clip(key, tipo, inicio, dur, semis):
    """El trozo en AAC (.m4a), con el tono movido `semis` semitonos sin cambiar la velocidad."""
    src = path(key, tipo)
    if not src.exists():
        return None
    fx = []
    if semis:
        fx.append(f"rubberband=pitch={2 ** (semis / 12):.6f}:pitchq=quality:formant=preserved")
    fx += ["afade=t=in:d=0.04", f"afade=t=out:st={max(0.0, dur - 0.3):.3f}:d=0.3"]
    with tempfile.TemporaryDirectory() as d:
        out = Path(d) / "trozo.m4a"
        subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-ss", f"{inicio:.3f}", "-t", f"{dur:.3f}", "-i", str(src),
                        "-af", ",".join(fx), "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", str(out)],
                       capture_output=True, check=True, timeout=120)
        return out.read_bytes()

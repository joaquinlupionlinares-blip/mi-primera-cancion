"""¿Separar la voz ayuda a sacar la melodía de una canción entera?

MIR-1K (karaoke pop, uso de investigación; no se publica): canal izquierdo = música, derecho = voz,
y la nota cantada anotada cada 20 ms. Para cada fragmento se detectan las notas (Basic Pitch, como el servidor) en:
  A · la canción entera (música + voz)   B · la voz separada con Demucs   C · la voz original limpia (techo)
Resultado en raw/mir1k_notas.json; la puntuación la hace tests/quality/separar_voz_mir1k.mjs.

Uso:  server\\.venv\\Scripts\\python tests\\quality\\separar_voz_mir1k.py [cada=12]
"""
import json
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "server"))

import numpy as np  # noqa: E402

from notas import detect_notes  # noqa: E402
from separar import load_audio, pick_device, resample_mono, separate_mix  # noqa: E402

MIR = ROOT / "raw" / "mir1k" / "MIR-1K"
OUT = ROOT / "raw" / "mir1k_notas.json"
step = int(sys.argv[1]) if len(sys.argv) > 1 else 12

clips = sorted(p.stem for p in (MIR / "Wavfile").glob("*.wav"))[::step]
done = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {}
dev = pick_device()
print(f"{len(clips)} fragmentos · separación en {dev}", flush=True)
t0 = time.time()
for i, c in enumerate(clips):
    if c in done:
        continue
    st = load_audio(MIR / "Wavfile" / f"{c}.wav", sr=44100, channels=2)
    mix = st[0] + st[1]
    voz, _, _ = separate_mix(np.stack([mix, mix]).astype(np.float32), device=dev)
    done[c] = {
        "seconds": st.shape[1] / 44100,
        "mix": detect_notes(resample_mono(mix[None], 44100, 22050)),
        "sep": detect_notes(voz),
        "clean": detect_notes(resample_mono(st[1][None], 44100, 22050)),
    }
    if (i + 1) % 10 == 0 or i + 1 == len(clips):
        OUT.write_text(json.dumps(done), encoding="utf-8")
        print(f"{i + 1}/{len(clips)} · {time.time() - t0:.0f} s", flush=True)
OUT.write_text(json.dumps(done), encoding="utf-8")

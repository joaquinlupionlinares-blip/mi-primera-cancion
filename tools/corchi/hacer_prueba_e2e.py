"""Audio para la prueba de punta a punta de Corchi: «Corchi, ¿cómo afino el saxo?» con voz sintética de mujer
acelerada x1.3 (imita una niña) y silencio detrás. Uso: <python de tools/voz/.venv-ligero> hacer_prueba_e2e.py salida.wav"""
import sys
import numpy as np
import soundfile as sf
import librosa
from kokoro import KPipeline
p = KPipeline(lang_code="e", repo_id="hexgrad/Kokoro-82M")
y = np.concatenate([np.asarray(a) for _, _, a in p("Corchi, ¿cómo afino el saxo?", voice="ef_dora", speed=0.88)]).astype(np.float32)
y = librosa.resample(y, orig_sr=24000 * 1.3, target_sr=16000)
sil = np.zeros(16000 * 3, np.float32)
sf.write(sys.argv[1], np.concatenate([sil[:8000], y * 0.8, sil]), 16000, subtype="PCM_16")
print("ok", round(len(y) / 16000, 2), "s")

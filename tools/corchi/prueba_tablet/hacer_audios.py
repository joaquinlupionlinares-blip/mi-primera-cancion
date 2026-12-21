# frases de prueba para la tablet: voz de mujer acelerada x1.3 (imita una niña), 16 kHz
import os, sys, numpy as np, soundfile as sf, librosa
from kokoro import KPipeline
p = KPipeline(lang_code="e", repo_id="hexgrad/Kokoro-82M")
F = [("corchi_afinar", "Corchi, ¿cómo afino el saxo?"), ("corchi_ensayar", "Corchi, quiero ensayar"), ("corchi_mias", "Corchi, ¿dónde están mis canciones?"),
     ("corchi_solo", "Corchi"), ("mama", "Hola mamá, ¿qué hay de comer?"), ("corchi_buscar", "Corchi, ¿cómo busco una canción?")]
for n, t in F:
    y = np.concatenate([np.asarray(a) for _, _, a in p(t, voice="ef_dora", speed=0.88)]).astype(np.float32)
    y = librosa.resample(y, orig_sr=24000 * 1.3, target_sr=16000)
    sf.write(os.path.join(sys.argv[1], n + ".wav"), np.concatenate([np.zeros(4000, np.float32), y, np.zeros(8000, np.float32)]), 16000)
print("ok")

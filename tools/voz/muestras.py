"""Muestras de voz de la profesora: las mismas 3 frases con cada motor local.

Uso: <python del entorno> muestras.py <motor>   (motor: piper | kokoro | xtts | chatter)
Salida: tools/voz/muestras/<motor>_<voz>.wav (las 3 frases seguidas, con una pausa).
Todo corre en el procesador: la gráfica la usa otro programa.
"""
import os
import sys
import time
from pathlib import Path

AQUI = Path(__file__).resolve().parent
os.environ.setdefault("HF_HOME", str(AQUI / "hf"))
os.environ.setdefault("COQUI_TOS_AGREED", "1")
SALIDA = AQUI / "muestras"
SALIDA.mkdir(exist_ok=True)

# el nombre no va en el repositorio público: se pasa con MPC_NOMBRE
NOMBRE = os.environ.get("MPC_NOMBRE", "Lucía")
FRASES = [
    f"¡Hola, {NOMBRE}! Soy tu profe de música. ¿Preparada? Hoy vamos a tocar tu canción favorita.",
    "Muy bien. Esa nota ha sonado un poquito bajita: apoya bien el aire desde la tripa, y no aflojes los labios.",
    f"¡Perfecta, {NOMBRE}! Tres estrellas. Se nota que has practicado. ¿La tocamos otra vez?",
]


def guardar(nombre, trozos, sr):
    import numpy as np
    import soundfile as sf
    pausa = np.zeros(int(sr * 0.7), dtype=np.float32)
    partes = []
    for t in trozos:
        a = np.asarray(t, dtype=np.float32).reshape(-1)
        partes += [a, pausa]
    audio = np.concatenate(partes)
    audio = audio / max(1e-6, float(np.max(np.abs(audio)))) * 0.89
    ruta = SALIDA / f"{nombre}.wav"
    sf.write(ruta, audio, sr)
    print(f"  {ruta.name}: {len(audio) / sr:.1f} s", flush=True)


def piper():
    from piper import PiperVoice
    from piper.download_voices import download_voice
    voces = ["es_ES-sharvard-medium", "es_MX-claude-high", "es_AR-daniela-high"]
    carpeta = AQUI / "modelos" / "piper"
    carpeta.mkdir(parents=True, exist_ok=True)
    for v in voces:
        if not (carpeta / f"{v}.onnx").exists():
            download_voice(v, carpeta)
        voz = PiperVoice.load(str(carpeta / f"{v}.onnx"))
        # sharvard tiene dos voces: la 1 es la de mujer (se comprueba al oírla)
        hablantes = [0, 1] if "sharvard" in v else [None]
        for h in hablantes:
            from piper import SynthesisConfig
            cfg = SynthesisConfig(speaker_id=h) if h is not None else None
            trozos = []
            for f in FRASES:
                import numpy as np
                trozos.append(np.concatenate([c.audio_float_array for c in voz.synthesize(f, syn_config=cfg)]))
            guardar(f"piper_{v}{'' if h is None else '_h' + str(h)}", trozos, voz.config.sample_rate)


def kokoro():
    from kokoro import KPipeline
    import numpy as np
    p = KPipeline(lang_code="e", repo_id="hexgrad/Kokoro-82M")
    for v in ["ef_dora"]:
        trozos = []
        for f in FRASES:
            trozos.append(np.concatenate([np.asarray(a) for _, _, a in p(f, voice=v, speed=0.95)]))
        guardar(f"kokoro_{v}", trozos, 24000)


def xtts():
    from TTS.api import TTS
    tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cpu")
    for v in ["Ana Florence", "Claribel Dervla", "Daisy Studious", "Sofia Hellen"]:
        trozos = [tts.tts(text=f, speaker=v, language="es") for f in FRASES]
        guardar("xtts_" + v.replace(" ", "_"), trozos, 24000)


def chatter():
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
    refs = [None] + [str(p) for p in sorted(SALIDA.glob("ref_*.wav"))]
    for r in refs:
        trozos = []
        for f in FRASES:
            kw = {"audio_prompt_path": r} if r else {}
            trozos.append(m.generate(f, language_id="es", exaggeration=0.55, cfg_weight=0.5, **kw).squeeze(0).numpy())
        guardar("chatter_" + (Path(r).stem if r else "base"), trozos, m.sr)


def f5():
    """F5-TTS con el modelo entrenado en español (jpgallegoar/F5-Spanish, CC BY-NC 4.0). Voz de partida: sintética."""
    from huggingface_hub import hf_hub_download, list_repo_files
    from f5_tts.api import F5TTS
    repo = "jpgallegoar/F5-Spanish"
    files = list_repo_files(repo)
    ckpt = sorted(f for f in files if f.endswith(".safetensors"))[-1]
    vocab = [f for f in files if f.endswith("vocab.txt")][0]
    print("  modelo:", ckpt, flush=True)
    tts = F5TTS(model="F5TTS_Base", ckpt_file=hf_hub_download(repo, ckpt), vocab_file=hf_hub_download(repo, vocab), device="cpu")
    for r in sorted(SALIDA.glob("ref_f5_*.wav")):
        trozos = []
        for f in FRASES:
            wav, sr, _ = tts.infer(ref_file=str(r), ref_text=FRASES[0], gen_text=f, nfe_step=32, speed=0.95, seed=7)
            trozos.append(wav)
        guardar("f5_" + r.stem.replace("ref_f5_", ""), trozos, sr)


if __name__ == "__main__":
    motor = sys.argv[1]
    t = time.time()
    print(f"[{motor}]", flush=True)
    globals()[motor]()
    print(f"[{motor}] {time.time() - t:.0f} s", flush=True)

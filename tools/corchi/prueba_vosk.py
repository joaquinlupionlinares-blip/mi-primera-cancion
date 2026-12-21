"""Prueba en el ordenador del reconocedor de voz de Corchi (Vosk, modelo pequeño de español, sin internet).

Genera frases con voz sintética (Kokoro, voz de mujer) y las sube de tono para parecerse a una niña;
mide si Corchi se activa cuando la llaman (y no cuando no), y si entiende qué le piden.
Uso: <python de tools/voz/.venv-ligero> prueba_vosk.py <carpeta del modelo>
Es una prueba aproximada: la voz de verdad de la niña solo se puede medir con ella.
"""
import json
import os
import sys
from pathlib import Path

import numpy as np

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
from intenciones import GRAMATICA, entender  # noqa: E402

os.environ.setdefault("HF_HOME", str(AQUI.parent / "voz" / "hf"))

PRUEBAS = [
    ("Corchi, ¿cómo afino el saxo?", "afinar"),
    ("Corchi, quiero afinar", "afinar"),
    ("Corchi, ¿cómo se ensaya?", "ensayar"),
    ("Corchi, quiero ensayar con una base", "ensayar"),
    ("Corchi, ¿dónde están las canciones?", "canciones"),
    ("Corchi, quiero tocar una canción", "canciones"),
    ("Corchi, ¿cómo busco una canción?", "buscar"),
    ("Corchi, ¿cómo saco la partitura de una canción?", "sacar"),
    ("Corchi, quiero crear una canción", "crear"),
    ("Corchi, ¿dónde están mis canciones?", "mias"),
    ("Corchi, ¿cómo me grabo?", "grabar"),
    ("Corchi, es muy difícil", "facil"),
    ("Corchi, ¿qué es el atril?", "atril"),
    ("Corchi, vamos al inicio", "inicio"),
    ("Corchi, ¿cómo se toca esta nota?", "digitacion"),
    ("Corchi, más despacio", "lento"),
    ("Corchi, repite", "repetir"),
    ("Corchi, calla", "callar"),
    ("Hola Corchi", "hola"),
    ("Corchi, ¿qué puedes hacer?", "ayuda"),
    ("Corchi, gracias", "gracias"),
    ("Corchi, ¿cómo lo he hecho?", "comolohice"),
    ("Corchi", "llamada"),
    # no la llaman: no debe activarse
    ("Hola mamá, ¿qué hay de comer?", None),
    ("Vamos a tocar la canción otra vez", None),
    ("Qué bonito suena el saxofón", None),
    ("Mañana tengo clase de música en el conservatorio", None),
    ("Ponme la canción de la Graciosa", None),
    ("¿Dónde está el cargador de la tablet?", None),
]


def voces():
    from kokoro import KPipeline
    import librosa
    p = KPipeline(lang_code="e", repo_id="hexgrad/Kokoro-82M")

    def decir(t, voz, vel):
        return np.concatenate([np.asarray(a) for _, _, a in p(t, voice=voz, speed=vel)]).astype(np.float32)

    # dos maneras de imitar una voz de niña: subir el tono (vocoder, deja artefactos) o acelerar la grabación
    # (sube tono y formantes juntos, como un tracto vocal más corto)
    for nombre, voz, vel, semis, acel in [("mujer", "ef_dora", 1.0, 0, 1.0), ("niña tono +4", "ef_dora", 1.0, 4, 1.0),
                                          ("niña acelerada x1.25", "ef_dora", 0.9, 0, 1.25), ("niña acelerada x1.35", "ef_dora", 0.85, 0, 1.35)]:
        def hablar(t, voz=voz, vel=vel, semis=semis, acel=acel):
            y = decir(t, voz, vel)
            if semis:
                y = librosa.effects.pitch_shift(y, sr=24000, n_steps=semis)
            return librosa.resample(y, orig_sr=24000 * acel, target_sr=16000)
        yield nombre, hablar


def reconocer(model, y16, gram, agravar=1.0):
    """agravar > 1: se le dice al reconocedor que el audio es más lento de lo que es → oye la voz más grave."""
    from vosk import KaldiRecognizer
    if agravar != 1.0:  # igual que decirle que el audio va más lento (en la tablet: 48 kHz declarados como 48/agravar)
        import librosa
        y16 = librosa.resample(y16, orig_sr=16000, target_sr=int(16000 * agravar))
    r = KaldiRecognizer(model, 16000, gram) if gram else KaldiRecognizer(model, 16000)
    pcm = (np.clip(y16, -1, 1) * 32767).astype(np.int16).tobytes()
    for i in range(0, len(pcm), 8000):
        r.AcceptWaveform(pcm[i:i + 8000])
    return json.loads(r.FinalResult()).get("text", "")


def main():
    from vosk import Model, SetLogLevel
    SetLogLevel(-1)
    model = Model(sys.argv[1])
    gram = json.dumps(GRAMATICA, ensure_ascii=False)
    agravados = [float(x) for x in (sys.argv[2].split(",") if len(sys.argv) > 2 else ["1"])]
    total = {}
    for nombre, hablar in voces():
        audios = [(frase, quiero, hablar(frase)) for frase, quiero in PRUEBAS]
        for ag in agravados:
            ok, falsas, fallos = 0, 0, []
            for frase, quiero, y in audios:
                texto = reconocer(model, y, gram, ag)
                got = entender(texto)
                ok += (got == quiero)
                falsas += (quiero is None and got is not None)
                if got != quiero:
                    fallos.append(f"   «{frase}» → oye «{texto}» → {got} (quería {quiero})")
            clave = f"{nombre} · agravar {ag}"
            total[clave] = f"{ok}/{len(PRUEBAS)} (falsas alarmas {falsas})"
            print(clave, total[clave], flush=True)
            if "-v" in sys.argv:
                print("\n".join(fallos))
    print(json.dumps(total, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()

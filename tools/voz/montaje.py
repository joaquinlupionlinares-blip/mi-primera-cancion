"""Un minuto de la profe en situaciones reales, para escucharla de un tirón.

Uso: python montaje.py <carpeta sin nombre> <carpeta con nombre> <salida.mp3>
Usa la versión con nombre si existe; si no, la de sin nombre. Pausas cortas entre frases.
"""
import subprocess
import sys
import tempfile
from pathlib import Path

ORDEN = ["hola_primera", "guia_pieza", "prep_saxo", "mal_Fas", "suena_Sol", "racha_1", "mitad", "fin_3",
         "nota_alta_saxo", "hito_primera", "c_saxo_resp", "afin_pocobaja_saxo", "afin_ok", "hola_tarde"]


def main():
    gen, con, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        sil = Path(td) / "sil.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", "0.9", str(sil)], check=True)
        lista = Path(td) / "lista.txt"
        lineas = []
        for fid in ORDEN:
            f = con / f"{fid}.mp3"
            if not f.exists():
                f = gen / f"{fid}.mp3"
            if not f.exists():
                continue
            w = Path(td) / f"{fid}.wav"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(f), "-ar", "24000", "-ac", "1", str(w)], check=True)
            lineas += [f"file '{w.as_posix()}'", f"file '{sil.as_posix()}'"]
        lista.write_text("\n".join(lineas), encoding="utf-8")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lista), "-c:a", "libmp3lame", "-b:a", "96k", str(out)], check=True)
    print("listo:", out)


if __name__ == "__main__":
    main()

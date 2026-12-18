"""Descarga las muestras de instrumentos elegidas y registra origen y licencia.

Uso:  .venv/Scripts/python tools/fetch_samples.py
Deja los originales en raw/<fuente>/ y el registro en raw/provenance.json.
Solo se usan fuentes cuya licencia permite redistribuir: CC0 y CC-BY 3.0.
"""
import json, os, sys, time, urllib.request, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "raw")

SOURCES = {
    "salamander": {
        "name": "Salamander Grand Piano V3 (Yamaha C5), autor Alexander Holm",
        "license": "CC-BY 3.0", "license_url": "https://creativecommons.org/licenses/by/3.0/",
        "home": "https://archive.org/details/SalamanderGrandPianoV3 · copia usada: https://github.com/Tonejs/audio/tree/master/salamander",
    },
    "vsco2": {
        "name": "VSCO 2 Community Edition, Versilian Studios (Sam Gossner)",
        "license": "CC0 1.0", "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
        "home": "https://github.com/sgossner/VSCO-2-CE",
    },
    "fluidr3": {
        "name": "FluidR3_GM SoundFont, Frank Wen (notas pre-renderizadas por Benjamin Gleitzman, midi-js-soundfonts)",
        "license": "CC-BY 3.0", "license_url": "https://creativecommons.org/licenses/by/3.0/",
        "home": "https://github.com/gleitz/midi-js-soundfonts",
    },
}

def salamander():
    names = ["A1"]
    for o in range(2, 7):
        names += [f"C{o}", f"Ds{o}", f"Fs{o}", f"A{o}"]
    names += ["C7"]
    return [("salamander", f"https://tonejs.github.io/audio/salamander/{n}.mp3", f"piano/{n}.mp3") for n in names]

def fluid():
    out = []
    flats = ["C", "Eb", "Gb", "A"]
    plan = {
        "acoustic_guitar_nylon": (2, 5), "acoustic_guitar_steel": (2, 5),
        "electric_bass_finger": (1, 3), "choir_aahs": (3, 5),
    }
    for inst, (lo, hi) in plan.items():
        for o in range(lo, hi + 1):
            for n in flats:
                out.append(("fluidr3", f"https://gleitz.github.io/midi-js-soundfonts/FluidR3_GM/{inst}-mp3/{n}{o}.mp3", f"{inst}/{n}{o}.mp3"))
    return out

def vsco(tree):
    paths = [x["path"] for x in tree if x["type"] == "blob"]
    want = []
    def add(pred, folder):
        for p in paths:
            if pred(p):
                want.append(("vsco2", "https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/" + urllib.parse.quote(p), f"{folder}/{p.split('/')[-1]}"))
    add(lambda p: p.startswith("Strings/Solo Violin/Arco Vib/") and not any(s in p for s in ["A6", "C7", "E6", "G6"]), "violin_solo")
    add(lambda p: p.startswith("Strings/Cello Section/susvib/") and "_1.wav" in p, "cello")
    add(lambda p: p.startswith("Strings/Violin Section/susVib/") and p.endswith("_v1.wav"), "violins")
    add(lambda p: p.startswith("Strings/Viola Section/susvib/") and "_v1_1" in p, "violas")
    add(lambda p: p.startswith("Strings/Solo Contrabass/Pizz/") and p.endswith("_v1_rr1.wav"), "contrabass_pizz")
    perc = ["Conga-HitN_v2_rr1", "Conga-Tap1_v1_rr1", "Tumba-HitN_v2_rr1", "Quinto-HitN_v2_rr1",
            "Claves1_Hit_v2_rr1", "Tamb1-Shake_v1_rr1", "Tamb1-Shake_v1_rr2", "Triangle3-Hit_v1_rr1",
            "Snare2-taps_v2_rr1", "Snare2-taps_v3_rr1", "Snare2-taps_v4_rr1", "susCymb1-cresc-Short_v1",
            "cymbal-crash1_pp_rr1", "bdrum_muted_mp_1", "bdrum_muted_pp_1", "bdrum_p_1", "bdrum_mp_1",
            "snare1_mp_1", "snare1_f_1", "snare1_p_1", "snare1_rim_fff_1", "snare1_nosnare_mf_1"]
    add(lambda p: any(p.split("/")[-1].startswith(k + "_Sum") or p.split("/")[-1] == k + ".wav" or p.split("/")[-1] == k + "_Sum.wav" for k in perc)
        and (p.startswith("Percussion/") or p.startswith("VSCO 1 Percussion/drums/")), "perc")
    return want

def get(url, dest, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "mi-primera-cancion-builder"})
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            with open(dest, "wb") as f:
                f.write(data)
            return len(data)
        except Exception as e:  # reintenta
            err = e
            time.sleep(1 + i)
    raise RuntimeError(f"{url}: {err}")

def main():
    tree_file = os.path.join(RAW, "vsco_tree.json")
    if not os.path.exists(tree_file):
        get("https://api.github.com/repos/sgossner/VSCO-2-CE/git/trees/master?recursive=1", tree_file)
    tree = json.load(open(tree_file, encoding="utf-8"))["tree"]
    items = salamander() + fluid() + vsco(tree)
    prov = {"sources": SOURCES, "files": []}
    total = 0
    for src, url, rel in items:
        dest = os.path.join(RAW, src, rel)
        if not os.path.exists(dest):
            try:
                total += get(url, dest)
            except RuntimeError as e:
                print("FALLO", e); continue
        prov["files"].append({"source": src, "url": url, "file": f"raw/{src}/{rel}"})
    json.dump(prov, open(os.path.join(RAW, "provenance.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(f"{len(prov['files'])} archivos, {total/1e6:.1f} MB descargados")

if __name__ == "__main__":
    main()

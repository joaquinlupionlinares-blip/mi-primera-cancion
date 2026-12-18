"""Prepara las muestras para la app: mono, 44,1 kHz, afinación comprobada, recorte,
nivel igualado y MP3 ligero. Sintetiza además los sonidos propios (bombo, charles,
palmas, cajón). Escribe app/samples/manifest.json.

Uso:  .venv/Scripts/python tools/prepare_samples.py
"""
import json, os, re, subprocess, sys, glob
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly, butter, sosfilt

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "raw")
OUT = os.path.join(ROOT, "app", "samples")
SR = 44100
NOTE = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}

def name_to_midi(n):
    m = re.match(r"([A-G])(s|#|b)?(-?\d)", n)
    if not m:
        return None
    k = NOTE[m.group(1)] + {"s": 1, "#": 1, "b": -1, None: 0}[m.group(2)]
    return 12 * (int(m.group(3)) + 1) + k

def load(path):
    if path.endswith(".mp3"):
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                             capture_output=True, check=True).stdout
        return np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    sr, x = wavfile.read(path)
    if x.dtype == np.int16:
        x = x / 32768.0
    elif x.dtype == np.int32:
        x = x / 2147483648.0
    elif x.dtype == np.uint8:
        x = (x - 128) / 128.0
    x = x.astype(np.float64)
    if x.ndim > 1:
        x = x.mean(axis=1)
    if sr != SR:
        g = np.gcd(sr, SR)
        x = resample_poly(x, SR // g, sr // g)
    return x

def detect_f0(x):
    """YIN sobre la parte estable de la nota. Devuelve Hz o None."""
    start = int(0.25 * SR)
    seg = x[start:start + 8192]
    if len(seg) < 4096 or np.sqrt(np.mean(seg ** 2)) < 1e-4:
        seg = x[:8192]
    W = 2048
    tau_max = 1400  # ~31 Hz
    d = np.zeros(tau_max)
    for tau in range(1, tau_max):
        diff = seg[:W] - seg[tau:tau + W]
        d[tau] = np.dot(diff, diff)
    cmnd = np.ones(tau_max)
    cs = np.cumsum(d[1:])
    cmnd[1:] = d[1:] * np.arange(1, tau_max) / np.maximum(cs, 1e-12)
    tau_min = 20
    idx = np.where(cmnd[tau_min:] < 0.15)[0]
    if len(idx) == 0:
        tau = tau_min + int(np.argmin(cmnd[tau_min:]))
    else:
        tau = tau_min + idx[0]
        while tau + 1 < tau_max and cmnd[tau + 1] < cmnd[tau]:
            tau += 1
    if 1 <= tau < tau_max - 1:
        a, b, c = cmnd[tau - 1], cmnd[tau], cmnd[tau + 1]
        den = a - 2 * b + c
        tau = tau + (0.5 * (a - c) / den if den != 0 else 0)
    return SR / tau

def trim_and_shape(x, max_len, fade=0.25, thresh_db=-45):
    peak = np.max(np.abs(x)) + 1e-12
    thr = peak * 10 ** (thresh_db / 20)
    on = int(np.argmax(np.abs(x) > thr))
    on = max(0, on - int(0.002 * SR))
    x = x[on:on + int(max_len * SR)].copy()
    n = len(x)
    f = min(int(fade * SR), n // 3)
    x[n - f:] *= np.cos(np.linspace(0, np.pi / 2, f)) ** 2
    r = min(64, n)
    x[:r] *= np.linspace(0, 1, r)
    return x

def loudness(x):
    """RMS de los 300 ms más fuertes (aprox. de sonoridad percibida de la nota)."""
    w = int(0.05 * SR)
    if len(x) < w:
        return np.sqrt(np.mean(x ** 2)) + 1e-12
    frames = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, mode="valid"))
    top = np.sort(frames)[-max(1, int(len(frames) * 0.2)):]
    return float(np.mean(top)) + 1e-12

def encode(x, rel, kbps=112):
    dest = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    pk = np.max(np.abs(x))
    if pk > 0.98:
        x = x * 0.98 / pk
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-codec:a", "libmp3lame", "-b:a", f"{kbps}k", dest], input=pcm, check=True)
    return rel.replace("\\", "/")

# --------------------------------------------------------------------------- instrumentos
# carpeta en raw, longitud máx (s), objetivo de nivel (RMS), capa por patrón de nombre
INSTRUMENTS = {
    "piano":    dict(src="salamander/piano", max_len=6.0, fade=0.6, target=0.16),
    "violin":   dict(src="vsco2/violin_solo", max_len=5.0, fade=0.5, target=0.16, layer=lambda f: "p" if "_p." in f else "f"),
    "cello":    dict(src="vsco2/cello", offset=12, max_len=7.0, fade=0.8, target=0.15, layer=lambda f: "p" if "_v1_" in f else "f"),
    "violins":  dict(src="vsco2/violins", offset=12, max_len=7.0, fade=0.8, target=0.14),
    "violas":   dict(src="vsco2/violas", offset=12, max_len=7.0, fade=0.8, target=0.14),
    "bass_up":  dict(src="vsco2/contrabass_pizz", offset=12, max_len=2.6, fade=0.4, target=0.2),
    "guitar_nylon": dict(src="fluidr3/acoustic_guitar_nylon", max_len=3.5, fade=0.5, target=0.15),
    "guitar_steel": dict(src="fluidr3/acoustic_guitar_steel", max_len=3.5, fade=0.5, target=0.15),
    "bass_el":  dict(src="fluidr3/electric_bass_finger", max_len=2.5, fade=0.3, target=0.2),
    "choir":    dict(src="fluidr3/choir_aahs", max_len=5.0, fade=0.8, target=0.13),
}

def process_instruments(report):
    manifest = {}
    for inst, cfg in INSTRUMENTS.items():
        files = sorted(glob.glob(os.path.join(RAW, cfg["src"], "*")))
        layers = {}
        for f in files:
            base = os.path.basename(f)
            m = re.search(r"([A-G](?:s|#|b)?-?\d)(?=[_.])", base.replace("Ds", "D#").replace("Fs", "F#"))
            named = name_to_midi(m.group(1)) if m else None
            x = load(f)
            f0 = detect_f0(x)
            det = 69 + 12 * np.log2(f0 / 440) if f0 else None
            # VSCO numera las octavas con el Do central como C3: desplazamiento fijo por librería.
            midi = named + cfg.get("offset", 0)
            note = ""
            if det is not None:
                pc_err = ((det - midi + 6) % 12) - 6   # error de nota ignorando octava (detector)
                if abs(pc_err) > 0.5:
                    report.append(f"DESCARTADA {inst} {base}: medido {det:.2f}, esperado {midi}")
                    continue
            x = trim_and_shape(x, cfg["max_len"], cfg["fade"])
            x = x * (cfg["target"] / loudness(x))
            layer = cfg.get("layer", lambda _: "f")(base)
            rel = encode(x, f"{inst}/{layer}_{midi}.mp3")
            layers.setdefault(layer, []).append({"midi": int(midi), "file": rel})
            report.append(f"{inst:13s} {base:40s} nombre={named} medido={det:.2f} -> {midi} {note}" if det else f"{inst} {base} sin f0")
        for k in layers:
            layers[k].sort(key=lambda s: s["midi"])
            # quita duplicados de nota en la misma capa
            seen, uniq = set(), []
            for s in layers[k]:
                if s["midi"] not in seen:
                    seen.add(s["midi"]); uniq.append(s)
            layers[k] = uniq
        manifest[inst] = {"layers": layers}
    return manifest

# --------------------------------------------------------------------------- percusión
PERC = {
    # nombre en la app: (archivo en raw/vsco2/perc, longitud, nivel)
    "orch_kick": ("bdrum_muted_mp_1.wav", 1.2, 0.30),
    "orch_kick_soft": ("bdrum_muted_pp_1.wav", 1.2, 0.22),
    "snare_soft": ("Snare2-taps_v2_rr1_Sum.wav", 0.6, 0.14),
    "snare_tap2": ("Snare2-taps_v3_rr1_Sum.wav", 0.6, 0.14),
    "snare": ("snare1_mp_1.wav", 0.8, 0.26),
    "rim": ("snare1_rim_fff_1.wav", 0.4, 0.18),
    "conga": ("Conga-HitN_v2_rr1_Sum.wav", 0.8, 0.22),
    "conga_tap": ("Conga-Tap1_v1_rr1_Sum.wav", 0.5, 0.16),
    "tumba": ("Tumba-HitN_v2_rr1_Sum.wav", 0.9, 0.22),
    "quinto": ("Quinto-HitN_v2_rr1_Sum.wav", 0.6, 0.2),
    "claves": ("Claves1_Hit_v2_rr1_Sum.wav", 0.4, 0.14),
    "shaker": ("Tamb1-Shake_v1_rr1_Sum.wav", 0.5, 0.08),
    "shaker2": ("Tamb1-Shake_v1_rr2_Sum.wav", 0.5, 0.08),
    "triangle": ("Triangle3-Hit_v1_rr1_Sum.wav", 2.0, 0.06),
    "swell": ("susCymb1-cresc-Short_v1.wav", 4.0, 0.08),
    "crash_soft": ("cymbal-crash1_pp_rr1.wav", 3.0, 0.08),
}

def find(name):
    hits = glob.glob(os.path.join(RAW, "vsco2", "perc", name))
    return hits[0] if hits else None

def env(n, a, d):
    t = np.arange(n) / SR
    return np.minimum(t / max(a, 1e-4), 1) * np.exp(-t / d)

def synth_own():
    """Sonidos propios generados aquí (sin licencia externa)."""
    rng = np.random.default_rng(7)
    out = {}
    n = int(0.6 * SR); t = np.arange(n) / SR
    f = 48 + 90 * np.exp(-t / 0.035)
    ph = 2 * np.pi * np.cumsum(f) / SR
    kick = np.sin(ph) * env(n, 0.002, 0.28)
    click = sosfilt(butter(2, 3000, "lp", fs=SR, output="sos"), rng.standard_normal(n)) * env(n, 0.0005, 0.006) * 0.4
    out["kick"] = (kick + click, 0.32)
    n = int(0.12 * SR)
    hat = sosfilt(butter(4, 7000, "hp", fs=SR, output="sos"), rng.standard_normal(n)) * env(n, 0.0005, 0.025)
    out["hat"] = (hat, 0.07)
    n = int(0.45 * SR)
    ohat = sosfilt(butter(4, 6500, "hp", fs=SR, output="sos"), rng.standard_normal(n)) * env(n, 0.001, 0.16)
    out["hat_open"] = (ohat, 0.06)
    n = int(0.35 * SR)
    noise = sosfilt(butter(2, [900, 5000], "bp", fs=SR, output="sos"), rng.standard_normal(n))
    e = np.zeros(n)
    for k, off in enumerate([0, 0.009, 0.019, 0.028]):
        i = int(off * SR)
        e[i:] += env(n - i, 0.0008, 0.008 if k < 3 else 0.09)
    out["clap"] = (noise * e, 0.18)
    n = int(0.5 * SR); t = np.arange(n) / SR
    f = 70 + 60 * np.exp(-t / 0.02)
    cb = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.16)
    cb += sosfilt(butter(2, [200, 900], "bp", fs=SR, output="sos"), rng.standard_normal(n)) * env(n, 0.001, 0.03) * 0.5
    out["cajon_bass"] = (cb, 0.3)
    n = int(0.3 * SR)
    sl = sosfilt(butter(2, [1500, 7000], "bp", fs=SR, output="sos"), rng.standard_normal(n)) * env(n, 0.0005, 0.05)
    sl += np.sin(2 * np.pi * 380 * np.arange(n) / SR) * env(n, 0.0005, 0.03) * 0.6
    out["cajon_slap"] = (sl, 0.18)
    return out

def process_perc(report):
    man = {}
    for key, (fname, ln, target) in PERC.items():
        p = find(fname)
        if not p:
            report.append(f"perc {key}: NO ENCONTRADO {fname}"); continue
        x = trim_and_shape(load(p), ln, fade=min(0.3, ln / 3), thresh_db=-40)
        x = x * (target / loudness(x))
        man[key] = encode(x, f"perc/{key}.mp3", kbps=128)
    for key, (x, target) in synth_own().items():
        x = x * (target / loudness(x))
        man[key] = encode(x, f"perc/{key}.mp3", kbps=128)
        report.append(f"perc {key}: sintetizado aquí (propio)")
    return man

def main():
    report = []
    manifest = {"instruments": process_instruments(report), "perc": process_perc(report)}
    with open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=1)
    with open(os.path.join(ROOT, "docs", "informe_muestras.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(report))
    total = sum(os.path.getsize(p) for p in glob.glob(os.path.join(OUT, "**", "*.mp3"), recursive=True))
    print("\n".join(r for r in report if "DESCARTADA" in r or "NO " in r))
    print(f"total muestras: {total/1e6:.2f} MB")

if __name__ == "__main__":
    main()

"""Las mismas reglas que usa la app (app/corchi/intenciones.json), para medirlas en el ordenador."""
import json
from pathlib import Path

REGLAS = json.loads((Path(__file__).resolve().parents[2] / "app" / "corchi" / "intenciones.json").read_text(encoding="utf-8"))


def _palabras():
    ws = set(REGLAS["despertar"]) | set(REGLAS["relleno"])
    for it in REGLAS["intenciones"]:
        for p in it["palabras"]:
            ws.update(p.split())
    return sorted(ws)


GRAMATICA = _palabras() + ["[unk]"]


def entender(texto):
    """None si no la llaman; si la llaman: el id de lo que pide, «llamada» si solo dice su nombre, o «no_entiendo»."""
    t = f" {texto.lower().strip()} "
    if not any(f" {w} " in t for w in REGLAS["despertar"]):
        return None
    resto = t
    for w in REGLAS["despertar"]:
        resto = resto.replace(f" {w} ", " ")
    for it in REGLAS["intenciones"]:
        if any(f" {p} " in resto for p in it["palabras"]):
            return it["id"]
    return "llamada" if not resto.replace("[unk]", "").strip() else "no_entiendo"

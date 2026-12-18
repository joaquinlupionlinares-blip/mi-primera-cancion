# Acompaña mi melodía · pruebas con audio real

`node tests/quality/accompany_real.mjs`

| Toma | Notas detectadas | Tonalidad | Acordes propuestos | Compases que encajan con la armonía de referencia | Arreglos |
|---|---|---|---|---|---|
| Toma de ejemplo (violín real VSCO, melodía original) | 44 | Re mayor | Re · La · Si menor · Sol · Mi menor · Re · Mi menor · La · Re · La · Si menor · Sol · Mi menor · Re · Mi menor · Re | 100 % | Tranquila + De película |
| La misma con ruido de habitación y zumbido | 41 | Re mayor | Re · La · Si menor · Sol · Mi menor · Re · Mi menor · La · Re · La · Si menor · Sol · Mi menor · Re · Mi menor · Re | 100 % | Tranquila + De película |
| Bach, Allemanda (violín real, CC0) — frase inicial | 32 | Re menor | Re menor · La · La · Re menor | 50 % | Tranquila + De película |

Resultado: **superada** en las melodías de una nota cada vez (el caso para el que está pensada).

La frase de Bach es una prueba de estrés (dobles cuerdas, arpegios rápidos, tempo libre): 50 %. No forma parte del criterio porque la función pide frases cortas de una nota cada vez.

# «Sacar la partitura»: acierto sobre canciones de melodía conocida

Generado por `node tests/quality/transcribe_quality.mjs` a partir del banco de `tests/quality/transcribe_render.mjs`.
Cada canción es una pieza de la app renderizada con sus propios instrumentos: **mezcla** = base completa (batería, bajo, piano, cuerdas…) con la melodía en violín encima; **solo** = solo la melodía.
Es un banco **sintético**: no hay voz cantada ni producción de una canción real.

| Canción | Tipo | Notas de la melodía halladas (nota exacta / en otra octava) | Notas inventadas | Tempo real → detectado | Partitura final: acierto (F1) | Compás bien colocado |
|---|---|---|---|---|---|---|
| aventura (pelicula) | mezcla | 43 % / 59 % | 77 % | 76 → 76 ✓ | 43 % | sí |
| cascabel (acustica) | mezcla | 33 % / 61 % | 59 % | 112 → 112 ✓ | 53 % | sí |
| cascabel (acustica) | solo | 78 % / 78 % | 32 % | 112 → 112 ✓ | 82 % | sí |
| corderito (latina) | mezcla | 85 % / 85 % | 54 % | 96 → 96 ✓ | 65 % | no (-2 tiempos) |
| estrellita (pop) | mezcla | 43 % / 45 % | 60 % | 88 → 88 ✓ | 50 % | sí |
| juanito (acustica) | mezcla | 43 % / 59 % | 64 % | 96 → 96 ✓ | 54 % | sí |
| luces (pop) | mezcla | 47 % / 53 % | 59 % | 104 → 104 ✓ | 61 % | sí |
| luces (pop) | solo | 75 % / 75 % | 45 % | 104 → 104 ✓ | 82 % | sí |
| nuevomundo (tranquilo) | mezcla | 77 % / 77 % | 69 % | 60 → 120 (doble) | 47 % | sí |
| oda (pelicula) | mezcla | 21 % / 34 % | 79 % | 100 → 100 ✓ | 31 % | no (-0.5 tiempos) |
| oda (pelicula) | solo | 68 % / 68 % | 48 % | 100 → 100 ✓ | 88 % | sí |
| playa (latina) | mezcla | 81 % / 81 % | 55 % | 100 → 100 ✓ | 70 % | sí |
| robots (pop) | mezcla | 38 % / 46 % | 64 % | 116 → 116 ✓ | 55 % | sí |
| superpoder (pop) | mezcla | 33 % / 53 % | 57 % | 112 → 112 ✓ | 55 % | sí |
| tesoro (pelicula) | mezcla | 45 % / 55 % | 70 % | 92 → 92 ✓ | 47 % | sí |
| tesoro (pelicula) | solo | 62 % / 62 % | 54 % | 92 → 92 ✓ | 83 % | sí |

**Media**
- Mezcla (12): melodía hallada 59 %, partitura final 52 %, tempo exacto en 11/12.
- Solo (4): melodía hallada 71 %, partitura final 84 %, tempo exacto en 4/4.

Tiempo de cálculo en este ordenador (Chromium sin gráfica, webgl): 0.9–1.0 s por cada segundo de audio. En un móvil depende de su gráfica: **sin medir**.

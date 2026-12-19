# ¿Separar la voz ayuda a sacar la melodía?

Banco: **MIR-1K** (karaoke pop chino; voz y música en pistas separadas, nota cantada anotada cada 20 ms; uso de investigación, no se publica).
84 fragmentos repartidos por todo el banco (11 min), mezclados a partes iguales como una canción normal.
Mismo detector que el servidor (Basic Pitch) y misma línea melódica que la app (`cleanNotes` + `extractMelody`).

| Qué se escucha | Nota exacta mientras se canta | Nota sin contar octava | Momentos de canto con alguna nota | Notas puestas donde no se canta | Acierto global | Mediana por fragmento |
|---|---|---|---|---|---|---|
| A · Canción entera (música + voz) | **32 %** | 34 % | 64 % | 51 % | 37 % | 31 % |
| B · Voz separada con Demucs (lo que hace el servidor) | **62 %** | 62 % | 78 % | 16 % | 69 % | 66 % |
| C · Voz original limpia (lo mejor posible) | **65 %** | 65 % | 79 % | 8 % | 73 % | 68 % |

Con la voz separada, 83 de 84 fragmentos salen claramente mejor que con la canción entera y 0 peor (diferencia de más de 5 puntos en «nota exacta»).

«Nota exacta» es la métrica habitual (MIREX: a menos de medio tono). Es acierto **momento a momento**, antes de pasar a partitura; la partitura luego redondea ritmos y quita notas sueltas.

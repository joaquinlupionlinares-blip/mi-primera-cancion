# Mejorar sonido · pruebas con grabaciones reales

Generado: 2026-12-18T10:14:03.039Z · `node tests/quality/enhance_quality.mjs`

Cada grabación real se mezcla con ruido conocido (soplido, zumbido de 50 Hz, vibración grave o ventilador) y se trata con el preajuste de su pista. Se compara con la grabación sin ruido añadido.

En la voz, la SNR y las notas suaves se miden en la etapa de limpieza (antes del nivelador y la presencia, que cambian la forma de onda a propósito). «Variación de volumen» es la desviación típica del nivel en tramas con sonido: si baja, el volumen es más uniforme.

| Caso | SNR antes → después (dB) | Ruido en pausas antes → después (dBFS) | Notas suaves/finales (dB, 0 = intactas) | Diferencia de volumen (dB) | Afinación (cents) | Variación de volumen (dB) | Pico | Tiempo |
|---|---|---|---|---|---|---|---|---|
| Violín (Bach, CC0) + zumbido 50 Hz + vibración + soplido | 12.6 → **26.4** | -34.4 → **-52.6** | 2.2 → -0.0 | 0.0 | 0.07 | 5.0 → 5.4 | 0.48 | 0.9 s para 20 s |
| Violín (Bach, CC0) con pausa añadida + soplido fuerte | 20.7 → **27.6** | -43.9 → **-55.8** | 0.7 → -0.1 | 0.0 | 0.05 | 6.7 → 6.7 | 0.43 | 0.9 s para 18 s |
| Voz (canto gregoriano, CC BY-SA, solo prueba) + ventilador + zumbido | 18.5 → **22.6** | -40.8 → **-48.4** | 2.0 → -2.7 | -0.0 | 0.47 | 7.1 → 5.4 | 0.32 | 0.6 s para 10 s |
| Voz (canto gregoriano, CC BY-SA, solo prueba) + soplido | 22.7 → **26.8** | -45.8 → **-52.6** | 0.7 → -0.7 | -0.0 | 0.38 | 6.5 → 4.9 | 0.76 | 0.5 s para 11 s |
| Piano (Chopin, dominio público) + soplido + ventilador | 24.4 → **26.0** | -46.4 → **-55.1** | 0.3 → -0.5 | -0.0 | 0.09 | 3.1 → 3.2 | 0.59 | 1.0 s para 24 s |
| Piano (Chopin) final con pedal y resonancia + soplido | 27.5 → **31.3** | -49.8 → **-59.3** | 0.1 → -0.2 | 0.0 | 0.11 | 4.8 → 4.9 | 0.62 | 0.7 s para 17 s |

Pasos aplicados:

- Violín (Bach, CC0) + zumbido 50 Hz + vibración + soplido: filtro de graves 110 Hz, reducción de ruido 100 % (contraste 28 dB)
- Violín (Bach, CC0) con pausa añadida + soplido fuerte: filtro de graves 110 Hz, reducción de ruido 100 % (contraste 30 dB)
- Voz (canto gregoriano, CC BY-SA, solo prueba) + ventilador + zumbido: filtro de graves 80 Hz, reducción de ruido 100 % (contraste 25 dB), claridad de palabras, volumen más uniforme
- Voz (canto gregoriano, CC BY-SA, solo prueba) + soplido: filtro de graves 80 Hz, reducción de ruido 100 % (contraste 31 dB), claridad de palabras, volumen más uniforme
- Piano (Chopin, dominio público) + soplido + ventilador: filtro de graves 30 Hz, reducción de ruido 100 % (contraste 25 dB)
- Piano (Chopin) final con pedal y resonancia + soplido: filtro de graves 30 Hz, reducción de ruido 100 % (contraste 32 dB)

Los WAV para escuchar antes/después están en `docs/pruebas/audio/`.

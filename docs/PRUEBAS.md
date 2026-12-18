# Pruebas de Mi Primera Canción

Estado a 18-12-2026. Marcas: **VERIFICADO** = se ejecutó y pasó · **PENDIENTE** = no se ha podido probar aquí.

## Resumen por dispositivo

| Dispositivo | Estado | Qué se ha probado |
|---|---|---|
| Chromium de escritorio con perfil Pixel 7 (motor de Chrome para Android) | **VERIFICADO** | Recorrido De película completo, sincronía, 6 bases, mezcla, exportación, recuperación tras recargar |
| WebKit de escritorio con perfil iPhone 13 (motor de Safari) | **VERIFICADO en parte** | Carga, aviso cuando no hay audio, guardado y recuperación. Este WebKit para Windows no trae Web Audio, así que aquí no se puede oír nada |
| Chromium con perfil Pixel 7 contra **el enlace publicado** (HTTPS) | **VERIFICADO** | Las mismas 45 comprobaciones, 45/45 ([pruebas/e2e_publicado.md](pruebas/e2e_publicado.md)). Además, el service worker se activa y la portada abre sin conexión tras la primera visita |
| Android real (Chrome) | **PENDIENTE** | No había ningún móvil conectado |
| iPhone real (Safari) | **PENDIENTE** | No había ningún móvil conectado |

Los navegadores de escritorio con perfil de móvil **no sustituyen** a los móviles reales: no usan su micrófono, su altavoz, sus auriculares ni sus permisos.

## Pruebas automáticas (repetibles)

| Prueba | Orden | Resultado |
|---|---|---|
| Unitarias (teoría musical, análisis, mejora, guardado, deshacer, acompañamiento) | `node --test tests/unit/*.test.mjs` | 19/19 |
| De punta a punta | `node tests/e2e/run.mjs` | 45/45 · detalle en [pruebas/e2e.md](pruebas/e2e.md) |
| Calidad de «Mejorar sonido» con grabaciones reales | `node tests/quality/enhance_quality.mjs` | [pruebas/calidad_mejorar_sonido.md](pruebas/calidad_mejorar_sonido.md) |
| «Acompaña mi melodía» con melodías reales | `node tests/quality/accompany_real.mjs` | [pruebas/acompanar_melodia.md](pruebas/acompanar_melodia.md) |
| Capturas del recorrido | `node tests/e2e/screens.mjs` | 20 pantallas en `test-results/flow/` |

### Resultados clave
- **Recorrido De película:** «Más lento» (57 pulsos/min, mismo tono) → ensayo de 4 compases en bucle con cuenta de entrada → prueba de micro → aviso de auriculares → grabación (la cuenta de entrada queda fuera) → escucha → «Usar en mi canción» (conserva toma, base, velocidad y punto de inicio) → coros y otro ritmo entran en el compás siguiente → voz en pista aparte → otra versión sin perder la anterior → deshacer y rehacer → mejora con A/B → WAV estéreo de 41,6 s sin saturar → la canción sigue ahí tras recargar.
- **Sincronía (intérprete simulado que toca exacto):** 16 golpes, dispersión de 0,9 ms. El desvío medio constante viene del propio montaje de prueba, que usa dos contextos de audio.
- **Micro:** la app pide el audio sin cancelación de eco, sin supresión de ruido y sin control de ganancia. En la sección «Para mayores» muestra lo que el navegador ha aplicado de verdad.
- **Mejorar sonido:** en violín, voz y piano reales con ruido añadido, la relación señal/ruido sube entre 1,6 y 13,8 dB, las notas suaves no pierden volumen y la afinación no cambia.
- **Acompaña mi melodía:** 100 % de compases con acordes correctos en la toma de violín de ejemplo, con y sin ruido. Ojo: esa melodía se compuso sobre esos acordes, así que la prueba es en parte circular. Con Bach, prueba de estrés y fuera del uso previsto, acierta el 50 %.
- **Canción de ejemplo exportada:** `entrega/Cancion_de_ejemplo.wav`, 56,8 s, pico −2,4 dBFS.

## Facilidad de uso

Ninguna persona ha usado la app todavía. **PENDIENTE.**

Como sustituto, se pidió a un revisor automático que recorriera las 20 capturas como si fuera la niña. Lo que se cambió a raíz de esa revisión:
- Ensayo: el botón para grabarse ahora dice **«Grabarme»** («Escucharme» queda solo para oírse). Las opciones avanzadas están plegadas en «⚙️ Más opciones». El tempo se muestra con palabras (🐢 Más lento) en vez de en pulsos por minuto.
- Ventana de grabación: dice «⏳ Prepárate…» durante la cuenta y «Grabando» solo cuando graba. Se corrigió un fallo real: la ventana no mostraba el acorde ni el compás mientras grababa, porque repetía los `id` de la pantalla de detrás.
- Auriculares: los botones son **«Sí, ya los llevo puestos»** y **«Grabar sin auriculares»**, en lugar de un «Ahora no» que cancelaba la grabación.
- Prueba de micro: si solo hay ruido de fondo, el botón principal es «Grabar así».
- Mi canción:
  - Los botones de grabar pasan a segundo plano cuando ya hay una pista.
  - El chelo y los coros ya no aparecen dos veces.
  - La papelera lleva el texto «Quitar», separado del resto (borrar sigue pidiendo confirmación).
  - «Se guarda sola ✓» sustituye al «Guardada ✓», que se confundía con «Guardar con un título».
- Mejorar sonido: los datos técnicos están plegados en «Para mayores».
- Canción lista: ya no aparece el nombre del archivo `.wav`.
- Mis canciones: la canción de ejemplo ya no sale con fecha de 1970, y «Borrar» está separado.
- Avisos: salen arriba, sin tapar botones, y se borran al cambiar de pantalla.
- Piano en el móvil: el teclado es más alto y las teclas negras recomendadas muestran su nota.
- Afinador: aparecen las palabras «más grave / más agudo» a los lados, «sin poner los dedos» sustituye a «al aire» y hay un aviso para pedir ayuda a un mayor.

Sin cambiar, a propósito:
- Los puntos del ensayo marcan los **pulsos** del compás, no los compases.
- En De película el chelo suena desde el principio, porque forma parte de esa base, y el botón dice «Quitar chelo». En las demás bases dice «Añadir chelo».

## Pendiente en móviles reales

Hay que hacer cada punto en un Android con Chrome y en un iPhone con Safari, abriendo la app desde el enlace HTTPS:

1. **Primer uso sin ayuda:** darle el móvil a alguien que no conozca la app y pedirle «ensaya De película más lento, grábate y guárdalo en tu canción». Anotar dónde duda.
2. **Permiso del micro:** aceptarlo; después denegarlo y comprobar que las instrucciones de la app bastan para recuperarlo.
3. **Sonido:** que se oigan las bases, el clic del metrónomo y la cuenta de entrada. En iPhone, probar también con el interruptor de silencio activado.
4. **Sincronía:** grabar 4 compases dando palmadas a tempo. Al escucharlo, las palmadas deben caer con la base, con altavoz, con auriculares de cable y con auriculares Bluetooth.
5. **Cambio de salida:** conectar o desconectar auriculares con la app abierta. Debe salir el aviso y la siguiente grabación debe seguir a tiempo.
6. **Interrupciones:** recibir una llamada o cambiar de app mientras se graba. Lo grabado debe guardarse.
7. **Calidad:** grabar el violín real y la voz. Probar «Mejorar sonido» y comparar.
8. **Recuperación:** cerrar el navegador del todo, volver a abrir y comprobar que las canciones siguen ahí.
9. **Exportación:** descargar la canción y abrirla con el reproductor del móvil. En iPhone, usar «Guardar en Archivos o enviar».
10. **Instalar en la pantalla de inicio** (opcional) y repetir los puntos 3 y 8.

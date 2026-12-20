# Pruebas de Mi Primera Canción

Estado a 20-12-2026. Marcas: **VERIFICADO** = se ejecutó y pasó · **PENDIENTE** = no se ha podido probar aquí.

## Resumen por dispositivo

| Dispositivo | Estado | Qué se ha probado |
|---|---|---|
| Chromium de escritorio con perfil Pixel 7 (motor de Chrome para Android) | **VERIFICADO** | Recorrido De película completo, sincronía, 6 bases, mezcla, exportación, recuperación tras recargar |
| WebKit de escritorio con perfil iPhone 13 (motor de Safari) | **VERIFICADO en parte** | Carga, aviso cuando no hay audio, guardado y recuperación. Este WebKit para Windows no trae Web Audio, así que aquí no se puede oír nada |
| Chromium con perfil Pixel 7 contra **el enlace publicado** (HTTPS) | **VERIFICADO** | Las mismas 89 comprobaciones, 89/89 (20-12-2026, versión mpc-v8 con el saxofón alto), también las del buscador y las de conectar el móvil y seguir sola con la canción (con búsqueda en YouTube por el ordenador de casa de imitación), canciones, partituras, «Sacar la partitura» (el modelo de 2 MB se descarga y transcribe desde el enlace), compartir o pegar canciones de Spotify y YouTube Music, y el ordenador de casa con un servidor de imitación. Aparte, la app publicada contra el servidor de casa real por el relé público de Tailscale: empareja, manda la canción y escribe la partitura sin errores (`tests/e2e/casa_real.mjs`); con el saxofón (20-12-2026), «Let The Good Times Roll» sale escrita en La menor para saxo alto en 5 s, guardada como pieza para saxo y sin errores; con «Mon Amour» (Zzoilo y Aitana, vídeo oficial), empieza sola al llegar el enlace y en 145 s saca 91 notas en 16 compases, de Fa♯ menor a Mi menor, con el nombre de cada nota. Desde este mismo ordenador, sin forzar el relé, Chrome bloquea la llamada (el nombre apunta a la dirección interna de Tailscale y una web pública no puede llamar a la red local); y una búsqueda real por la dirección pública del ordenador de casa (6 resultados en 1,3 s, con permiso CORS solo para la app) ([pruebas/e2e_publicado.md](pruebas/e2e_publicado.md)). Además, el service worker se activa y la portada abre sin conexión tras la primera visita |
| Android real (Chrome) | **PENDIENTE** | No había ningún móvil conectado |
| iPhone real (Safari) | **PENDIENTE** | No había ningún móvil conectado |

Los navegadores de escritorio con perfil de móvil **no sustituyen** a los móviles reales: no usan su micrófono, su altavoz, sus auriculares ni sus permisos.

## Pruebas automáticas (repetibles)

| Prueba | Orden | Resultado |
|---|---|---|
| Unitarias (teoría musical, análisis, mejora, guardado, deshacer, acompañamiento, repertorio, partituras, «Sacar la partitura», enlaces de Spotify/YouTube, el ordenador de casa, el buscador, el nombre limpio de un vídeo y el saxofón alto: transporte de las 40 piezas y de lo que se saca de una canción; seguir las notas en el atril) | `node --test tests/unit/*.test.mjs` | 98/98 |
| De punta a punta | `node tests/e2e/run.mjs` | 105/105 en local, Chromium y WebKit (incluye buscar una canción por su nombre: resultados de YouTube Music con portada y artista, la busca sola al escribir sin repetir búsquedas, elegirla la saca y la guarda sola, «Ya la tienes» la abre sin repetir el trabajo, «Otro trozo» la rehace sin duplicarla y, si se va a tocar otra cosa, avisa al terminar; incluye la tablet: portada con su nombre, lista en dos columnas y el modo atril con «Con música» y «Te espero»; sin internet y sin sonidos, el atril avisa en vez de quedarse parado; la app instalada guarda todos los sonidos para usarse sin internet; incluye el saxofón: partitura escrita para saxo alto, digitaciones, afinador y editor; el micrófono falso es una toma de saxo con muestras reales; incluye el buscador; con el ordenador conectado, una canción compartida o elegida empieza sola; sin conectar, pide conectarlo y sigue sola con la canción o la búsqueda que esperaba, pegando el código o con el QR) · detalle en [pruebas/e2e.md](pruebas/e2e.md) |
| Calidad de «Mejorar sonido» con grabaciones reales | `node tests/quality/enhance_quality.mjs` | [pruebas/calidad_mejorar_sonido.md](pruebas/calidad_mejorar_sonido.md) |
| «Acompaña mi melodía» con melodías reales | `node tests/quality/accompany_real.mjs` | [pruebas/acompanar_melodia.md](pruebas/acompanar_melodia.md) |
| Capturas del recorrido | `node tests/e2e/screens.mjs` | 20 pantallas en `test-results/flow/` |
| Capturas de canciones y partituras | `node tests/e2e/screens_partituras.mjs` | 15 pantallas en `test-results/partituras/` |
| «Sacar la partitura» con canciones de melodía conocida | `node tests/quality/transcribe_render.mjs` y `node tests/quality/transcribe_quality.mjs` | [pruebas/sacar_partitura.md](pruebas/sacar_partitura.md) |
| «Sacar la partitura» con grabaciones reales | `node tests/quality/transcribe_real.mjs` (necesita `raw/real`) | [pruebas/sacar_partitura_real.md](pruebas/sacar_partitura_real.md) |
| ¿Separar la voz ayuda? (MIR-1K, 84 fragmentos de karaoke pop con la nota cantada anotada) | `server\.venv\Scripts\python tests/quality/separar_voz_mir1k.py` y `node tests/quality/separar_voz_mir1k.mjs` (necesita `raw/mir1k`) | [pruebas/separar_voz.md](pruebas/separar_voz.md) |
| Servidor de casa: enlaces aceptados y rechazados, texto del buscador y orden de los resultados de YouTube Music (fuera karaokes, instrumentales, versiones 8-bit y canciones explícitas; la original primero; sin repetidas) | `cd server && .venv\Scripts\python -m unittest test_musica.py test_enlaces.py` | 9/9 |
| Servidor de casa: seguridad con el servidor arrancado | `cd server && .venv\Scripts\python test_seguridad.py` (y con `--base` la dirección pública) | 19/19 en local · 20/20 por la dirección pública (también la búsqueda: sin clave 401, vacía 400) |
| Servidor de casa: búsqueda real en YouTube (antes de YouTube Music; ahora queda de reserva) | `GET /api/buscar?q=Frozen: Suéltalo` con la clave | 6 resultados en 3,7 s; el primero, la canción oficial |
| La app contra el servidor de casa real (vídeo de dominio público) | `node tests/e2e/casa_real.mjs` | Funciona: 61 notas, 11 compases, sin errores; capturas en `test-results/casa/` |
| Canción actual de YouTube, de punta a punta, por la dirección pública del ordenador de casa | `SRV_PUBLICO=1 node tests/e2e/casa_real.mjs https://www.youtube.com/watch?v=50vRlmr04iU` («¡Suéltalo!», Frozen) | Empieza sola al llegar el enlace; 245 s; 60 notas en 13 compases, pasada de La♭ a Sol mayor; guardada y abierta para tocar con el nombre de las 60 notas; sin errores. Repetida con el audio ya procesado: 7 s, título «¡Suéltalo!» |
| Saxofón alto con una canción real de YouTube, por la dirección pública del ordenador de casa | `SRV_PUBLICO=1 node tests/e2e/casa_real.mjs` («Let The Good Times Roll», dominio público) | 7 s (audio ya procesado); 61 notas en 11 compases; de Sol menor a Do menor real, que en el saxo alto se lee en **La menor** (sin alteraciones); notas escritas entre La4 y Do♯6; guardada como pieza para saxo y abierta con «en tu saxo, La menor»; sin errores |
| Buscar por el nombre, de punta a punta, contra el ordenador de casa real (perfil Galaxy Tab S4) | `node tests/e2e/buscar_real.mjs "nombre"` | 20-12-2026: «la vaca lola» → 6 resultados de YouTube Music en 4 s; la primera sale sola en 176 s (73 notas, trozo desde 1:21, abierta con «¡Lista!») · «el patio de mi casa» → 6 resultados en 5 s, portadas 6/6; sale sola en 125 s (91 notas, Pica-Pica); el atril abre; sin errores. Capturas en `test-results/buscar_real/` |
| Capturas en tablet (Galaxy Tab S4, vertical y horizontal), antes y después del diseño para ella | `node tests/e2e/screens_tablet.mjs [carpeta]` | `test-results/tablet/antes` y `test-results/tablet/despues` (portada, canciones, pieza, atril: elegir, cuenta, tocando, te espero y fiesta; afinador) |
| Fondo de pantalla de la tablet | `node tools/make_wallpaper.mjs ancho alto` | `entrega/fondo_tablet_*.png`, con las notas en su sitio real del pentagrama |
| Capturas del buscador y de las pantallas simplificadas | `node tests/e2e/screens_buscar.mjs` | 10 pantallas en `test-results/buscar/` |
| Capturas de «Sacar la partitura» | `node tests/e2e/screens_sacar.mjs` | 15 pantallas en `test-results/sacar/` (también compartir y pegar un enlace) |

### Resultados clave
- **Recorrido De película:** «Más lento» (57 pulsos/min, mismo tono) → ensayo de 4 compases en bucle con cuenta de entrada → prueba de micro → aviso de auriculares → grabación (la cuenta de entrada queda fuera) → escucha → «Usar en mi canción» (conserva toma, base, velocidad y punto de inicio) → coros y otro ritmo entran en el compás siguiente → voz en pista aparte → otra versión sin perder la anterior → deshacer y rehacer → mejora con A/B → WAV estéreo de 41,6 s sin saturar → la canción sigue ahí tras recargar.
- **Sincronía (intérprete simulado que toca exacto):** 16 golpes, dispersión de 0,9 ms. El desvío medio constante viene del propio montaje de prueba, que usa dos contextos de audio.
- **Micro:** la app pide el audio sin cancelación de eco, sin supresión de ruido y sin control de ganancia. En la sección «Para mayores» muestra lo que el navegador ha aplicado de verdad.
- **Mejorar sonido:** en violín, voz y piano reales con ruido añadido, la relación señal/ruido sube entre 1,6 y 13,8 dB, las notas suaves no pierden volumen y la afinación no cambia.
- **Acompaña mi melodía:** 100 % de compases con acordes correctos en la toma de violín de ejemplo, con y sin ruido. Ojo: esa melodía se compuso sobre esos acordes, así que la prueba es en parte circular. Con Bach, prueba de estrés y fuera del uso previsto, acierta el 50 %.
- **Repertorio y partituras (40 piezas):** en cada una, todos los compases están completos (con anacrusa donde la hay) y todas las notas caen entre Sol3 y Si5, es decir, en primera posición del violín. Hay acorde en cada compás. Los acordes coinciden con la melodía en al menos el 72 % de su duración (la mayoría, entre el 80 y el 100 %). abcjs dibuja exactamente las mismas notas que lee el motor, comprobado en 5 piezas con anacrusa, tresillos, puntillos y dos acordes por compás. **No comprobado:** que cada melodía sea fiel a la original (se transcribió de memoria).
- **Tocar canciones en el navegador:** el Canon dibuja 49/49 notas con nombres y dedos. Suena con la melodía guía y el cursor rojo avanza nota a nota. «Más lento» funciona. Tocar una línea repite solo esa línea. Se puede grabar con la partitura a la vista y «Usar en mi canción» crea la canción con la base y la toma. «Escribir mi melodía» dibuja las notas, las guarda con acordes automáticos y siguen ahí tras recargar.
- **El ordenador de casa (servidor):** con la voz separada, la nota exacta mientras se canta sube del 32 % (canción entera) al 62 %, casi el techo del 65 % con la voz limpia; mejora en 83 de 84 fragmentos de MIR-1K y no empeora en ninguno. Una canción de 3:15 tarda 2,5 min con el procesador (la gráfica la ocupa otro proyecto); con la gráfica libre, **sin medir**. En las dos grabaciones de la banda de la Fuerza Aérea la comparación con la melodía «de libro» no distingue nada (el arreglo y la cantante cambian demasiado la melodía): esa prueba no sirve para esto.
- **Sacar la partitura:** el modelo (Basic Pitch) funciona dentro de Chromium y tarda unos 0,9–1 s por segundo de audio en este ordenador sin gráfica. En un móvil: **sin medir**.
  - *Melodía sola* (cantada, tarareada o un instrumento solo; banco sintético con el violín de la app, 4 canciones): acierta el 84 % de las notas en su sitio. El tempo y las rayas de compás salen bien en las 4. Una «Estrellita» sintética sale con las 14 notas exactas, en Re mayor y a su tempo.
  - *Canción entera con instrumentos* (banco sintético, 12 canciones): el tempo sale bien en 11 de 12, pero solo acierta el 52 % de las notas: es un borrador.
  - *Grabaciones reales* (dominio público): con un coro y piano reconoce 16 notas seguidas de la melodía, frente a 7 por casualidad. Con voz solista y banda pop **no supera a la casualidad** (31 frente a 27). Por eso la app recomienda cantarla, y para un archivo ofrece «Cantarla encima» (suena por auriculares y solo se transcribe la voz).
  - **No probado:** voz real cantando (solo se ha probado con instrumentos que hacen de voz) ni ningún móvil.
- **Saxofón alto (instrumento principal desde el 20-12-2026):** las piezas se guardan en notas reales y se dibujan escritas para saxo alto (una sexta mayor más agudas). En las 40 piezas, cada nota escrita es exactamente la real + 9 semitonos, los acordes se mueven igual, los compases no cambian y todo cae entre Si♭3 y Fa6 escritos; las 40 quedan en un tono fácil de leer (31 en Do, 2 en Sol, 7 en La menor; la prueba exige al menos 38). La «Estrellita» se lee en Do y suena en Mi♭. Lo que se escribe en el editor con el saxo se guarda tal cual, sin volver a cambiarle el tono. Al sacar la partitura de una canción, se pasa a un tono que en el saxo se lee fácil y el aviso dice si ya no coincide con el tono de la original. Muestras de saxo alto de la Universidad de Iowa: 16 notas fuertes y 16 suaves, de Re♭3 a Sol5 reales, afinadas a ±2 cents. **No comprobado:** cómo suenan a oído ni en el móvil real de la niña; las digitaciones son las estándar del saxo alto y no las ha revisado su profesor.
- **Buscar una canción por su nombre (20-12-2026):** la niña escribe el nombre y el ordenador de casa lo busca en el catálogo de YouTube Music (`ytmusicapi`, sin cuenta ni clave). Spotify no se busca directamente: su API exige una clave de desarrollador; el catálogo de YouTube Music tiene las mismas canciones y los enlaces de Spotify siguen valiendo. Se ocultan karaokes, instrumentales, versiones 8-bit o de cuna, `nightcore` y canciones marcadas como explícitas; los directos, remixes y versiones bajan. Al elegir una, el ordenador la descarga, separa la voz y escribe la melodía; la app guarda sola el trozo de 30 s donde más se canta. Es un borrador: «Otro trozo» elige otro y «Editar» corrige notas. **No comprobado:** si el trozo elegido es siempre el estribillo.
- **Modo atril (tocar sin soltar el saxo, 20-12-2026):** con la tablet en el atril, la partitura sale grande (dos compases por línea, unos 2 cm de pentagrama en una tablet de 10"), con un color por nota y su nombre debajo, una burbuja amarilla en la nota que toca y, al lado, esa nota en grande con su digitación y la siguiente. La línea que suena sube sola y siempre se ve la de después: no hay que pasar página. La pantalla no se apaga mientras toca (Wake Lock). «Con música»: 3 s para coger el saxo, cuatro golpes y la canción una vez entera; en la prueba, la burbuja avanzó 13 notas en 9 s y la línea subió sola. «Te espero»: escucha por el micrófono y avanza cuando suena la nota buena (vale en cualquier octava, ±60 cents; para una nota repetida pide volver a atacarla o mantenerla); con una nota equivocada no avanza y dice cuál ha sonado y cuál busca; si se atasca 7 s, suena la nota bajito y late la digitación; al final, estrellas (de 1 a 3 según los fallos), confeti y «toca una nota larga para repetir». **No comprobado:** con un saxo real delante del micrófono de la tablet (las pruebas simulan lo que se oye; el detector de tono es el mismo del afinador).
- **Canción de ejemplo exportada:** `entrega/Cancion_de_ejemplo.wav`, con la toma de saxo: 56,8 s, pico −2,9 dBFS; el saxo queda 4,7 dB por encima de la base (6,8 dB en un altavoz de móvil simulado).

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
- Canciones y partituras (revisión de capturas): las tarjetas tapaban el nivel con estrellas; se quitó la marca «♩ = 104», que no le dice nada a una niña; la barra Empezar/Grabarme lleva fondo para que no asome texto entre los botones; en el editor, la nota resaltada es la última escrita y no el silencio de relleno.
- Sacar la partitura (revisión de capturas): el compás salía desplazado con una melodía sola; ahora empieza en la primera nota y hay botones para mover las rayas de compás. La marca roja caía en el silencio de relleno. Los botones Escuchar y Guardar del editor tapaban las teclas del piano: en el editor ya no se quedan fijos abajo.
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
10. **Partituras:** abrir varias canciones de «Tocar canciones» y comprobar que la partitura se lee bien en la pantalla del móvil, con y sin «Grande», y que el cursor sigue a la música. Escuchar las melodías tradicionales y clásicas y avisar de cualquier nota que no suene como la original.
11. **Sacar la partitura:** cantar 20 segundos de una canción que ella conozca y ver cuántas notas salen bien; probar «Que escuche la canción» con otro móvil haciendo de altavoz y «Cantarla encima» con un archivo y auriculares. Anotar cuánto tarda en cada móvil (la primera vez descarga 2 MB).
12. **El ordenador de casa:** emparejar su móvil con el QR de http://127.0.0.1:8842/ (en este ordenador), compartir una canción y ver cuánto tarda y cuántas notas hay que corregir. Probar **fuera de casa**, con datos móviles. Si un móvil tiene Tailscale activado, Chrome puede pedir permiso para «dispositivos de la red local»: hay que permitirlo o desactivar Tailscale en ese móvil.
13. **Desde Spotify o YouTube Music:** en Android, con la app instalada, Compartir → «Mi Canción» desde las dos apps y ver si llegan el nombre y el enlace (no se sabe qué texto manda cada una). En iPhone, Copiar enlace → «Pegar» en la app. Comprobar si Spotify **sigue sonando** al pulsar «Cantarla mientras suena» (en iPhone es posible que se pare al abrir el micro; entonces, otro aparato).
14. **Instalar en la pantalla de inicio** (opcional) y repetir los puntos 3 y 8.

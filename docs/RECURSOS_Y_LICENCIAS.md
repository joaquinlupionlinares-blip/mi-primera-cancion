# Recursos externos y licencias

Coste total: **0 €**. Todos los recursos que viajan con la app permiten redistribuirla; los de pruebas se quedan en `raw/` (no se publican).

## Incluidos en la app (`app/samples`, `app/example`)

| Recurso | Uso en la app | Autor | Licencia | Origen | Cambios |
|---|---|---|---|---|---|
| Salamander Grand Piano V3 | Piano de las bases, piano en pantalla | Alexander Holm | CC BY 3.0 (atribución en `app/creditos.html`) | https://archive.org/details/SalamanderGrandPianoV3 · copia usada: https://github.com/Tonejs/audio/tree/master/salamander | 22 notas (A1–C7, cada tercera menor), mono, recorte, nivel igualado, MP3 112 kbps |
| VSCO 2 Community Edition | Violín solista (melodía de ejemplo, nota de referencia del afinador, canción de ejemplo), chelo, violines y violas (cuerdas), contrabajo pizzicato (bajo cálido), bombo y caja orquestales, congas, tumba, quinto, claves, pandereta, triángulo, platos | Versilian Studios (Sam Gossner) | CC0 1.0 | https://github.com/sgossner/VSCO-2-CE | Mono, recorte, nivel igualado, MP3. Octava corregida (+12) en secciones de cuerda y contrabajo, verificada midiendo el tono de cada muestra |
| FluidR3_GM (notas pre-renderizadas) | Guitarra de nailon, guitarra acústica, bajo eléctrico, coros «aah» | Frank Wen; render por Benjamin Gleitzman (midi-js-soundfonts) | CC BY 3.0 (atribución en `app/creditos.html`) | https://github.com/gleitz/midi-js-soundfonts | Mono, recorte, nivel igualado, MP3 |

Muestras descartadas al verificar el tono: violín Sol3 *p*, contrabajo Mi1 y coro Mi♭4 (registro en `docs/informe_muestras.txt`).

| abcjs 6.7.3 (`app/vendor/abcjs-basic-min.js`) | Dibuja las partituras | Paul Rosen y colaboradores | MIT (texto en `app/vendor/abcjs-LICENSE.md`) | https://github.com/paulrosen/abcjs (paquete npm `abcjs`) | Ninguno |

## Repertorio de «Tocar canciones» (`app/js/music/repertoire.js`)

- **27 melodías de dominio público:** canciones infantiles y populares, villancicos tradicionales y obras clásicas cuyos autores murieron hace más de 70 años (Beethoven, Dvořák, Grieg, Mozart, Pachelbel, Petzold…). Cada pieza indica su origen en la app.
  - Se transcribieron de memoria en notación ABC y se adaptaron a la primera posición del violín (Sol3–Si5). Algunas se han simplificado o acortado.
  - Las pruebas comprueban que los compases cuadran, que todas las notas se pueden tocar en primera posición y que los acordes encajan con la melodía. **No comprueban que la melodía sea fiel a la original:** conviene escuchar cada una (INFERIDO, sin revisar de oído).
  - Las letras no se incluyen: solo la melodía.
- **13 melodías originales «Estilo actual»:** compuestas para este proyecto. Se ceden como CC0.
- **No se incluyen canciones actuales con derechos de autor:** la app es pública y no se pueden redistribuir sus melodías sin licencia.
- **«Escribir mi melodía»:** lo que escriba la familia (por ejemplo, desde una partitura que tenga) se guarda solo en ese móvil, en IndexedDB. No se sube ni se publica.

## Propios del proyecto (sin licencia externa)

- Bombo, charles (cerrado y abierto), palmas, cajón (grave y slap): sintetizados en `tools/prepare_samples.py`.
- Clic del metrónomo y reverberación de sala: generados en el navegador (`app/js/audio/sampler.js`, `app/js/audio/mix.js`).
- Las seis bases, sus arreglos, las melodías de ejemplo y la canción de ejemplo: composición original (`app/js/music/styles.js`, `tools/make_example.py`).
- Icono: SVG propio (`app/icons/icon.svg`).

## Solo para pruebas (no se publican; carpeta `raw/real`, excluida de git)

| Grabación | Licencia | Página | Uso |
|---|---|---|---|
| Bach, Partita n.º 2, Allemanda (violín) | CC0 | https://commons.wikimedia.org/wiki/File:Bach_Partita_2_-_Allemanda_-_18-04-2013.ogg | Banco de pruebas de «Mejorar sonido»; extracto de 40 s como micrófono falso en `tests/fixtures/violin_take.wav` (CC0, sí va en el repositorio) |
| Chopin, Nocturno n.º 19 op. 72 n.º 1 (Luke Faulkner, piano) | Dominio público | https://commons.wikimedia.org/wiki/File:Chopin_-_Nocturne_No._19_in_E_minor,_Op._72_No._1_(Luke_Faulkner).flac | Banco de pruebas (pedal, resonancia, final) |
| Kyrie XI (Orbis factor), canto | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Kyrie_XI_(Orbis_Factor)_sample.ogg | Banco de pruebas de voz (no se redistribuye) |
| YK musaf gevurut (cantor) | Dominio público | https://commons.wikimedia.org/wiki/File:YK_musaf_gevurut_ashkenaz_s.ogg | Descartada: grabación antigua dominada por ruido, no sirve de referencia |

## Herramientas (gratuitas)

Node.js 24, npm (abcjs), Playwright (Chromium y WebKit), Python 3.12 con NumPy y SciPy, FFmpeg 9.1 (codificación MP3 con LAME). Sin servicios de pago ni pruebas temporales.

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

| Basic Pitch 1.0.1 (`app/vendor/basic-pitch/`: código y modelo) | «Sacar la partitura»: detecta las notas de un audio dentro del móvil | Spotify AB | Apache 2.0 (texto en `LICENSE-basic-pitch.txt`, aviso en `NOTICE.txt`) | https://github.com/spotify/basic-pitch-ts (paquete npm `@spotify/basic-pitch`) | Empaquetado con esbuild (`tools/basic-pitch/build.mjs`); la exportación a MIDI se sustituye por un módulo vacío |
| TensorFlow.js 3.21 (núcleo, convertidor, motores WebGL y CPU; dentro de `basic-pitch.js`) | Ejecuta el modelo de Basic Pitch | Google LLC | Apache 2.0 (avisos originales al final de `basic-pitch.js`) | https://github.com/tensorflow/tfjs | Solo las partes que usa Basic Pitch |
| vosk-browser 0.0.8 (`app/corchi/vosk.js`, con Vosk en WebAssembly dentro) | Corchi: reconoce dentro del dispositivo lo que la niña le dice | ccoreilly y colaboradores; Vosk de Alpha Cephei | Apache 2.0 (texto en `app/corchi/LICENCIAS.txt`) | https://github.com/ccoreilly/vosk-browser (paquete npm `vosk-browser`) | Ninguno |
| vosk-model-small-es-0.42 (`app/corchi/modelo-es.tar.gz`) | Modelo de español de Corchi (solo se descarga si Corchi escucha) | AC Technologies LLC (Alpha Cephei) | Apache 2.0 (texto en `app/corchi/LICENCIAS.txt`) | https://alphacephei.com/vosk/models | Reempaquetado de zip a tar.gz, sin cambios |

## Repertorio de «Tocar canciones» (`app/js/music/repertoire.js`)

- **27 melodías de dominio público:** canciones infantiles y populares, villancicos tradicionales y obras clásicas cuyos autores murieron hace más de 70 años (Beethoven, Dvořák, Grieg, Mozart, Pachelbel, Petzold…). Cada pieza indica su origen en la app.
  - Se transcribieron de memoria en notación ABC y se adaptaron a la primera posición del violín (Sol3–Si5). Algunas se han simplificado o acortado.
  - Las pruebas comprueban que los compases cuadran, que todas las notas se pueden tocar en primera posición y que los acordes encajan con la melodía. **No comprueban que la melodía sea fiel a la original:** conviene escuchar cada una (INFERIDO, sin revisar de oído).
  - Las letras no se incluyen: solo la melodía.
- **13 melodías originales «Estilo actual»:** compuestas para este proyecto. Se ceden como CC0.
- **No se incluyen canciones actuales con derechos de autor:** la app es pública y no se pueden redistribuir sus melodías sin licencia.
- **«Escribir mi melodía»** y **«Sacar la partitura»:** lo que escriba la familia o saque de una canción que tenga (archivo, altavoz o cantándola) se guarda solo en ese móvil, en IndexedDB. El audio no se guarda ni sale del móvil. La app no descarga música de Spotify ni de YouTube: sus condiciones no lo permiten y una web sin servidor tampoco podría. Al compartir o pegar una canción de esos servicios solo se leen su nombre y su enlace, que se guardan con la melodía en el móvil; la app no se conecta a ellos. El botón «Abrirla en…» abre la propia app de Spotify o YouTube Music. Si se empareja el **ordenador de casa** (opcional), el móvil le manda el enlace con su clave. El ordenador descarga la canción de YouTube, saca las notas de la voz, borra el audio y devuelve solo las notas.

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
| Deck the Halls · Singing Sergeants, US Air Force Band | Dominio público (obra del Gobierno de EE. UU.) | https://commons.wikimedia.org/wiki/File:Deck_the_Halls_-_Singing_Sergeants_-_United_States_Air_Force_Band.mp3 | Banco de «Sacar la partitura» (coro con piano); notas detectadas en `tests/fixtures/transcribe_real/` |
| Silent Night (2020) · Starlifter y Roots in Blue, US Air Force Band of Mid-America | Dominio público (obra del Gobierno de EE. UU.) | https://commons.wikimedia.org/wiki/File:Silent_Night_(2020)_-_Starlifter_and_Roots_in_Blue_-_United_States_Air_Force_Band_of_Mid-America.mp3 | Banco de «Sacar la partitura» (voz solista con banda pop) |
| Let The Good Times Roll · Starlifter, US Air Force Band of Mid-America (YouTube `caGafdRv4uU`, canal oficial) | Dominio público (obra del Gobierno de EE. UU.) | https://www.youtube.com/watch?v=caGafdRv4uU | Prueba de punta a punta del servidor de casa (descarga, voz separada, notas); el audio se borra, solo quedan sus notas en `server/datos/cache/` |
| MIR-1K (Chao-Ling Hsu y Jyh-Shing Roger Jang): 1000 fragmentos de karaoke pop con voz y música en pistas separadas y la nota cantada anotada | Uso de investigación (no se redistribuye) | http://mirlab.org/dataset/public/ | Medir si separar la voz ayuda (`tests/quality/separar_voz_mir1k.*`); en `raw/mir1k`, excluida de git |
| YK musaf gevurut (cantor) | Dominio público | https://commons.wikimedia.org/wiki/File:YK_musaf_gevurut_ashkenaz_s.ogg | Descartada: grabación antigua dominada por ruido, no sirve de referencia |

## El ordenador de casa (`server/`, no se publica con la app)

Programas que se instalan en el ordenador que hace de servidor. Ninguno va dentro de la app publicada.

| Programa | Uso | Autor | Licencia | Origen |
|---|---|---|---|---|
| Demucs 4.1 (modelo htdemucs) | Separar la voz del resto de la canción | Meta (Alexandre Défossez) | MIT | https://github.com/adefossez/demucs |
| PyTorch 2.5.1 | Hace funcionar Demucs (gráfica o procesador) | PyTorch Foundation | BSD-3-Clause | https://pytorch.org |
| Basic Pitch 0.4 (Python, modelo ONNX) | Notas de la voz separada, con los mismos ajustes que la app | Spotify AB | Apache 2.0 | https://github.com/spotify/basic-pitch |
| ONNX Runtime | Ejecuta el modelo de Basic Pitch | Microsoft | MIT | https://onnxruntime.ai |
| yt-dlp y yt-dlp-ejs | Descargar el audio de YouTube y resolver sus retos en JavaScript (con Node) | Proyecto yt-dlp | Unlicense (yt-dlp-ejs: Unlicense, MIT e ISC) | https://github.com/yt-dlp/yt-dlp |
| qrcode | El QR para emparejar el móvil | Lincoln Loop | BSD-3-Clause | https://github.com/lincolnloop/python-qrcode |
| Tailscale Funnel | Dirección https pública hacia el puerto de la API | Tailscale | Servicio gratuito (plan personal) | https://tailscale.com/kb/1223/funnel |

- **YouTube:** sus condiciones de uso no permiten descargar. El servidor es para uso privado de una persona: no guarda ni reparte audio, solo notas.
- **Spotify:** de Spotify solo se lee el nombre y el artista de la página pública de la canción. La música no se toca.

## Herramientas (gratuitas)

Node.js 24, npm (abcjs, Basic Pitch), esbuild, Playwright (Chromium y WebKit), Python 3.12 con NumPy y SciPy, FFmpeg 9.1 (codificación MP3 con LAME). Sin servicios de pago ni pruebas temporales.

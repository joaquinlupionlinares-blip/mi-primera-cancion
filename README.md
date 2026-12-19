# Mi Primera Canción

App web en español para ensayar con el violín, probar el piano, grabar la voz y crear canciones desde el móvil.
Es un sitio estático: sin servidor de audio, cuentas, anuncios ni suscripciones. Todo se procesa y se guarda en el propio teléfono (IndexedDB).

**Abrir la app:** https://joaquinlupionlinares-blip.github.io/mi-primera-cancion/

Resultados de las pruebas y lo que falta probar en móviles reales: [docs/PRUEBAS.md](docs/PRUEBAS.md).

## Qué hace

- **Portada:** Ensayar, Crear una canción y Mis canciones.
- **Ensayar:** violín, piano de verdad, piano en pantalla o voz; base completa, solo ritmo o solo metrónomo; Más lento / Normal / Más rápido (la base se genera nota a nota, así que el tono no cambia); repetir 4 u 8 compases; quitar el instrumento que ella toca; cuenta de entrada audible y visual; metrónomo que se apaga; afinador de Sol, Re, La y Mi que solo aconseja cuando la nota es estable; **Escucharme** graba una vuelta y **Usar en mi canción** conserva la toma, la base, la velocidad y el compás de inicio.
- **Tocar canciones:** 40 canciones con partitura en pantalla: infantiles, populares del mundo, villancicos, clásicas y 13 originales de estilo actual. Tienen tres niveles. La partitura muestra el nombre de cada nota y el dedo del violín, y opcionalmente los acordes y un tamaño grande. Un cursor sigue a la música, tocar una línea la repite en bucle y se puede escuchar la melodía guía. Se toca encima de una de las bases, se puede grabar y llevar la toma a «Mi canción». **Escribir mi melodía** sirve para pasar a la app una partitura propia: se guarda solo en ese móvil.
- **Sacar la partitura:** la app escucha una canción y escribe su melodía en una partitura que se corrige tocando cualquier nota. Hay tres formas: cantarla o tararearla (la que mejor sale), que escuche la canción por un altavoz cercano, o abrir un archivo (y, mejor, cantarla encima con auriculares). La pasa a una tonalidad cómoda para el violín. Usa Basic Pitch (Spotify, Apache 2.0) dentro del móvil: nada se sube. Desde Spotify o YouTube Music se puede **compartir** la canción a la app (Android, instalada) o **pegar su enlace** (iPhone y Android): la app guarda el nombre y el enlace para abrirla allí y escucharla con auriculares mientras se canta. Esas apps no permiten coger su audio, así que la app nunca lo descarga. Con el **ordenador de casa** emparejado (opcional, [server/README.md](server/README.md)), la canción compartida va a ese ordenador. Él la descarga de YouTube, separa la voz con Demucs y devuelve solo las notas; la app propone el trozo donde más se canta y escribe la partitura.
- **Crear:** seis bases originales (De película, Piano tranquilo, Pop alegre, Vals, Acústica, Latina suave) con preescucha de un toque, variantes Suave / Con más energía y pistas independientes. Añadir chelo, Poner ritmo / Otro ritmo y Añadir coros entran en el **siguiente compás** si la música suena. Pistas separadas de violín, voz, piano y piano en pantalla (con notas recomendadas iluminadas); versiones de cada pista sin perder las anteriores; deshacer y rehacer; Repetir ese trozo cuando un compás sale saturado o con un ruido encima; Empezar sin base y Acompaña mi melodía.
- **Mejorar sonido:** tratamiento por pista (voz, violín y piano), comparación original/mejorado a volumen igualado, ambiente suave opcional para la voz. La toma original siempre se conserva.
- **Guardar y exportar:** guardado automático; descarga de la mezcla en un único WAV estéreo de 16 bits (lo abren Android e iPhone); en iPhone también «Guardar en Archivos o enviar».
- **Canción de ejemplo** editable desde el primer uso.

## Estructura

```
app/            sitio estático que se publica (index.html, css, js, samples, example, icons, sw.js)
  js/music      teoría, estilos (las 6 bases), armonización, repertorio, lector de ABC y transcripción
  js/audio      sampler, transporte, mezcla, grabación (AudioWorklet), exportación
  js/dsp        FFT, análisis (micro, afinador, problemas por compás, sincronía), mejora de sonido, WAV
  js/app        motor, micrófono paso a paso, teclado, utilidades de interfaz
tools/          descarga y preparación de muestras, canción de ejemplo, iconos, servidor local, empaquetado de Basic Pitch
tests/unit      pruebas de lógica y señal (node --test)
tests/quality   banco de «Mejorar sonido» con grabaciones reales
tests/e2e       recorridos completos en Chromium y WebKit (Playwright)
docs/           licencias, resultados de pruebas, publicación
entrega/        canción de ejemplo exportada
```

## Uso local

```
npm install
npx playwright install chromium webkit
npm run serve            # http://127.0.0.1:8765/
npm test                 # pruebas unitarias
node tests/quality/enhance_quality.mjs   # necesita raw/real (ver docs/RECURSOS_Y_LICENCIAS.md)
npm run test:e2e         # recorridos completos
```

Para regenerar las muestras: `python -m venv .venv`, `.venv/Scripts/pip install numpy scipy`, `.venv/Scripts/python tools/fetch_samples.py`, `.venv/Scripts/python tools/prepare_samples.py`.

## Publicar

Basta con servir la carpeta `app/` por HTTPS (el micrófono solo funciona en HTTPS). Ver `docs/PUBLICACION.md`.

## Datos

Las canciones y grabaciones viven en el almacenamiento del navegador de ese móvil. Borrar los datos del sitio (o del navegador) las elimina; para conservar una canción, descárgala.

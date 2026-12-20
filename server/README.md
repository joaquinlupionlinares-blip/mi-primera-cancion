# El ordenador de casa · servidor de «Mi Primera Canción»

Recibe el enlace de una canción (YouTube, YouTube Music o Spotify), descarga su audio de YouTube,
separa la voz (Demucs) y devuelve **solo las notas** de esa voz (Basic Pitch). La partitura la escribe la app en el móvil.

- **Audio:** se borra en cuanto se sacan las notas. Solo se guardan las notas, en `datos/cache/`, para no repetir el trabajo.
- **Spotify:** solo se lee el nombre y el artista de su página pública. La canción se busca y se descarga de YouTube.
- **Uso privado:** descargar de YouTube va contra sus condiciones de uso. Este servidor es para una sola persona y no reparte audio.

## Seguridad

| Qué | Cómo |
|---|---|
| Clave | `datos/clave.txt`, creada al primer arranque. No se imprime, no está en git y solo llega al móvil por el QR. |
| Qué se publica | Solo el puerto de la API (127.0.0.1:8841), con Tailscale Funnel. Cada petición pide la clave. |
| Emparejar | Página en 127.0.0.1:8842, que **nunca** se publica. Rechaza cualquier petición que no venga de este ordenador. |
| Enlaces | Solo vídeos de YouTube y canciones de Spotify. A yt-dlp nunca le llega el texto recibido: el enlace se reconstruye. |
| Buscador | `GET /api/buscar?q=…` con la clave. El texto se limpia (sin «:», comillas ni signos de control, como mucho 80 caracteres). Busca primero en el catálogo público de **YouTube Music** (ytmusicapi, sin cuenta): canciones de estudio con artista, álbum y portada; quita karaoke, instrumentales y versiones deformadas (sin voz no sale melodía) y las marcadas como explícitas. Si falla, busca en YouTube con yt-dlp. Devuelve hasta 6 resultados. Una búsqueda a la vez. |
| Límites | Una canción a la vez, como mucho 3 en cola, 15 minutos y 80 MB por canción, peticiones de 4 KB como mucho. |
| Otras webs | El navegador solo deja llamar al servidor desde la app publicada (CORS). |
| Gráfica | La usa solo si ningún otro programa (Nexaris, Tutor-IA…) está en ella. Si no, usa el procesador. |

Para cambiar la clave (si se pierde el móvil), borra `datos/clave.txt`, reinicia el servidor y vuelve a emparejar.

## Uso

```
server\arrancar.cmd                 arranca sin ventana (registro en datos\servidor.log)
.venv\Scripts\python servidor.py --consola   arranca viendo el registro en pantalla
server\parar.cmd                    lo para
http://127.0.0.1:8842/              página con el QR para emparejar su móvil (solo desde este ordenador; acceso «Emparejar móvil.url» en esta carpeta)
.venv\Scripts\python probar.py URL  prueba una canción como lo haría la app
.venv\Scripts\python test_seguridad.py [--base https://…]   comprueba que rechaza lo que debe
python -m unittest test_enlaces.py  enlaces aceptados y rechazados
```

- **Arranque automático:** al iniciar sesión, mediante el acceso directo «Mi Primera Cancion - servidor» de la carpeta Inicio de Windows (`shell:startup`). Para quitarlo, borra ese acceso directo.
- **Dirección pública:** `tailscale funnel --bg --https=443 http://127.0.0.1:8841`. La dirección queda en `datos/url_publica.txt`, fuera de git. Se apaga con `tailscale funnel --https=443 off`; las demás publicaciones de Tailscale no se tocan.
- **Ordenador apagado o dormido:** la app avisa y propone cantarla mientras suena.
- **yt-dlp:** el servidor lo actualiza solo, como mucho cada 3 días, porque YouTube cambia a menudo.

## Instalación (ya hecha en este ordenador)

```
python -m venv server\.venv
server\.venv\Scripts\python -m pip install torch==2.5.1 torchaudio==2.5.1 --index-url https://download.pytorch.org/whl/cu124
server\.venv\Scripts\python -m pip install -r server\requirements.txt
server\.venv\Scripts\python -m pip install --no-deps basic-pitch
```

Necesita también `ffmpeg` y `node` en el PATH. yt-dlp usa Node para resolver los retos de YouTube.

Ocupa unos 5 GB, casi todo PyTorch. Los pesos de Demucs (80 MB) se descargan la primera vez en `models/`.

// Funciona sin conexión después de la primera visita. Nada de lo que se graba pasa por aquí.
const VERSION = 'mpc-v22';
const SOUNDS = 'mpc-sonidos-1'; // estable: no se borra al publicar
const CORCHI = 'mpc-corchi-1'; // el reconocedor de voz de Corchi (unos 45 MB): estable, solo se baja si se usa
const SHELL = ['./', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'samples/manifest.json',
  'js/main.js', 'js/app/engine.js', 'js/app/ui.js', 'js/app/micflow.js', 'js/app/keyboard.js', 'js/audio/sampler.js', 'js/audio/transport.js',
  'js/audio/mix.js', 'js/audio/render.js', 'js/audio/recorder.js', 'js/audio/capture-worklet.js', 'js/dsp/fft.js', 'js/dsp/analysis.js',
  'js/dsp/enhance.js', 'js/dsp/enhance-worker.js', 'js/dsp/wav.js', 'js/music/theory.js', 'js/music/styles.js', 'js/music/accompany.js', 'js/music/repertoire.js', 'js/music/abc.js', 'js/app/score.js', 'js/music/transcribe.js', 'js/app/transcriber.js', 'js/app/songlink.js', 'js/app/homeserver.js', 'js/app/search.js', 'js/music/transpose.js', 'js/app/saxfinger.js', 'js/app/recorderfinger.js', 'js/app/guitar.js', 'js/music/instruments.js', 'js/app/follow.js', 'js/app/profe.js', 'js/app/corchi.js', 'corchi/intenciones.json', 'voz/indice.json', 'js/app/art.js', 'img/fondo.svg', 'vendor/abcjs-basic-min.js',
  'js/song/song.js', 'js/store/db.js', 'example/ejemplo.json', 'example/saxo.mp3', 'creditos.html'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION && k !== SOUNDS && k !== CORCHI).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/corchi/') && !url.pathname.endsWith('.json')) {
    // Corchi (vosk.js y el modelo): primero la copia; se guardan la primera vez que se usan
    e.respondWith(caches.match(e.request, { cacheName: CORCHI }).then((m) => m || fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CORCHI).then((ca) => ca.put(e.request, c)); } return r; })));
    return;
  }
  const isCode = /\.(js|html|css|json|webmanifest)$/.test(url.pathname) || url.pathname.endsWith('/');
  if (isCode) {
    // código: primero la red (para recibir mejoras), si no hay red, la copia
    // al compartir una canción se abre ./?st=…: se guarda y se busca como ./ (sin lo de detrás del «?»)
    const key = e.request.mode === 'navigate' && url.search ? url.origin + url.pathname : e.request;
    // «no-cache»: pregunta siempre al servidor si hay versión nueva (si no la hay, contesta sin volver a mandarla)
    const fresh = e.request.mode === 'navigate' ? fetch(url.href, { cache: 'no-cache' }) : fetch(new Request(e.request, { cache: 'no-cache' }));
    e.respondWith(fresh.then((r) => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then((ca) => ca.put(key, c)); } return r; }).catch(() => caches.match(key)));
  } else {
    // sonidos e imágenes: primero la copia
    const store = url.pathname.includes('/samples/') || url.pathname.includes('/voz/') ? SOUNDS : VERSION; // la voz de la profe tampoco se borra al publicar
    e.respondWith(caches.match(e.request).then((m) => m || fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(store).then((ca) => ca.put(e.request, c)); } return r; })));
  }
});

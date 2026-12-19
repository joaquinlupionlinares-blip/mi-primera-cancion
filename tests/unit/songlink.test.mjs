// Canciones compartidas o pegadas desde Spotify, YouTube Music y YouTube.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findLink, songName, parseShared } from '../../app/js/app/songlink.js';

test('findLink reconoce Spotify, YouTube Music y YouTube, y nada más', () => {
  assert.deepEqual(findLink('https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC?si=abc123'), { url: 'https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC?si=abc123', service: 'spotify' });
  assert.equal(findLink('mira https://spotify.link/AbCdEf123 !').service, 'spotify');
  assert.equal(findLink('https://music.youtube.com/watch?v=dQw4w9WgXcQ&si=x').service, 'ytmusic');
  assert.equal(findLink('https://youtu.be/dQw4w9WgXcQ').service, 'youtube');
  assert.equal(findLink('https://m.youtube.com/watch?v=dQw4w9WgXcQ').service, 'youtube');
  assert.equal(findLink('spotify:track:4uLU6hMCjMI75M1A2tKUQC').url, 'https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC');
  // http pasa a https; quita puntuación final
  assert.equal(findLink('(http://open.spotify.com/track/abc).').url, 'https://open.spotify.com/track/abc');
});

test('findLink rechaza servicios desconocidos, dominios falsos y esquemas peligrosos', () => {
  assert.equal(findLink('https://example.com/track/1'), null);
  assert.equal(findLink('https://spotify.com.evil.example/track/1'), null);
  assert.equal(findLink('https://notyoutube.com/watch?v=1'), null);
  assert.equal(findLink('javascript:alert(1)//open.spotify.com'), null);
  assert.equal(findLink(''), null);
  assert.equal(findLink(undefined), null);
});

test('songName saca título y artista de los textos típicos al compartir', () => {
  assert.deepEqual(songName('Listen to Flowers by Miley Cyrus on Spotify'), { title: 'Flowers', artist: 'Miley Cyrus' });
  assert.deepEqual(songName('Escucha Hijo de la luna de Mecano en Spotify'), { title: 'Hijo de la luna', artist: 'Mecano' });
  assert.deepEqual(songName('Flowers - song and lyrics by Miley Cyrus | Spotify'), { title: 'Flowers', artist: 'Miley Cyrus' });
  assert.deepEqual(songName('Flowers · Miley Cyrus'), { title: 'Flowers', artist: 'Miley Cyrus' });
  assert.deepEqual(songName('Mi canción favorita - YouTube Music'), { title: 'Mi canción favorita', artist: '' });
  assert.deepEqual(songName('Artista - Canción (Official Music Video)'), { title: 'Artista - Canción', artist: '' });
  // «de» dentro del título no se parte si no hay «Escucha … en Spotify»
  assert.deepEqual(songName('Hijo de la luna'), { title: 'Hijo de la luna', artist: '' });
});

test('songName ignora textos vacíos, solo enlaces o solo el nombre del servicio', () => {
  assert.equal(songName(''), null);
  assert.equal(songName('https://open.spotify.com/track/abc'), null);
  assert.equal(songName('Spotify'), null);
  assert.equal(songName('YouTube Music'), null);
});

test('parseShared junta lo que llega al compartir y al pegar', () => {
  assert.deepEqual(parseShared({ title: 'Flowers', text: 'https://open.spotify.com/track/abc?si=1' }), { url: 'https://open.spotify.com/track/abc?si=1', service: 'spotify', title: 'Flowers', artist: '' });
  assert.deepEqual(parseShared({ text: 'Listen to Flowers by Miley Cyrus on Spotify https://open.spotify.com/track/abc' }), { url: 'https://open.spotify.com/track/abc', service: 'spotify', title: 'Flowers', artist: 'Miley Cyrus' });
  assert.deepEqual(parseShared({ url: 'https://music.youtube.com/watch?v=x1' }), { url: 'https://music.youtube.com/watch?v=x1', service: 'ytmusic', title: '', artist: '' });
  assert.deepEqual(parseShared({ title: 'Solo un nombre' }), { url: null, service: null, title: 'Solo un nombre', artist: '' });
  assert.equal(parseShared({}), null);
  assert.equal(parseShared({ text: 'https://example.com/x' }), null);
});

test('tidyTitle convierte el título de un vídeo en nombre de canción y artista', async () => {
  const { tidyTitle } = await import('../../app/js/app/songlink.js');
  assert.deepEqual(tidyTitle('Gisela - ¡Suéltalo! (De "Frozen: El Reino del Hielo")'), { title: '¡Suéltalo!', artist: 'Gisela' });
  assert.deepEqual(tidyTitle('Zzoilo & Aitana - Mon Amour Remix (Letra/Lyrics)'), { title: 'Mon Amour Remix', artist: 'Zzoilo & Aitana' });
  assert.deepEqual(tidyTitle('Frozen - ¡Suéltalo! (Letra)', 'Pezsing'), { title: '¡Suéltalo!', artist: 'Frozen' });
  assert.deepEqual(tidyTitle('Hijo de la Luna - Mecano', 'Mecano'), { title: 'Hijo de la Luna', artist: 'Mecano' });
  assert.deepEqual(tidyTitle('Gisela - ¡Suéltalo! (De "Frozen")', 'disneymusicesVEVO'), { title: '¡Suéltalo!', artist: 'Gisela' });
  assert.deepEqual(tidyTitle('Mecano - Hijo de la Luna', 'Mecano'), { title: 'Hijo de la Luna', artist: 'Mecano' });
  assert.deepEqual(tidyTitle('Let The Good Times Roll', 'Starlifter - Topic'), { title: 'Let The Good Times Roll', artist: 'Starlifter' });
  assert.deepEqual(tidyTitle(''), { title: '', artist: '' });
});

test('parseShared separa «Artista - Canción» cuando llega solo con el enlace', () => {
  const sg = parseShared({ text: 'Gisela - ¡Suéltalo! https://youtu.be/AAAAAAAAAAA' });
  assert.equal(sg.title, '¡Suéltalo!');
  assert.equal(sg.artist, 'Gisela');
  assert.equal(sg.service, 'youtube');
});

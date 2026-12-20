// Modelo de canción, historial (deshacer/rehacer) y utilidades de tiempo.
import { STYLES, getStyle } from '../music/styles.js';
import { uid } from '../store/db.js';

export const KIND = {
  saxo: { label: 'Saxofón', emoji: '🎷', dsp: 'saxo' },
  flauta: { label: 'Flauta dulce', emoji: '🪈', dsp: 'violin' }, // registro agudo: el filtro del violín le va bien
  guitarra: { label: 'Guitarra', emoji: '🎸', dsp: 'piano' },
  violin: { label: 'Violín', emoji: '🎻', dsp: 'violin' }, // canciones grabadas antes del saxofón
  voz: { label: 'Voz', emoji: '🎤', dsp: 'voz' },
  piano: { label: 'Piano', emoji: '🎹', dsp: 'piano' },
  teclado: { label: 'Piano en el móvil', emoji: '📱', dsp: null },
};

export function createSong({ styleId = 'pelicula', bpm, energy = 0, rhythm = 0, parts, noBase = false, title, custom = null, meter } = {}) {
  const style = custom ? getStyle('custom:' + custom.from, custom) : STYLES.find((s) => s.id === styleId);
  return {
    id: uid('c'),
    title: title || 'Mi canción',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    styleId: custom ? 'custom:' + custom.from : styleId,
    custom,
    noBase,
    bpm: bpm || style.bpm,
    meter: meter || style.meter,
    arr: { parts: noBase ? [] : parts || [...style.on], energy, rhythm, automation: [], chords: custom?.chords || null },
    bars: 8,
    metronome: noBase,
    tracks: [],
  };
}

export const songStyle = (song) => getStyle(song.styleId, song.custom);
export const barSec = (song) => (song.meter * 60) / song.bpm;

/** Longitud en compases: lo que ocupen las tomas, redondeado a compás, mínimo 4. */
export function fitLength(song) {
  const bs = barSec(song);
  let end = 4 * bs;
  for (const t of song.tracks) for (const k of t.takes) {
    if (k.id !== t.activeTake) continue;
    const e = k.notes ? Math.max(0, ...k.notes.map((n) => n.t + n.d)) : k.startSec + k.durSec;
    end = Math.max(end, e - 0.15 * bs);
  }
  song.bars = Math.max(song.bars || 4, Math.ceil(end / bs - 1e-6));
  return song.bars;
}

export function addTrack(song, kind) {
  const n = song.tracks.filter((t) => t.kind === kind).length;
  const t = { id: uid('p'), kind, name: KIND[kind].label + (n ? ' ' + (n + 1) : ''), volume: 1, muted: false, pan: kind === 'voz' ? 0 : kind === 'violin' || kind === 'saxo' || kind === 'flauta' ? -0.08 : 0.08, reverb: kind === 'voz' ? false : true, useEnhanced: false, takes: [], activeTake: null };
  song.tracks.push(t);
  return t;
}

/** Añade una versión nueva a la pista y la deja activa; las anteriores se conservan. */
export function addTake(track, take) {
  const k = { id: uid('t'), createdAt: Date.now(), issues: [], matchGain: 1, ...take };
  k.label = 'Versión ' + (track.takes.length + 1);
  track.takes.push(k);
  track.activeTake = k.id;
  return k;
}

export const activeTake = (track) => track.takes.find((k) => k.id === track.activeTake) || null;

/** Capa que entra en un compás (o en toda la canción si `bar` es null). */
export function setPart(song, part, on, bar = null) {
  const a = song.arr;
  if (bar === null) {
    a.automation = a.automation.filter((x) => x.part !== part);
    a.parts = on ? [...new Set([...a.parts, part])] : a.parts.filter((p) => p !== part);
  } else {
    a.automation = a.automation.filter((x) => !(x.part === part && x.bar >= bar));
    a.automation.push({ bar, part, on });
  }
}

export function setRhythm(song, rhythm, bar = null) {
  const a = song.arr;
  if (bar === null) { a.rhythm = rhythm; a.automation = a.automation.filter((x) => x.rhythm === undefined); }
  else { a.automation = a.automation.filter((x) => !(x.rhythm !== undefined && x.bar >= bar)); a.automation.push({ bar, rhythm }); }
}

export function setEnergy(song, energy, bar = null) {
  const a = song.arr;
  if (bar === null) { a.energy = energy; a.automation = a.automation.filter((x) => x.energy === undefined); }
  else { a.automation = a.automation.filter((x) => !(x.energy !== undefined && x.bar >= bar)); a.automation.push({ bar, energy }); }
}

/** Historial con instantáneas JSON (el audio es inmutable, así que es barato). */
export class History {
  constructor(song, max = 60) { this.stack = [JSON.stringify(song)]; this.pos = 0; this.max = max; }
  push(song) {
    const s = JSON.stringify(song);
    if (s === this.stack[this.pos]) return;
    this.stack = this.stack.slice(0, this.pos + 1);
    this.stack.push(s);
    if (this.stack.length > this.max) this.stack.shift();
    this.pos = this.stack.length - 1;
  }
  get canUndo() { return this.pos > 0; }
  get canRedo() { return this.pos < this.stack.length - 1; }
  undo() { if (!this.canUndo) return null; this.pos--; return JSON.parse(this.stack[this.pos]); }
  redo() { if (!this.canRedo) return null; this.pos++; return JSON.parse(this.stack[this.pos]); }
}

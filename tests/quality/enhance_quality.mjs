// Banco de pruebas de "Mejorar sonido" con grabaciones musicales reales (raw/real).
// Añade ruido realista conocido, procesa y mide: ruido en pausas, SNR, notas suaves,
// afinación y volumen igualado. Escribe docs/pruebas/calidad_mejorar_sonido.md y WAV de escucha.
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { enhance } from '../../app/js/dsp/enhance.js';
import { activeLoudness, frameRms, yin, db } from '../../app/js/dsp/analysis.js';
import { encodeWav } from '../../app/js/dsp/wav.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SR = 48000;

function decode(file, from, dur) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-ss', String(from), '-t', String(dur), '-i', file, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(r.stderr.toString());
  return new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length / 4).slice();
}

function rand(seed) { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1; }

/** Ruido de móvil: soplido (rosa aprox.) + zumbido de red + vibración grave, a niveles dados. */
function makeNoise(n, { hissDb = -50, humDb = -200, rumbleDb = -200, fanDb = -200 }, seed = 1) {
  const r = rand(seed);
  const out = new Float32Array(n);
  let b0 = 0, b1 = 0, b2 = 0, lp = 0, lp2 = 0;
  const hiss = new Float32Array(n), rum = new Float32Array(n), fan = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const w = r();
    b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0527;
    hiss[i] = b0 + b1 + b2 + w * 0.1848;
    lp += 0.004 * (r() - lp); rum[i] = lp;           // < ~40 Hz
    lp2 += 0.03 * (r() - lp2); fan[i] = lp2;          // ventilador ~ < 250 Hz
  }
  const norm = (a, d) => { const rms = Math.sqrt(a.reduce((s, v) => s + v * v, 0) / n) || 1; const k = Math.pow(10, d / 20) / rms; return (i) => a[i] * k; };
  const H = norm(hiss, hissDb), R = norm(rum, rumbleDb), F = norm(fan, fanDb);
  const humA = Math.pow(10, humDb / 20) * Math.SQRT2;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const hum = humA * (Math.sin(2 * Math.PI * 50 * t) + 0.5 * Math.sin(2 * Math.PI * 100 * t + 1) + 0.3 * Math.sin(2 * Math.PI * 150 * t + 2));
    out[i] = H(i) + R(i) + F(i) + hum;
  }
  return out;
}

function snr(clean, test) {
  let num = 0, xy = 0, yy = 0;
  for (let i = 0; i < clean.length; i++) { xy += clean[i] * test[i]; yy += test[i] * test[i]; }
  const g = yy ? xy / yy : 1;
  let err = 0;
  for (let i = 0; i < clean.length; i++) { num += clean[i] ** 2; err += (clean[i] - g * test[i]) ** 2; }
  return 10 * Math.log10(num / (err || 1e-20));
}

/** Nivel de ruido en las pausas (tramas donde la señal limpia está en silencio). */
function pauseNoise(clean, x) {
  const fc = frameRms(clean, SR, 0.02), fx = frameRms(x, SR, 0.02);
  const peak = Math.max(...fc);
  let s = 0, n = 0;
  fc.forEach((v, i) => { if (v < peak * 0.01) { s += fx[i] ** 2; n++; } });
  return n ? db(Math.sqrt(s / n)) : null;
}

/** Conservación de notas suaves y finales: energía tratada/limpia en tramas suaves de la señal. */
function softKeep(clean, x) {
  const fc = frameRms(clean, SR, 0.02), fx = frameRms(x, SR, 0.02);
  const peak = Math.max(...fc);
  let a = 0, b = 0;
  fc.forEach((v, i) => { if (v > peak * 0.02 && v < peak * 0.12) { a += fx[i] ** 2; b += v ** 2; } });
  return b ? 10 * Math.log10(a / b) : null;
}

function pitchDiff(clean, x) {
  const diffs = [];
  for (let s = 0; s + 4096 < clean.length; s += 9600) {
    const a = yin(clean.subarray(s, s + 4096), SR, { fmin: 80, fmax: 1500 });
    const b = yin(x.subarray(s, s + 4096), SR, { fmin: 80, fmax: 1500 });
    if (a && b && a.clarity > 0.85 && b.clarity > 0.85) diffs.push(Math.abs(1200 * Math.log2(b.freq / a.freq)));
  }
  diffs.sort((p, q) => p - q);
  return diffs.length ? diffs[Math.floor(diffs.length / 2)] : null;
}

const CASES = [
  { name: 'Violín (Bach, CC0) + zumbido 50 Hz + vibración + soplido', kind: 'violin', file: 'raw/real/Bach_Partita_2_Allemanda_18_04_2013.ogg', from: 4, dur: 20, noise: { hissDb: -52, humDb: -42, rumbleDb: -36 } },
  { name: 'Violín (Bach, CC0) con pausa añadida + soplido fuerte', kind: 'violin', file: 'raw/real/Bach_Partita_2_Allemanda_18_04_2013.ogg', from: 30, dur: 16, pause: 2, noise: { hissDb: -44 } },
  // Nota: la grabación de cantor de dominio público (YK_musaf...) se descartó como referencia: es un
  // registro antiguo dominado por ruido constante (-21 dBFS sin tono detectable), no una voz limpia.
  { name: 'Voz (canto gregoriano, CC BY-SA, solo prueba) + ventilador + zumbido', kind: 'voz', file: 'raw/real/Kyrie_XI_Orbis_Factor_sample.ogg', from: 0, dur: 9.9, noise: { hissDb: -54, fanDb: -44, humDb: -46 } },
  { name: 'Voz (canto gregoriano, CC BY-SA, solo prueba) + soplido', kind: 'voz', file: 'raw/real/Kyrie_XI_Orbis_Factor_sample.ogg', from: 0, dur: 9.9, pause: 1.5, noise: { hissDb: -46 } },
  { name: 'Piano (Chopin, dominio público) + soplido + ventilador', kind: 'piano', file: 'raw/real/Chopin_Nocturne_No._19_in_E_minor_Op._72_No._1_Luke_Faulkner_.flac', from: 0, dur: 24, noise: { hissDb: -52, fanDb: -48 } },
  { name: 'Piano (Chopin) final con pedal y resonancia + soplido', kind: 'piano', file: 'raw/real/Chopin_Nocturne_No._19_in_E_minor_Op._72_No._1_Luke_Faulkner_.flac', from: 255, dur: 17, noise: { hissDb: -50 } },
];

export function runQuality({ writeAudio = true } = {}) {
  const rows = [];
  const outDir = join(ROOT, 'docs', 'pruebas', 'audio');
  if (writeAudio) mkdirSync(outDir, { recursive: true });
  for (const [k, c] of CASES.entries()) {
    const f = join(ROOT, c.file);
    if (!existsSync(f)) { rows.push({ name: c.name, skipped: true }); continue; }
    let clean = decode(f, c.from, c.dur);
    if (c.pause) { // silencio real en medio para medir el ruido en pausas
      const p = Math.floor(c.pause * SR), mid = Math.floor(clean.length / 2);
      const x = new Float32Array(clean.length + p);
      x.set(clean.subarray(0, mid)); x.set(clean.subarray(mid), mid + p);
      for (let i = 0; i < 2400; i++) { x[mid - 2400 + i] *= 1 - i / 2400; }
      clean = x;
    }
    // la grabación ya tiene su propio ruido: lo tomamos como parte de la "señal"
    const k0 = 0.08 / (activeLoudness(clean, SR) || 1); // ~-22 dBFS, nivel típico de móvil
    clean = clean.map((v) => v * k0);
    const noise = makeNoise(clean.length, c.noise, k + 3);
    const noisy = clean.map((v, i) => v + noise[i]);
    const t0 = performance.now();
    const { y, report } = enhance(noisy, SR, c.kind);
    const ms = performance.now() - t0;
    const fid = c.kind === 'voz' ? enhance(noisy, SR, c.kind, { cleanOnly: true }).y : y;
    const dyn = (x) => { const fr = Array.from(frameRms(x, SR, 0.05)); const pk = Math.max(...fr); const a = fr.filter((v) => v > pk * 0.05).map((v) => db(v)); const m = a.reduce((s, v) => s + v, 0) / a.length; return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length); };
    const r = {
      dynIn: dyn(noisy), dynOut: dyn(y),
      name: c.name, kind: c.kind,
      snrIn: snr(clean, noisy), snrOut: snr(clean, fid),
      pauseIn: pauseNoise(clean, noisy), pauseOut: pauseNoise(clean, y),
      softIn: softKeep(clean, noisy), softOut: softKeep(clean, fid),
      loudDiff: db(activeLoudness(y, SR)) - db(activeLoudness(noisy, SR)),
      pitchCents: pitchDiff(clean, y),
      peak: y.reduce((m, v) => Math.max(m, Math.abs(v)), 0),
      ms, secs: clean.length / SR, steps: report.steps.join(', '),
    };
    rows.push(r);
    if (writeAudio) {
      writeFileSync(join(outDir, `${k + 1}_${c.kind}_con_ruido.wav`), Buffer.from(encodeWav([noisy], SR, 16)));
      writeFileSync(join(outDir, `${k + 1}_${c.kind}_mejorado.wav`), Buffer.from(encodeWav([y], SR, 16)));
    }
  }
  return rows;
}

if (process.argv[1] && process.argv[1].endsWith('enhance_quality.mjs')) {
  const rows = runQuality();
  const f = (v, d = 1) => (v === null || v === undefined ? '—' : v.toFixed(d));
  let md = '# Mejorar sonido · pruebas con grabaciones reales\n\n';
  md += `Generado: ${new Date().toISOString()} · \`node tests/quality/enhance_quality.mjs\`\n\n`;
  md += 'Cada grabación real se mezcla con ruido conocido (soplido, zumbido de 50 Hz, vibración grave o ventilador) y se trata con el preajuste de su pista. Se compara con la grabación sin ruido añadido.\n\nEn la voz, la SNR y las notas suaves se miden en la etapa de limpieza (antes del nivelador y la presencia, que cambian la forma de onda a propósito). «Variación de volumen» es la desviación típica del nivel en tramas con sonido: si baja, el volumen es más uniforme.\n\n';
  md += '| Caso | SNR antes → después (dB) | Ruido en pausas antes → después (dBFS) | Notas suaves/finales (dB, 0 = intactas) | Diferencia de volumen (dB) | Afinación (cents) | Variación de volumen (dB) | Pico | Tiempo |\n|---|---|---|---|---|---|---|---|---|\n';
  for (const r of rows) {
    if (r.skipped) { md += `| ${r.name} | falta el archivo | | | | | | | |\n`; continue; }
    md += `| ${r.name} | ${f(r.snrIn)} → **${f(r.snrOut)}** | ${f(r.pauseIn)} → **${f(r.pauseOut)}** | ${f(r.softIn)} → ${f(r.softOut)} | ${f(r.loudDiff)} | ${f(r.pitchCents, 2)} | ${f(r.dynIn)} → ${f(r.dynOut)} | ${f(r.peak, 2)} | ${(r.ms / 1000).toFixed(1)} s para ${r.secs.toFixed(0)} s |\n`;
  }
  md += '\nPasos aplicados:\n\n' + rows.filter((r) => !r.skipped).map((r) => `- ${r.name}: ${r.steps}`).join('\n') + '\n';
  md += '\nLos WAV para escuchar antes/después están en `docs/pruebas/audio/`.\n';
  mkdirSync(join(ROOT, 'docs', 'pruebas'), { recursive: true });
  writeFileSync(join(ROOT, 'docs', 'pruebas', 'calidad_mejorar_sonido.md'), md);
  console.log(md);
}

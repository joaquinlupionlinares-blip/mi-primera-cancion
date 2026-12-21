// Fondo de pantalla para la tablet, a juego con la app: degradado, dibujos de instrumentos,
// un pentagrama ondulado con notas de colores y Corchi. Dibujo original.
// Uso: node tools/make_wallpaper.mjs [ancho] [alto] [margen] [--nombre=<nombre>]   → entrega/fondo_tablet_<ancho>x<alto>[_giro][_nombre].png
// margen: zona que se recorta al girar la tablet (en una imagen cuadrada, (lado − lado corto de la pantalla) / 2).
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mascot } from '../app/js/app/art.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ARGS = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const NAME = (process.argv.find((a) => a.startsWith('--nombre=')) || '').slice(9).trim();
const W = Number(ARGS[0] || 2560), H = Number(ARGS[1] || 1600);
const portrait = H > W;
const SAFE = Number(ARGS[2] || 0); // lo importante queda dentro, se vea en vertical o en horizontal
const doodles = 'data:image/svg+xml;base64,' + Buffer.from(readFileSync(join(ROOT, 'app', 'img', 'fondo.svg'))).toString('base64');
const COLORS = ['#e53935', '#f57c00', '#d9a400', '#2e9d4a', '#0097a7', '#3f51b5', '#8e24aa'];
// posición en el pentagrama de clave de sol: 0 = primera línea (Mi), 1 = primer espacio (Fa)…
const NAMES = ['Mi', 'Fa', 'Sol', 'La', 'Si', 'Do', 'Re'];
const LETTER = [2, 3, 4, 5, 6, 0, 1]; // índice de color (Do=0 … Si=6)

// pentagrama ondulado que cruza la pantalla, con una escalita de notas de colores encima
const U = (Math.min(W, H) - 2 * SAFE) / 100; // unidad
const y0 = portrait ? H * 0.70 : H * 0.60;
const amp = U * 4.5;
const wave = (x, k) => y0 + k * U * 2.1 + Math.sin((x / W) * Math.PI * 2.2 + 0.6) * amp;
const lines = [0, 1, 2, 3, 4].map((k) => {
  let d = '';
  for (let x = -20; x <= W + 20; x += 10) d += `${x === -20 ? 'M' : 'L'}${x},${wave(x, k).toFixed(1)} `;
  return `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="${U * 0.32}" stroke-linecap="round"/>`;
}).join('');
const notes = Array.from({ length: 8 }, (_, i) => {
  const x = SAFE + (W - 2 * SAFE) * (0.1 + i * (portrait || SAFE ? 0.085 : 0.075));
  const step = i; // la escala Mi-Fa-Sol-La-Si-Do-Re-Mi en sus posiciones reales
  const y = wave(x, 4) - step * U * 1.05;
  const c = COLORS[LETTER[step % 7]];
  const down = step >= 4; // de la tercera línea hacia arriba, la plica va hacia abajo
  const r = U * 1.35;
  return `<g transform="rotate(-18 ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${r * 1.3}" ry="${r}" fill="${c}"/></g>
    <line x1="${down ? x - r * 1.15 : x + r * 1.15}" y1="${down ? y + r * 0.3 : y - r * 0.3}" x2="${down ? x - r * 1.15 : x + r * 1.15}" y2="${down ? y + U * 7.5 : y - U * 7.5}" stroke="${c}" stroke-width="${U * 0.42}" stroke-linecap="round"/>
    <text x="${x}" y="${Math.max(wave(x, 4) + U * 4.8, down ? y + U * 10.5 : 0)}" font-size="${U * 2.6}" font-weight="900" fill="#fff" text-anchor="middle" font-family="Segoe UI, Roboto, sans-serif" opacity=".95">${NAMES[step % 7]}</text>`;
}).join('');

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden}
  body{background:linear-gradient(${portrait ? 165 : 135}deg,#7a5cff 0%,#b15cff 38%,#ff7aa8 72%,#ffb37a 100%);position:relative}
  .doodles{position:absolute;inset:0;background:url(${doodles});background-size:${Math.round(U * 42)}px;opacity:.55;mix-blend-mode:screen}
  .glow{position:absolute;border-radius:50%;filter:blur(${U * 3}px);opacity:.45}
  svg.staff{position:absolute;inset:0}
  .corchi{position:absolute;right:${SAFE + (portrait ? U * 6 : U * 5)}px;bottom:${SAFE + (portrait ? U * 4 : U * 3)}px;filter:drop-shadow(0 ${U}px ${U * 2}px rgba(40,20,90,.35))}
  .title{position:absolute;left:${SAFE + U * 5}px;bottom:${SAFE + (portrait ? U * 5 : U * 4)}px;color:#fff;font:900 ${U * 4.2}px 'Segoe UI',Roboto,sans-serif;letter-spacing:.5px;text-shadow:0 ${U * 0.4}px ${U}px rgba(40,20,90,.35)}
  .kid{position:absolute;left:50%;top:${portrait ? H * 0.40 : H * 0.36}px;transform:translate(-50%,-50%) rotate(-3deg);background:rgba(255,255,255,.93);border-radius:${U * 8}px;padding:${U * 1.2}px ${U * 6}px ${U * 2}px;box-shadow:0 ${U}px ${U * 3}px rgba(60,20,120,.35),0 0 0 ${U * 0.8}px rgba(255,255,255,.45);white-space:nowrap}
  .kid span{display:inline-block;font:900 ${U * 13}px 'Segoe UI Black','Segoe UI',Roboto,sans-serif;line-height:1.05;text-shadow:0 ${U * 0.5}px 0 rgba(40,20,90,.18)}
  .kid i{position:absolute;font-style:normal;font-size:${U * 6}px}
  .title small{display:block;font-weight:700;font-size:${U * 2}px;opacity:.9;margin-top:${U * 0.5}px}
</style></head><body>
  <div class="glow" style="width:${U * 60}px;height:${U * 60}px;left:${-U * 10}px;top:${-U * 14}px;background:#fff;opacity:.28"></div>
  <div class="glow" style="width:${U * 46}px;height:${U * 46}px;right:${-U * 8}px;top:${H * 0.32}px;background:#ffd27a"></div>
  <div class="doodles"></div>
  <svg class="staff" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${lines}${notes}</svg>
  ${NAME ? `<div class="kid">${[...NAME].map((ch, i) => `<span style="color:${['#e53935', '#f57c00', '#c99a00', '#2e9d4a', '#0097a7', '#3f51b5', '#8e24aa'][i % 7]};transform:translateY(${i % 2 ? -U * 0.8 : U * 0.5}px) rotate(${i % 2 ? 4 : -4}deg)">${ch}</span>`).join('')}<i style="left:${-U * 3}px;top:${-U * 3}px">⭐</i><i style="right:${-U * 2.5}px;bottom:${-U * 2}px">🎷</i></div>` : ''}
  <div class="title">Mi Primera Canción<small>🎷 ¡A tocar!</small></div>
  <div class="corchi">${mascot(Math.round(U * (portrait ? 30 : 26)), 'fiesta')}</div>
</body></html>`;

mkdirSync(join(ROOT, 'entrega'), { recursive: true });
const out = join(ROOT, 'entrega', `fondo_tablet_${W}x${H}${SAFE ? '_giro' : ''}${NAME ? '_' + NAME.toLowerCase() : ''}.png`);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: W, height: H } });
await p.setContent(html);
await p.waitForTimeout(400);
await p.screenshot({ path: out });
await b.close();
console.log(out);

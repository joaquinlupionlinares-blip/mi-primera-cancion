// Iconos PNG a partir del SVG propio (usa el Chromium de Playwright).
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const svg = readFileSync(new URL('../app/icons/icon.svg', import.meta.url), 'utf8');
const b = await chromium.launch();
for (const s of [180, 192, 512]) {
  const p = await b.newPage({ viewport: { width: s, height: s } });
  await p.setContent(`<html><body style="margin:0">${svg.replace('<svg ', `<svg width="${s}" height="${s}" `)}</body></html>`);
  await p.screenshot({ path: new URL(`../app/icons/icon-${s}.png`, import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'), omitBackground: true });
}
await b.close();
console.log('iconos ok');

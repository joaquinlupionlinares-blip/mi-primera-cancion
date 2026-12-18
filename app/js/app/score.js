// Partitura en pantalla: la dibuja abcjs (MIT, en app/vendor) a partir del texto ABC de la pieza,
// marca la nota que suena, deja elegir una línea para repetirla y se adapta al ancho del móvil.
import { displayAbc } from '../music/abc.js';

let loading = null;
export function loadAbcjs() {
  if (window.ABCJS) return Promise.resolve(window.ABCJS);
  loading ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'vendor/abcjs-basic-min.js';
    s.onload = () => resolve(window.ABCJS);
    s.onerror = () => { loading = null; reject(new Error('No se ha podido cargar la partitura. ¿Hay conexión?')); };
    document.head.appendChild(s);
  });
  return loading;
}

/** Compases por línea según el ancho disponible y el tamaño elegido. */
export function barsPerLine(width, big) {
  if (big) return width < 520 ? 2 : 3;
  return width < 520 ? 3 : 4;
}

/**
 * Dibuja la partitura en `el`.
 * opts: { names, fingers, chords, big, selected: { start, end } | null, onLine(lineIndex) }
 * Devuelve { setPos(bar, beat), clear(), lines, bpl }.
 */
export async function mountScore(el, piece, parsed, opts = {}) {
  const ABCJS = await loadAbcjs();
  const bpl = barsPerLine(el.clientWidth || 360, opts.big);
  const text = displayAbc(piece, parsed, { names: opts.names, fingers: opts.fingers, chords: opts.chords, barsPerLine: bpl });
  const head = '%%annotationfont Helvetica 13\n%%gchordfont Helvetica 14\n%%stretchlast true\n';
  ABCJS.renderAbc(el, head + text, {
    add_classes: true,
    responsive: 'resize',
    staffwidth: bpl * 190,
    paddingtop: 4, paddingbottom: 4, paddingleft: 4, paddingright: 4,
    foregroundColor: '#2a2150',
  });
  const els = [...el.querySelectorAll('.abcjs-note, .abcjs-rest')];
  const lineOf = (node) => Number(((node.getAttribute('class') || '').match(/abcjs-l(\d+)/) || [])[1] ?? -1);
  const lines = Math.max(0, ...els.map(lineOf)) + 1;
  // nota (índice en el orden de partitura) por compás, para buscar rápido la que suena
  const byBar = parsed.bars.map(() => []);
  parsed.order.forEach((n, i) => byBar[n.bar]?.push(i));
  const ok = els.length === parsed.order.length;

  // líneas elegidas para repetir
  const svg = el.querySelector('svg');
  const staffs = [...el.querySelectorAll('.abcjs-staff')];
  const lineBox = (k) => {
    const st = staffs.filter((s) => lineOf(s) === k);
    if (!st.length) return null;
    const r = st.map((s) => s.getBoundingClientRect());
    return { top: Math.min(...r.map((x) => x.top)) - 30, bottom: Math.max(...r.map((x) => x.bottom)) + 36 };
  };
  if (opts.selected) {
    const first = Math.floor(opts.selected.start / bpl);
    el.querySelectorAll(`.abcjs-l${first}`).forEach((n) => n.classList.add('sel-line'));
    el.classList.add('has-sel');
  }
  if (opts.onLine && svg) {
    svg.addEventListener('click', (e) => {
      for (let k = 0; k < lines; k++) {
        const b = lineBox(k);
        if (b && e.clientY >= b.top && e.clientY <= b.bottom) { opts.onLine(k, bpl); return; }
      }
    });
  }

  let cur = -1;
  let curLine = -1;
  return {
    lines, bpl, ok,
    setPos(bar, beat) {
      if (!ok) return;
      const list = byBar[bar] || [];
      let idx = -1;
      for (const i of list) { const n = parsed.order[i]; if (n.t <= beat + 0.02) idx = i; }
      if (idx === cur) return;
      if (cur >= 0) els[cur].classList.remove('now');
      cur = idx;
      if (idx < 0) return;
      const node = els[idx];
      node.classList.add('now');
      const ln = lineOf(node);
      if (ln !== curLine) {
        curLine = ln;
        const r = node.getBoundingClientRect();
        const vh = window.innerHeight;
        // que la línea que suena quede a la vista, por encima de los botones fijos de abajo
        if (r.top < 70 || r.bottom > vh - 170) window.scrollBy({ top: r.top - vh * 0.3, behavior: 'smooth' });
      }
    },
    clear() { if (cur >= 0) els[cur].classList.remove('now'); cur = -1; curLine = -1; },
  };
}

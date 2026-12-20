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

/** Compases por línea según el ancho disponible y el tamaño elegido (en el atril, opts.bpl manda). */
export function barsPerLine(width, big) {
  if (big) return width < 520 ? 2 : 3;
  return width < 520 ? 3 : 4;
}

/** Un color por nota, como las campanas de colores de clase de música: Do rojo, Re naranja… */
const LETTER_OF_PC = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
/** Color por la letra de la nota escrita (Do♯ lleva el color de Do, Si♭ el de Si). */
export function noteColor(n) {
  const L = n?.tok?.letter;
  const idx = L ? 'CDEFGAB'.indexOf(L) : LETTER_OF_PC[((n.midi % 12) + 12) % 12];
  return ['#e53935', '#f57c00', '#d9a400', '#2e9d4a', '#0097a7', '#3f51b5', '#8e24aa'][idx];
}

/**
 * Dibuja la partitura en `el`.
 * opts: { names, fingers, chords, big, selected: { start, end } | null, onLine(lineIndex) }
 * Devuelve { setPos(bar, beat), clear(), lines, bpl }.
 */
export async function mountScore(el, piece, parsed, opts = {}) {
  const ABCJS = await loadAbcjs();
  const bpl = opts.bpl || barsPerLine(el.clientWidth || 360, opts.big);
  const text = displayAbc(piece, parsed, { names: opts.names, fingers: opts.fingers, chords: opts.chords, barsPerLine: bpl });
  // con tablatura, más aire entre líneas: si no, los acordes de una línea pisan la tablatura de la anterior
  const head = '%%annotationfont Helvetica 13\n%%gchordfont Helvetica 14\n%%stretchlast true\n' + (opts.tab ? '%%staffsep 90\n' : '');
  ABCJS.renderAbc(el, head + text, {
    add_classes: true,
    responsive: 'resize',
    staffwidth: bpl * (opts.barWidth || 190),
    paddingtop: 4, paddingbottom: 4, paddingleft: 4, paddingright: 4,
    foregroundColor: '#2a2150',
    // guitarra: tablatura debajo (cuerda y traste de cada nota escrita, en la posición más baja)
    ...(opts.tab ? { tablature: [{ instrument: 'guitar', label: '', tuning: ['E,', 'A,', 'D', 'G', 'B', 'e'], highestNote: "a'", capo: 0 }] } : {}),
  });
  if (opts.tab) el.classList.add('with-tab');
  const els = [...el.querySelectorAll('.abcjs-note, .abcjs-rest')].filter((n) => !n.classList.contains('abcjs-tabNumber'));
  const lineOf = (node) => Number(((node.getAttribute('class') || '').match(/abcjs-l(\d+)/) || [])[1] ?? -1);
  const lines = Math.max(0, ...els.map(lineOf)) + 1;
  // nota (índice en el orden de partitura) por compás, para buscar rápido la que suena
  const byBar = parsed.bars.map(() => []);
  parsed.order.forEach((n, i) => byBar[n.bar]?.push(i));
  const ok = els.length === parsed.order.length;

  // colores por nota: la cabeza y su nombre debajo
  if (opts.colors && ok) {
    el.classList.add('colored');
    els.forEach((node, i) => { const n = parsed.order[i]; if (!n.rest) node.style.setProperty('--nc', noteColor(n)); });
    const named = parsed.order.filter((n) => !n.rest && !n.tiedFrom);
    const ann = [...el.querySelectorAll('.abcjs-annotation')];
    if (opts.names && ann.length === named.length) ann.forEach((a, k) => { a.style.fill = noteColor(named[k]); a.classList.add('nname'); });
    // los números de la tablatura, del color de su nota
    const tabs = [...el.querySelectorAll('.abcjs-tabNumber')];
    const played = parsed.order.filter((n) => !n.rest);
    if (tabs.length === played.length) tabs.forEach((t, k) => { t.style.fill = noteColor(played[k]); t.classList.add('tname'); });
  }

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
  // en el atril: la línea que suena se coloca arriba del marco y se ve la siguiente debajo
  const scrollToLine = (ln) => {
    const sc = opts.scrollEl;
    if (!sc) return;
    // el borde de arriba lo marca lo más alto de esa línea (notas agudas con rayitas incluidas)
    const parts = [...el.querySelectorAll(`.abcjs-l${ln}`)].map((n) => n.getBoundingClientRect()).filter((r) => r.height > 0);
    if (!parts.length) return;
    const top = Math.min(...parts.map((r) => r.top)) - sc.getBoundingClientRect().top + sc.scrollTop - 14;
    sc.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };
  // burbuja detrás de la nota que toca (se ve de lejos, con la tablet en el atril)
  let bub = null;
  const bubble = (node) => {
    if (!opts.bubble || !svg) return;
    if (!node) { bub?.remove(); bub = null; return; }
    const bb = node.getBBox();
    if (!bub) { bub = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); bub.setAttribute('class', 'now-bubble'); bub.setAttribute('rx', '9'); }
    const pad = 6;
    bub.setAttribute('x', bb.x - pad); bub.setAttribute('y', bb.y - pad);
    bub.setAttribute('width', bb.width + pad * 2); bub.setAttribute('height', bb.height + pad * 2);
    node.parentNode.insertBefore(bub, node);
  };
  return {
    lines, bpl, ok,
    get index() { return cur; },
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
        if (opts.scrollEl) scrollToLine(ln);
        else if (r.top < 70 || r.bottom > vh - 170) window.scrollBy({ top: r.top - vh * 0.3, behavior: 'smooth' });
      }
      bubble(node);
    },
    /** Marca la nota i (orden de la partitura) como la que toca ahora; la siguiente, más suave. */
    setIndex(i) {
      if (!ok || i === cur) return;
      if (cur >= 0) els[cur].classList.remove('now');
      el.querySelectorAll('.abcjs-note.next').forEach((n) => n.classList.remove('next'));
      cur = i;
      if (i < 0 || i >= els.length) { bubble(null); return; }
      const node = els[i];
      node.classList.add('now');
      const nx = parsed.order.findIndex((n, k) => k > i && !n.rest && !n.tiedFrom);
      if (nx > 0) els[nx].classList.add('next');
      const ln = lineOf(node);
      if (ln !== curLine) { curLine = ln; if (opts.scrollEl) scrollToLine(ln); }
      bubble(node);
    },
    /** Añade una clase a la nota i (p. ej. 'done' cuando la ha tocado bien). */
    mark(i, cls) { if (ok && els[i]) els[i].classList.add(cls); },
    clearMarks() { el.querySelectorAll('.done, .miss, .next').forEach((n) => n.classList.remove('done', 'miss', 'next')); },
    clear() { if (cur >= 0) els[cur].classList.remove('now'); cur = -1; curLine = -1; bubble(null); if (opts.scrollEl) opts.scrollEl.scrollTo({ top: 0 }); },
  };
}

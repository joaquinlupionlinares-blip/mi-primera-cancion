// Piano táctil: multitoque, notas recomendadas iluminadas y grabación de lo que se toca.
import { NOTE_NAMES } from '../music/theory.js';

const WHITE = [0, 2, 4, 5, 7, 9, 11];

export function keyboardHtml(lo) {
  return `<div class="kb-wrap"><div class="kb" id="kb" data-lo="${lo}"></div>
    <div class="kb-tools"><button class="btn small quiet" data-act="kb-down">◀ Más grave</button><button class="btn small quiet" data-act="kb-hints" id="kb-hints-btn">💡 Notas que encajan</button><button class="btn small quiet" data-act="kb-up">Más agudo ▶</button></div></div>`;
}

/**
 * Monta el teclado en #kb. lo = MIDI de la primera tecla blanca (un Do).
 * @returns { setHints(pcs:Set), destroy() }
 */
export function mountKeyboard(el, lo, { onDown, onUp }) {
  const whites = [];
  for (let m = lo; whites.length < 10; m++) if (WHITE.includes(m % 12)) whites.push(m);
  el.innerHTML = '';
  const keyEls = new Map();
  whites.forEach((m) => {
    const k = document.createElement('div');
    k.className = 'w';
    k.dataset.m = m;
    k.textContent = NOTE_NAMES[m % 12];
    el.appendChild(k);
    keyEls.set(m, k);
  });
  const wpct = 100 / whites.length;
  whites.forEach((m, i) => {
    if (i === whites.length - 1) return;
    if (whites[i + 1] - m === 2) {
      const b = document.createElement('div');
      b.className = 'b';
      b.dataset.m = m + 1;
      b.textContent = NOTE_NAMES[(m + 1) % 12];
      b.style.left = `calc(${(i + 1) * wpct}% - ${wpct * 0.3}%)`;
      b.style.width = `${wpct * 0.6}%`;
      el.appendChild(b);
      keyEls.set(m + 1, b);
    }
  });
  const active = new Map(); // pointerId -> midi
  const keyAt = (x, y) => {
    const hit = document.elementFromPoint(x, y);
    return hit && hit.dataset && hit.dataset.m && el.contains(hit) ? Number(hit.dataset.m) : null;
  };
  const press = (id, m, vel) => {
    if (m === null) return;
    active.set(id, m);
    keyEls.get(m)?.classList.add('down');
    onDown(m, vel);
  };
  const release = (id) => {
    const m = active.get(id);
    if (m === undefined) return;
    active.delete(id);
    if (![...active.values()].includes(m)) keyEls.get(m)?.classList.remove('down');
    onUp(m);
  };
  const down = (e) => {
    e.preventDefault();
    const m = keyAt(e.clientX, e.clientY);
    // más fuerte cuanto más abajo se toca la tecla
    const r = e.target.getBoundingClientRect();
    const vel = Math.max(0.35, Math.min(0.95, 0.4 + 0.55 * ((e.clientY - r.top) / (r.height || 1))));
    el.setPointerCapture?.(e.pointerId);
    press(e.pointerId, m, vel);
  };
  const move = (e) => {
    if (!active.has(e.pointerId)) return;
    const m = keyAt(e.clientX, e.clientY);
    if (m !== null && m !== active.get(e.pointerId)) { release(e.pointerId); press(e.pointerId, m, 0.6); }
  };
  const up = (e) => release(e.pointerId);
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  return {
    setHints(pcs) {
      for (const [m, k] of keyEls) k.classList.toggle('hint', !!pcs && pcs.has(m % 12));
    },
    destroy() { for (const id of [...active.keys()]) release(id); el.innerHTML = ''; },
  };
}

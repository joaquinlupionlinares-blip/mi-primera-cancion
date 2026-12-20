// Utilidades de interfaz: escape, avisos y ventanas.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let toastTimer = null;
/** Quita el aviso visible (al cambiar de pantalla, para que no aparezca fuera de contexto). */
export function clearToast() { const t = document.getElementById('toast'); if (!t) return; clearTimeout(toastTimer); t.classList.remove('show'); t.textContent = ''; }
/** En una tablet la app habla de «la tablet» en vez de «el móvil». */
export const IS_TABLET = typeof screen !== 'undefined' && Math.min(screen.width, screen.height) >= 600;
const DEV_SWAP = [['el móvil quieto', 'la tablet quieta'], ['Piano en el móvil', 'Piano en la tablet'], ['En el móvil', 'En la tablet'], ['Este móvil', 'Esta tablet'], ['este móvil', 'esta tablet'], ['del móvil', 'de la tablet'], ['el móvil', 'la tablet']];
export function devText(t) {
  if (!IS_TABLET || typeof t !== 'string' || !t.includes('móvil')) return t;
  for (const [a, b] of DEV_SWAP) t = t.split(a).join(b);
  return t;
}
export function toast(msg, ms = 2600) {
  const t = document.getElementById('toast');
  t.textContent = devText(msg);
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

/** Abre una ventana inferior. `html` puede llevar botones con data-act. Devuelve { el, close }. */
export function modal(html, { onClose, dismissable = true } = {}) {
  const root = document.getElementById('modal-root');
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${devText(html)}</div>`;
  root.appendChild(bg);
  const close = () => { if (!bg.isConnected) return; bg.remove(); onClose?.(); };
  if (dismissable) bg.addEventListener('click', (e) => { if (e.target === bg) close(); });
  return { el: bg.querySelector('.modal'), close };
}

export function closeAllModals() {
  document.getElementById('modal-root').innerHTML = '';
}

/** Pregunta sí/no con botones grandes. */
export function confirmBox({ icon = '❓', title, text = '', yes = 'Sí', no = 'No', danger = false }) {
  return new Promise((resolve) => {
    const m = modal(`<div class="big-ico">${icon}</div><h2 class="center">${esc(title)}</h2><p class="center sub">${esc(text)}</p>
      <div class="stack" style="margin-top:16px"><button class="btn ${danger ? 'rec' : 'primary'}" data-y>${esc(yes)}</button><button class="btn quiet" data-n>${esc(no)}</button></div>`, { onClose: () => resolve(false) });
    m.el.querySelector('[data-y]').onclick = () => { resolve(true); m.close(); };
    m.el.querySelector('[data-n]').onclick = () => { resolve(false); m.close(); };
  });
}

export function askText({ title, value = '', placeholder = '', ok = 'Guardar', icon = '✏️' }) {
  return new Promise((resolve) => {
    const m = modal(`<div class="big-ico">${icon}</div><h2 class="center">${esc(title)}</h2>
      <input class="textin" maxlength="40" value="${esc(value)}" placeholder="${esc(placeholder)}" aria-label="${esc(title)}">
      <div class="stack" style="margin-top:14px"><button class="btn primary" data-ok>${esc(ok)}</button><button class="btn quiet" data-no>Cancelar</button></div>`, { onClose: () => resolve(null) });
    const inp = m.el.querySelector('input');
    setTimeout(() => { inp.focus(); inp.select(); }, 50);
    const done = () => { const v = inp.value.trim(); resolve(v || null); m.close(); };
    m.el.querySelector('[data-ok]').onclick = done;
    inp.onkeydown = (e) => { if (e.key === 'Enter') done(); };
    m.el.querySelector('[data-no]').onclick = () => { resolve(null); m.close(); };
  });
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

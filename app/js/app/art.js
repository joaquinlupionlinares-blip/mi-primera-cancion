// Dibujos de la app: «Corchi», una corchea con cara que acompaña a la niña. Dibujo original en SVG.
// mood: 'hola' (normal), 'feliz' (ojos cerrados de alegría), 'fiesta' (con estrellas alrededor), 'escucha' (con una oreja de notas).

export function mascot(size = 120, mood = 'hola') {
  const happy = mood === 'feliz' || mood === 'fiesta';
  const eyes = happy
    ? '<path d="M31 93 Q 37 86 43 93" /><path d="M53 87 Q 59 80 65 87" />'
    : `<ellipse cx="37" cy="92" rx="6.5" ry="7.5" fill="#fff" stroke="none"/><ellipse cx="59" cy="86" rx="6.5" ry="7.5" fill="#fff" stroke="none"/>
       <circle cx="38.5" cy="93.5" r="3.6" fill="#2a2150" stroke="none"/><circle cx="60.5" cy="87.5" r="3.6" fill="#2a2150" stroke="none"/>
       <circle cx="39.8" cy="92" r="1.2" fill="#fff" stroke="none"/><circle cx="61.8" cy="86" r="1.2" fill="#fff" stroke="none"/>`;
  const extra = mood === 'fiesta'
    ? `<g class="m-stars"><path d="M14 30 l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffc83d"/><path d="M110 92 l2.4 5.6 5.6.8-4 4 1 5.6-5-2.6-5 2.6 1-5.6-4-4 5.6-.8z" fill="#ff7aa2"/><path d="M8 110 l2 4.6 4.6.6-3.3 3.2.8 4.6-4.1-2.1-4.1 2.1.8-4.6-3.3-3.2 4.6-.6z" fill="#5ad1b4"/></g>`
    : mood === 'escucha'
      ? '<g fill="none" stroke="#9b5cff" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M96 70 q8 8 0 16"/><path d="M104 64 q14 14 0 28"/></g>'
      : '';
  return `<svg class="mascot m-${mood}" width="${size}" height="${Math.round(size * 140 / 124)}" viewBox="0 0 124 140" aria-hidden="true">
    <defs><linearGradient id="mg-${mood}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b6bff"/><stop offset="1" stop-color="#5a3df0"/></linearGradient></defs>
    ${extra}
    <path d="M74 20 Q 102 28 110 48 Q 114 62 104 74 Q 104 56 78 48 Z" fill="#ff7aa2"/>
    <rect x="70" y="16" width="10" height="80" rx="5" fill="url(#mg-${mood})"/>
    <ellipse cx="48" cy="96" rx="36" ry="28" transform="rotate(-18 48 96)" fill="url(#mg-${mood})"/>
    <ellipse cx="36" cy="80" rx="12" ry="6" transform="rotate(-18 36 80)" fill="#fff" opacity=".18"/>
    <g fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round">${eyes}
      <path d="${happy ? 'M36 104 Q 50 120 66 98' : 'M38 106 Q 50 116 63 101'}"/></g>
    <circle cx="27" cy="104" r="5" fill="#ff9ab8" opacity=".75"/><circle cx="70" cy="93" r="5" fill="#ff9ab8" opacity=".75"/>
  </svg>`;
}

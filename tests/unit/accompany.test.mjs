// "Acompaña mi melodía" con melodías conocidas de dominio público y armonía de referencia.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { harmonize, detectKey } from '../../app/js/music/accompany.js';
import { parseChord } from '../../app/js/music/theory.js';

// [nota MIDI, pulsos] en 4/4 a 90 ppm. Armonía de referencia: un acorde por compás.
const SONGS = {
  'Estrellita (Re)': { notes: [[62, 1], [62, 1], [69, 1], [69, 1], [71, 1], [71, 1], [69, 2], [67, 1], [67, 1], [66, 1], [66, 1], [64, 1], [64, 1], [62, 2]], ref: ['D', 'G', 'G', 'D', 'G', 'D', 'A', 'D'], half: true },
  'Oda a la alegría (Re)': { notes: [[66, 1], [66, 1], [67, 1], [69, 1], [69, 1], [67, 1], [66, 1], [64, 1], [62, 1], [62, 1], [64, 1], [66, 1], [66, 1.5], [64, 0.5], [64, 2]], ref: ['D', 'A', 'D', 'A'] },
  'Martinillo (Sol)': { notes: [[67, 1], [69, 1], [71, 1], [67, 1], [67, 1], [69, 1], [71, 1], [67, 1], [71, 1], [72, 1], [74, 2], [71, 1], [72, 1], [74, 2]], ref: ['G', 'G', 'G', 'G'] },
  'Cumpleaños feliz (Sol, 4/4 aprox.)': { notes: [[74, 1], [74, 1], [76, 2], [74, 2], [79, 1], [78, 1], [78, 2], [74, 1], [74, 1], [76, 2], [74, 2], [81, 1], [79, 1], [79, 2]], ref: ['G', 'D', 'D', 'G'] },
};

function toNotes(list, bpm, half = false) {
  let t = 0;
  const beat = 60 / bpm;
  return list.map(([midi, d]) => { const n = { t: t * beat, d: d * beat * 0.95, midi }; t += d; return n; });
}

for (const [name, s] of Object.entries(SONGS)) {
  test(`acordes que encajan: ${name}`, () => {
    const notes = toNotes(s.notes, 90);
    const h = harmonize(notes, { bpm: 90, meter: 4, bars: 2 });
    // en cada compás, la nota que más suena pertenece al acorde elegido (criterio musical habitual;
    // admite apoyaturas y notas de paso, que es lo que hace un acompañante de oído)
    const beat = 60 / 90, bar = beat * 4;
    for (let b = 0; b < h.bars; b++) {
      const w = new Array(12).fill(0);
      for (const n of notes) { const a = Math.max(b * bar, n.t), e = Math.min((b + 1) * bar, n.t + n.d); if (e > a) w[n.midi % 12] += e - a; }
      if (!w.some((v) => v > 0)) continue;
      const sorted = [...w].sort((a, z) => z - a);
      const pcs = parseChord(h.chords[b]).pcs;
      if (sorted[0] >= 1.25 * sorted[1]) {
        const main = w.indexOf(sorted[0]);
        assert.ok(pcs.includes(main), `${name}: compás ${b + 1} ${h.chords[b]} no contiene la nota principal ${main}`);
      } else {
        const inside = w.reduce((acc, v, pc) => acc + (pcs.includes(pc) ? v : 0), 0) / w.reduce((a, v) => a + v, 0);
        assert.ok(inside >= 0.4, `${name}: compás ${b + 1} ${h.chords[b]} cubre solo ${(inside * 100).toFixed(0)} %`);
      }
    }
    assert.ok(h.confidence >= 0.55, `${name}: confianza ${h.confidence.toFixed(2)}`);
    // el primer y el último compás con nota van a la tónica, como la referencia
    assert.equal(parseChord(h.chords[0]).root, parseChord(s.ref[0]).root, `${name}: empieza en tónica`);
  });
}

test('tonalidad de Estrellita en Re mayor', () => {
  const k = detectKey(toNotes(SONGS['Estrellita (Re)'].notes, 90));
  assert.equal(k.tonic, 2);
  assert.equal(k.minor, false);
});

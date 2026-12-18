// Métricas de acierto de «Sacar la partitura» (las usan transcribe_quality.mjs y los barridos de ajuste).

/** Melodía en segundos: fracción de notas reales encontradas (inicio ±100 ms, misma nota o misma nota en otra octava). */
export function melodyScore(truth, mel) {
  let exact = 0, pc = 0;
  for (const t of truth) {
    const near = mel.filter((n) => Math.abs(n.s - t.s) < 0.1);
    if (near.some((n) => n.m === t.m)) exact++;
    if (near.some((n) => (n.m - t.m) % 12 === 0)) pc++;
  }
  const used = mel.filter((n) => truth.some((t) => Math.abs(n.s - t.s) < 0.1 && (n.m - t.m) % 12 === 0)).length;
  return { recall: exact / truth.length, recallPc: pc / truth.length, precisionPc: mel.length ? used / mel.length : 0 };
}

/** Partitura final contra la real: mejor desplazamiento en corcheas; nota correcta = mismo sitio y mismo nombre de nota. */
export function scoreScore(truth, res, bpmTrue) {
  const ratio = res.bpm / bpmTrue;
  const scale = Math.abs(ratio - 2) < 0.12 ? 2 : Math.abs(ratio - 0.5) < 0.06 ? 0.5 : 1;
  const tb = truth.map((t) => ({ b: t.b * scale, pc: ((t.m % 12) + 12) % 12 }));
  const out = [];
  let acc = 0;
  for (const n of res.notes) { if (n.midi !== null) out[out.length] = { b: acc, pc: (((n.midi - res.shift) % 12) + 12) % 12 }; acc += n.d; }
  let best = { f1: 0, off: 0 };
  for (let off = -32; off <= 32; off += 0.5) {
    let hit = 0;
    const set = new Map(out.map((o) => [o.b + off, o.pc]));
    for (const t of tb) if (set.get(t.b) === t.pc) hit++;
    const p = out.length ? hit / out.length : 0, r = hit / tb.length;
    const f1 = p + r ? (2 * p * r) / (p + r) : 0;
    if (f1 > best.f1) best = { f1, off, p, r };
  }
  return { ...best, scale };
}


// WAV PCM: lo abren todos los móviles (Android e iPhone) sin apps extra.

/** @param {Float32Array[]} channels  @returns {ArrayBuffer} */
export function encodeWav(channels, sampleRate, bits = 16) {
  const nc = channels.length;
  const len = channels[0].length;
  const bps = bits / 8;
  const dataLen = len * nc * bps;
  const buf = new ArrayBuffer(44 + dataLen);
  const v = new DataView(buf);
  const str = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + dataLen, true); str(8, 'WAVE');
  str(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, nc, true);
  v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate * nc * bps, true); v.setUint16(32, nc * bps, true); v.setUint16(34, bits, true);
  str(36, 'data'); v.setUint32(40, dataLen, true);
  let o = 44;
  // tramado TPDF suave para 16 bits
  let seed = 22222;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296);
  for (let i = 0; i < len; i++) {
    for (let c = 0; c < nc; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][i]));
      if (bits === 16) {
        const d = (rnd() - rnd()) / 32768;
        v.setInt16(o, Math.max(-32768, Math.min(32767, Math.round((s + d) * 32767))), true); o += 2;
      } else { v.setInt32(o, Math.round(s * 2147483647), true); o += 4; }
    }
  }
  return buf;
}

/** Lee un WAV PCM 16/24/32 o float32. Devuelve { sampleRate, channels: Float32Array[] }. */
export function decodeWav(arrayBuffer) {
  const v = new DataView(arrayBuffer);
  const tag = (o) => String.fromCharCode(v.getUint8(o), v.getUint8(o + 1), v.getUint8(o + 2), v.getUint8(o + 3));
  if (tag(0) !== 'RIFF' || tag(8) !== 'WAVE') throw new Error('No es un WAV');
  let o = 12, fmt = null;
  while (o + 8 <= v.byteLength) {
    const id = tag(o), size = v.getUint32(o + 4, true);
    if (id === 'fmt ') fmt = { format: v.getUint16(o + 8, true), nc: v.getUint16(o + 10, true), sr: v.getUint32(o + 12, true), bits: v.getUint16(o + 22, true) };
    if (id === 'data' && fmt) {
      const bps = fmt.bits / 8, n = Math.floor(size / (bps * fmt.nc));
      const ch = Array.from({ length: fmt.nc }, () => new Float32Array(n));
      let p = o + 8;
      for (let i = 0; i < n; i++) for (let c = 0; c < fmt.nc; c++) {
        let s;
        if (fmt.format === 3) s = v.getFloat32(p, true);
        else if (fmt.bits === 16) s = v.getInt16(p, true) / 32768;
        else if (fmt.bits === 24) { const b = v.getUint8(p) | (v.getUint8(p + 1) << 8) | (v.getInt8(p + 2) << 16); s = b / 8388608; }
        else s = v.getInt32(p, true) / 2147483648;
        ch[c][i] = s; p += bps;
      }
      return { sampleRate: fmt.sr, channels: ch };
    }
    o += 8 + size + (size & 1);
  }
  throw new Error('WAV sin datos');
}

// Captura muestras del micrófono con su posición exacta en el reloj del AudioContext.
class CaptureProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.on = false;
    this.buf = new Float32Array(4096);
    this.fill = 0;
    this.startFrame = 0;
    this.port.onmessage = (e) => {
      if (e.data === 'start') { this.on = true; this.fill = 0; }
      if (e.data === 'stop') { this.flush(); this.on = false; this.port.postMessage({ done: true }); }
    };
  }
  flush() {
    if (this.fill > 0) {
      this.port.postMessage({ frame: this.startFrame, data: this.buf.slice(0, this.fill) });
      this.fill = 0;
    }
  }
  process(inputs) {
    const ch = inputs[0] && inputs[0][0];
    if (this.on && ch) {
      if (this.fill === 0) this.startFrame = currentFrame;
      this.buf.set(ch, this.fill);
      this.fill += ch.length;
      if (this.fill + ch.length > this.buf.length) this.flush();
    }
    return true;
  }
}
registerProcessor('capture', CaptureProcessor);

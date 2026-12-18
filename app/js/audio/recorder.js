// Micrófono: permisos, ajustes reales del navegador, captura con marca de tiempo y medidor.

export class Recorder {
  constructor(ctx) {
    this.ctx = ctx;
    this.stream = null;
    this.node = null;
    this.chunks = [];
    this.settings = null;
  }

  static async permissionState() {
    try {
      const p = await navigator.permissions.query({ name: 'microphone' });
      return p.state; // granted | denied | prompt
    } catch { return 'unknown'; }
  }

  /** Pide el micrófono sin procesado de voz (cancelación de eco, supresión de ruido, control de ganancia). */
  async open(testStream) {
    if (this.stream) return this.report;
    if (testStream) this.stream = testStream;
    else {
      if (!navigator.mediaDevices?.getUserMedia) {
        const e = new Error('Este navegador no permite usar el micrófono aquí.');
        e.code = 'unsupported';
        throw e;
      }
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 },
        });
      } catch (err) {
        const e = new Error(err.message);
        e.code = err.name === 'NotAllowedError' || err.name === 'SecurityError' ? 'denied' : err.name === 'NotFoundError' ? 'nomic' : 'other';
        throw e;
      }
    }
    const track = this.stream.getAudioTracks()[0];
    this.track = track;
    const settings = track.getSettings ? track.getSettings() : {};
    let caps = {};
    try { caps = track.getCapabilities ? track.getCapabilities() : {}; } catch { /* Safari */ }
    this.report = {
      label: track.label || '',
      echoCancellation: settings.echoCancellation,
      noiseSuppression: settings.noiseSuppression,
      autoGainControl: settings.autoGainControl,
      sampleRate: settings.sampleRate,
      channelCount: settings.channelCount,
      latency: settings.latency,
      canDisable: {
        echoCancellation: caps.echoCancellation ? caps.echoCancellation.includes(false) : undefined,
        noiseSuppression: caps.noiseSuppression ? caps.noiseSuppression.includes(false) : undefined,
        autoGainControl: caps.autoGainControl ? caps.autoGainControl.includes(false) : undefined,
      },
      contextRate: this.ctx.sampleRate,
      outputLatency: this.ctx.outputLatency,
      baseLatency: this.ctx.baseLatency,
    };
    track.addEventListener('ended', () => { this.interrupted = true; });
    this.source = this.ctx.createMediaStreamSource(this.stream);
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    this.source.connect(this.analyser);
    if (this.ctx.audioWorklet) {
      await this.ctx.audioWorklet.addModule(new URL('./capture-worklet.js', import.meta.url));
      this.node = new AudioWorkletNode(this.ctx, 'capture', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' });
      this.node.port.onmessage = (e) => {
        if (e.data.data) this.chunks.push(e.data);
        if (e.data.done && this.onDone) this.onDone();
      };
    } else {
      // Respaldo para navegadores sin AudioWorklet
      this.node = this.ctx.createScriptProcessor(4096, 1, 1);
      this.node.onaudioprocess = (e) => {
        if (!this.capturing) return;
        const frame = Math.round((e.playbackTime ?? this.ctx.currentTime) * this.ctx.sampleRate);
        this.chunks.push({ frame, data: new Float32Array(e.inputBuffer.getChannelData(0)) });
      };
    }
    const sink = this.ctx.createGain();
    sink.gain.value = 0;
    this.source.connect(this.node).connect(sink).connect(this.ctx.destination);
    return this.report;
  }

  /** Nivel instantáneo (0-1) y si hay recorte. */
  level() {
    if (!this.analyser) return { rms: 0, peak: 0 };
    const b = new Float32Array(this.analyser.fftSize);
    this.analyser.getFloatTimeDomainData(b);
    let s = 0, p = 0;
    for (const x of b) { s += x * x; p = Math.max(p, Math.abs(x)); }
    return { rms: Math.sqrt(s / b.length), peak: p, buf: b };
  }

  start() {
    this.chunks = [];
    this.interrupted = false;
    this.capturing = true;
    if (this.node.port) this.node.port.postMessage('start');
  }

  /** Para y devuelve { data, startTime } con startTime en el reloj del AudioContext. */
  stop() {
    this.capturing = false;
    return new Promise((resolve) => {
      const finish = () => {
        const chunks = this.chunks;
        this.chunks = [];
        if (!chunks.length) return resolve({ data: new Float32Array(0), startTime: this.ctx.currentTime, sampleRate: this.ctx.sampleRate });
        const first = chunks[0].frame;
        const last = chunks[chunks.length - 1];
        const len = last.frame - first + last.data.length;
        const data = new Float32Array(len);
        for (const c of chunks) data.set(c.data, c.frame - first);
        resolve({ data, startTime: first / this.ctx.sampleRate, sampleRate: this.ctx.sampleRate });
      };
      if (this.node.port) { this.onDone = () => { this.onDone = null; finish(); }; this.node.port.postMessage('stop'); setTimeout(() => this.onDone && this.onDone(), 500); }
      else finish();
    });
  }

  /** Latencia de ida y vuelta estimada (salida + entrada) en segundos. */
  estimatedLatency() {
    const out = (this.ctx.outputLatency || 0) + (this.ctx.baseLatency || 0);
    const inp = this.report?.latency ?? 0.01;
    return out + inp;
  }

  close() {
    try { this.source?.disconnect(); this.node?.disconnect(); } catch { /* nada */ }
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    this.node = null;
  }
}

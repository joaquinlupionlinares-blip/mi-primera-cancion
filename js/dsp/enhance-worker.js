import { enhance } from './enhance.js';

self.onmessage = (e) => {
  const { id, data, sr, kind } = e.data;
  try {
    const { y, report } = enhance(data, sr, kind);
    self.postMessage({ id, y, report }, [y.buffer]);
  } catch (err) {
    self.postMessage({ id, error: String(err && err.message || err) });
  }
};

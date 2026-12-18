// Solo lo que Basic Pitch usa de TensorFlow.js: núcleo, cargador de modelos y dos motores.
export * from '@tensorflow/tfjs-core';
export * from '@tensorflow/tfjs-converter';
import '@tensorflow/tfjs-backend-webgl';
import '@tensorflow/tfjs-backend-cpu';
// Métodos encadenados (tensor.slice, tensor.array…) que Basic Pitch usa.
import '@tensorflow/tfjs-core/dist/public/chained_ops/register_all_chained_ops.js';

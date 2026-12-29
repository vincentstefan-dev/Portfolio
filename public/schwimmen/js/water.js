// Picks the water: a live drawing, or a drifting sheet of mosaic in the light scene.
import { isLite, onLite } from './quality.js';
import { stop } from './clock.js';

export function startWater() {
  const pool = document.querySelector('.hero-water');
  let canvas = null;
  const still = () => {
    if (canvas) { stop(canvas); canvas.remove(); canvas = null; }
    const sheet = document.createElement('div');
    sheet.className = 'still-pool';
    pool.prepend(sheet);
  };
  if (isLite()) { still(); return; }
  onLite(still);
  const mosaic = new Image();
  mosaic.src = 'img/mosaic.webp';
  Promise.all([import('./pool.js'), mosaic.decode()]).then(([{ drawPool }]) => {
    if (isLite()) return;
    canvas = document.createElement('canvas');
    pool.prepend(canvas);
    if (!drawPool(canvas, mosaic)) still();
  }).catch(still);
}

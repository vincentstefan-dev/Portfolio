// Picks the water: a live drawing, or one small drifting picture in the light scene.
import { isLite, onLite } from './quality.js';
import { stop } from './clock.js';

export function startWater() {
  const pool = document.querySelector('.hero-water');
  let canvas = null;
  const still = () => {
    if (canvas) { stop(canvas); canvas.remove(); canvas = null; }
    const picture = new Image();
    picture.alt = '';
    picture.decoding = 'async';
    picture.src = 'img/water-640.webp';
    pool.prepend(picture);
  };
  if (isLite()) { still(); return; }
  onLite(still);
  import('./ripples.js').then(({ drawRipples }) => {
    if (isLite()) return;
    canvas = document.createElement('canvas');
    pool.prepend(canvas);
    if (!drawRipples(canvas)) still();
  }).catch(still);
}

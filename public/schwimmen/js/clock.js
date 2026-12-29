// One clock for everything drawn by script: 30 frames a second, 15 in the light scene.
// It sleeps completely when paused, hidden, or when nothing it draws is on screen.
import { isLite, reportFrame } from './quality.js';

const jobs = new Map();
let count = 0, elapsed = 0, last = null, timer = null, request = null;
const step = () => isLite() ? 1000 / 15 : 1000 / 30;
const active = () => !document.hidden && !document.body.classList.contains('motion-paused') &&
  [...jobs.values()].some(job => job.visible);

const observer = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) if (jobs.has(target)) jobs.get(target).visible = isIntersecting;
  sync();
});

function wait() {
  const due = performance.now() + step();
  timer = setTimeout(() => {
    timer = null;
    request = requestAnimationFrame(() => { request = null; tick(due); });
  }, Math.max(0, step() - 8));
}

function tick(due) {
  const start = performance.now();
  if (last !== null) elapsed += Math.min(start - last, 250);
  last = start;
  for (const job of jobs.values()) if (job.visible && count % job.every === 0) job.draw(elapsed / 1000);
  count++;
  reportFrame(performance.now() - start, start - due);
  if (active()) wait();
}

export function sync() {
  if (active()) {
    if (timer === null && request === null) { last = null; wait(); }
    return;
  }
  clearTimeout(timer);
  cancelAnimationFrame(request);
  timer = request = null;
}

export const now = () => elapsed / 1000;
// every: draw on every nth frame only, for scenery that changes slowly.
export function animate(element, draw, every = 1) {
  jobs.set(element, { draw, every, visible:false });
  observer.observe(element);
}
export function stop(element) {
  jobs.delete(element);
  observer.unobserve(element);
  sync();
}
document.addEventListener('visibilitychange', sync);

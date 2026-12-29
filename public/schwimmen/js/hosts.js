// The characters that sit on the class cards. Tap one and it spins like a paper card.
import { animate, now } from './clock.js';
import { onLite } from './quality.js';
import { createPuppet } from './puppet.js';

const ease = k => k * k * (3 - 2 * k);

export function startHosts() {
  document.querySelectorAll('.host').forEach((host, index) => {
    const seat = host.querySelector('.host-seat');
    const puppet = createPuppet(seat);
    let spun = null;
    const draw = time => {
      const beat = time + index * 1.7;
      puppet.fold(beat, { speed:.5, strength:1.1 });
      // Every nine seconds: look back over the shoulder, hold, and return.
      const glance = beat % 9 - 7;
      const peek = glance < 0 ? 0 : glance < .5 ? ease(glance / .5) : glance < 1.4 ? 1 : glance < 1.9 ? ease((1.9 - glance) / .5) : 0;
      const spin = spun === null ? 0 : Math.min(1, (time - spun) / .9);
      if (spin === 1) spun = null;
      puppet.turn(peek * 180 + ease(spin) * 360);
      seat.style.transform = `translateY(${(2 + 2 * Math.sin(beat * 3)).toFixed(1)}px)`;
    };
    const dress = () => puppet.dress(host.dataset.character, host.offsetWidth * host.dataset.scale).then(() => draw(now()));
    onLite(dress);
    new ResizeObserver(dress).observe(host);
    host.addEventListener('click', () => {
      if (spun === null && !document.body.classList.contains('motion-paused')) spun = now();
    });
    animate(host, draw);
  });
}

// Pause button, off-screen sleeping, and pop-up entrances.
import { sync } from './clock.js';

export function startMotion() {
  const { body } = document;
  const button = document.querySelector('.motion');
  const label = button.querySelector('span');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const paused = () => body.classList.contains('motion-paused');
  const pause = value => {
    body.classList.toggle('motion-paused', value);
    label.textContent = value ? 'Reproducir animación' : 'Pausar animación';
    if (value) document.querySelectorAll('.unfold').forEach(piece => piece.classList.remove('unfold'));
    sync();
  };
  pause(preference.matches);
  preference.addEventListener?.('change', event => pause(event.matches));
  button.addEventListener('click', () => pause(!paused()));

  const sleepers = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) =>
    target.classList.toggle('off', !isIntersecting)), { rootMargin:'60px' });
  document.querySelectorAll('.hero,.bunting,.programs,.levels,.location-footer').forEach(section => sleepers.observe(section));

  const popup = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    popup.unobserve(target);
    target.classList.remove('waiting');
    if (!paused()) target.classList.add('unfold');
  }), { threshold:.15 });
  document.querySelectorAll('.card:not(.level),[data-unfold]').forEach(piece => {
    piece.classList.add('waiting');
    popup.observe(piece);
  });
  document.addEventListener('animationend', ({ target, animationName }) => {
    if (['unfold','level-pull-tab','ticket-rise'].includes(animationName)) target.classList.remove('unfold');
  });
}

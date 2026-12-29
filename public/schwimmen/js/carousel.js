// Photo carousel. Each photo downloads just before it is needed.
export function startCarousel() {
  const root = document.querySelector('.hero-photo');
  const track = root.querySelector('.slides');
  const photos = [...track.querySelectorAll('img')];
  const dots = [...root.querySelectorAll('.slide-dots button')];
  const caption = root.querySelector('figcaption span');
  const hero = root.closest('.hero');
  let current = 0, touched = false;
  const calm = () => document.body.classList.contains('motion-paused');
  const wrap = index => (index + dots.length) % dots.length;
  const load = index => {
    const photo = photos[wrap(index)];
    if (!photo.dataset.srcset) return;
    photo.srcset = photo.dataset.srcset;
    delete photo.dataset.srcset;
  };
  const go = index => {
    load(index);
    track.scrollTo({ left:wrap(index) * track.clientWidth, behavior:calm() ? 'auto' : 'smooth' });
  };
  const choose = index => { touched = true; go(index); };

  track.addEventListener('scroll', () => {
    const position = track.scrollLeft / track.clientWidth;
    load(Math.floor(position));
    load(Math.min(Math.ceil(position), dots.length - 1));
    const index = Math.round(position);
    if (index === current || !dots[index]) return;
    dots[current].removeAttribute('aria-current');
    dots[index].setAttribute('aria-current', 'true');
    caption.textContent = dots[index].getAttribute('aria-label');
    current = index;
    load(index + 1);
  }, { passive:true });
  dots.forEach((dot, index) => dot.addEventListener('click', () => choose(index)));
  root.querySelector('.slide-prev').addEventListener('click', () => choose(current - 1));
  root.querySelector('.slide-next').addEventListener('click', () => choose(current + 1));
  track.addEventListener('pointerdown', () => { touched = true; load(current + 1); }, { passive:true });
  track.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    choose(current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  new ResizeObserver(() => { track.scrollLeft = current * track.clientWidth; }).observe(track);
  setTimeout(() => load(1), 3000);

  // Advances by itself until the visitor takes over, pauses, hovers or tabs into it.
  setInterval(() => {
    if (touched || calm() || document.hidden || hero.classList.contains('off') || root.matches(':hover, :focus-within')) return;
    go(current + 1);
  }, 5500);
}

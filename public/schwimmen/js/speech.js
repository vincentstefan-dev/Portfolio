// Speech bubbles. One at a time, written letter by letter, for the character that was tapped.
import { LINES } from './lines.js';
import { drawBubble } from './bubble.js';

const paused = () => document.body.classList.contains('motion-paused');

// Every letter gets its own tilt. Words stay whole, and *marked* words turn red.
function letter(text) {
  let marked = false, count = 0;
  return text.split(' ').map(word => {
    let html = '';
    for (const sign of word) {
      if (sign === '*') { html += marked ? '</b>' : '<b>'; marked = !marked; continue; }
      count++;
      html += `<i style="--lean:${[-4, 3, -2, 5, -3, 2][count % 6]}deg;--hop:${[0, -1, 1, 0, 1, -1][(count * 5) % 6]}px">${sign}</i>`;
    }
    // A mark can stay open over several words: close and reopen it around each one.
    if (marked) html += '</b>';
    const opened = marked;
    return { html, opened };
  }).map(({ html }, index, all) => `<span class="word">${index && all[index - 1].opened ? '<b>' : ''}${html}</span>`).join(' ');
}

export function startSpeech() {
  const page = document.querySelector('.home-waterway');
  const bubble = document.createElement('div');
  bubble.className = 'speech';
  bubble.hidden = true;
  bubble.innerHTML = '<svg></svg><p class="speech-full" role="status"></p><p class="speech-typed" aria-hidden="true"></p>';
  page.append(bubble);
  const full = bubble.querySelector('.speech-full'), typed = bubble.querySelector('.speech-typed');
  const turns = new Map();
  let writing = null, leaving = null;

  function hush() {
    clearTimeout(writing);
    clearTimeout(leaving);
    bubble.hidden = true;
  }

  function write(letters, index) {
    letters[index].className = 'on';
    if (index + 1 < letters.length) writing = setTimeout(() => write(letters, index + 1), /[.,!?…:]/.test(letters[index].textContent) ? 170 : 30);
    else leaving = setTimeout(hush, 2600 + letters.length * 50);
  }

  function say(host) {
    const lines = LINES[host.dataset.character];
    if (!lines) return;
    hush();
    const turn = turns.get(host) || 0, line = lines[turn % lines.length];
    turns.set(host, turn + 1);
    full.textContent = line.replaceAll('*', '');
    typed.innerHTML = letter(line);
    bubble.hidden = false;
    bubble.style.animation = 'none'; // restart the pop for each new line

    const base = page.getBoundingClientRect(), box = host.getBoundingClientRect();
    const width = bubble.offsetWidth, height = bubble.offsetHeight, middle = box.left - base.left + box.width / 2;
    const left = Math.max(8, Math.min(base.width - width - 8, middle - width / 2));
    const tail = Math.max(34, Math.min(width - 34, middle - left));
    bubble.style.left = left + 'px';
    bubble.style.top = box.top - base.top - height - 18 + 'px';
    bubble.style.setProperty('--tail', tail + 'px');
    drawBubble(bubble, width, height, tail);
    bubble.style.animation = '';

    const letters = [...typed.querySelectorAll('i')];
    if (paused()) {
      letters.forEach(item => { item.className = 'on'; });
      leaving = setTimeout(hush, 2600 + letters.length * 50);
    } else write(letters, 0);
  }

  page.addEventListener('click', event => {
    const stop = event.target.closest('.stop');
    const host = stop ? stop.querySelector('.host') : event.target.closest('.host');
    if (host) say(host);
    else hush();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') hush(); });
  let wide = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; hush(); } });

  // The first host greets visitors when the map comes into view, so they learn that characters talk.
  const map = document.querySelector('.map');
  const greeting = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    greeting.disconnect();
    if (!paused() && bubble.hidden) say(map.querySelector('.stop[aria-pressed=true] .host'));
  }, { threshold:.7 });
  greeting.observe(map);
}

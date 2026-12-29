// The level map: tap a stop and the paper boat sails there along the dotted path.
import { animate } from './clock.js';
import { curve, measure } from './curve.js';

// Drawn in map units. stops: where each island sits. route: the boat's path; the marked points are its moorings.
const WIDE = { width:1100, height:420, boat:72, stops:[[168,288], [432,196], [706,304], [966,196]],
  route:[[-60,360], [46,308,1], [178,392], [310,216,1], [440,298], [584,324,1], [712,404], [844,216,1]] };
const NARROW = { width:360, height:436, boat:42, stops:[[104,138], [276,138], [276,336], [104,336]],
  route:[[-40,70], [25,148,1], [104,218], [187,148,1], [196,246], [187,346,1], [104,414], [25,346,1]] };
const STEPS = 180;
const ease = k => k * k * (3 - 2 * k);

export function startLevels() {
  const map = document.querySelector('.map');
  const stops = [...map.querySelectorAll('.stop')];
  const panels = [...document.querySelectorAll('.level')];
  const trail = map.querySelector('.trail');
  const boat = map.querySelector('.boat');
  const paused = () => document.body.classList.contains('motion-paused');
  let layout = null, scale = 1, path, along, moorings = [], dots = [];
  let current = 0, place = 0, from = 0, began = null, facing = 0, clock = 0;

  function lay() {
    layout = map.clientWidth < 640 ? NARROW : WIDE;
    scale = map.clientWidth / layout.width;
    map.style.height = layout.height * scale + 'px';
    map.classList.toggle('narrow', layout === NARROW);
    map.style.setProperty('--s', (layout === NARROW ? Math.min(1.4, Math.max(.9, scale)) : Math.min(1, scale * 1.08)).toFixed(3));
    stops.forEach((stop, index) => {
      stop.style.left = layout.stops[index][0] * scale + 'px';
      stop.style.top = layout.stops[index][1] * scale + 'px';
    });
    path = curve(layout.route, STEPS);
    along = measure(path);
    moorings = layout.route.flatMap((point, index) => point[2] ? [along[Math.round(index / (layout.route.length - 1) * (STEPS - 1))]] : []);
    trail.setAttribute('viewBox', `0 0 ${layout.width} ${layout.height}`);
    trail.textContent = '';
    const gap = layout === NARROW ? 13 : 21, total = along[STEPS - 1];
    dots = [];
    for (let distance = gap; distance < total; distance += gap) {
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'), [x, y] = at(distance);
      dot.setAttribute('cx', x.toFixed(1));
      dot.setAttribute('cy', y.toFixed(1));
      dot.setAttribute('r', layout === NARROW ? 2.6 : 4.2);
      trail.append(dot);
      dots.push({ dot, distance, passed:false });
    }
    boat.style.width = layout.boat * Math.min(1.4, Math.max(scale, .75)) + 'px';
    place = moorings[current];
    began = null;
    draw(clock);
  }

  function at(distance) {
    let i = 0;
    while (i < STEPS - 2 && along[i + 1] < distance) i++;
    const k = Math.min(1, (distance - along[i]) / (along[i + 1] - along[i] || 1));
    return [0, 1].map(axis => path[i * 2 + axis] + (path[i * 2 + 2 + axis] - path[i * 2 + axis]) * k);
  }

  function draw(time) {
    const passed = Math.min(.1, Math.max(0, time - clock));
    clock = time;
    let target = 0, tilt = Math.sin(time * 2.2) * 4;
    if (began !== null) {
      const goal = moorings[current], length = Math.abs(goal - from);
      const share = Math.min(1, (time - began) / (.7 + length / layout.width * 1.5));
      const before = place;
      place = from + (goal - from) * ease(share);
      const ahead = at(place)[0] - at(before)[0];
      target = ahead < -.2 ? 180 : ahead > .2 ? 0 : facing;
      tilt += Math.sin(time * 9) * 5 * (1 - share);
      if (share === 1) began = null;
    }
    facing += Math.max(-420 * passed, Math.min(420 * passed, target - facing));
    const [x, y] = at(place);
    boat.style.transform = `translate(${(x * scale).toFixed(1)}px,${(y * scale + Math.sin(time * 2.6) * 2).toFixed(1)}px) translate(-50%,-80%) perspective(500px) rotateY(${facing.toFixed(0)}deg) rotate(${tilt.toFixed(1)}deg)`;
    for (const item of dots) {
      const reached = item.distance <= place + 1;
      if (reached !== item.passed) item.dot.classList.toggle('passed', item.passed = reached);
    }
  }

  function choose(index) {
    stops.forEach((stop, k) => stop.setAttribute('aria-pressed', String(k === index)));
    panels.forEach((panel, k) => {
      panel.hidden = k !== index;
      if (k === index && !panel.classList.contains('waiting') && !paused()) panel.classList.add('unfold');
    });
    if (index === current) return;
    current = index;
    from = place;
    began = clock;
    if (paused()) { place = moorings[index]; began = null; draw(clock); }
  }

  stops.forEach((stop, index) => stop.addEventListener('click', () => choose(index)));
  map.classList.add('ready');
  let width = 0;
  new ResizeObserver(() => {
    if (map.clientWidth === width) return;
    width = map.clientWidth;
    lay();
  }).observe(map);
  lay();
  choose(0);
  animate(map, draw);
}

// The level map: tap a stop and the orange fish swims there along the dotted path.
import { animate } from './clock.js';
import { curve, measure } from './curve.js';
import { onLite } from './quality.js';
import { createPuppet } from './puppet.js';

// Drawn in map units. stops: where each island sits. route: the guide's path; the marked points are its moorings.
const WIDE = { width:1100, height:420, guide:92, stops:[[168,288], [432,196], [706,304], [966,196]],
  route:[[-60,360], [46,308,1], [178,392], [310,216,1], [440,298], [584,324,1], [712,404], [844,216,1]] };
const NARROW = { width:360, height:474, guide:58, stops:[[104,176], [276,176], [276,374], [104,374]],
  route:[[-40,108], [25,186,1], [104,256], [187,186,1], [196,284], [187,384,1], [104,452], [25,384,1]] };
const STEPS = 180;
const STICK = 20; // how much of the fish's stick shows above the water
const ease = k => k * k * (3 - 2 * k);

export function startLevels() {
  const map = document.querySelector('.map');
  const stops = [...map.querySelectorAll('.stop')];
  const panels = [...document.querySelectorAll('.level')];
  const trail = map.querySelector('.trail');
  const guide = map.querySelector('.guide');
  const fish = createPuppet(guide);
  guide.insertAdjacentHTML('afterbegin', '<span class="stick"></span><span class="wake"></span>');
  const paused = () => document.body.classList.contains('motion-paused');
  let layout = null, scale = 1, path, along, moorings = [], dots = [];
  let current = 0, place = 0, from = 0, began = null, facing = 0, heading = 0, lean = 0, clock = 0;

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
    fish.dress('pez-naranja', layout.guide * Math.min(1.4, Math.max(scale, .75)) / .72).then(() => draw(clock));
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
    let target = 0, tilt = Math.sin(time * 1.8) * 2, swimming = false;
    if (began !== null) {
      const goal = moorings[current], length = Math.abs(goal - from);
      const share = Math.min(1, (time - began) / (.7 + length / layout.width * 1.5));
      const before = place;
      place = from + (goal - from) * ease(share);
      const start = at(before), end = at(place), dx = end[0] - start[0], dy = end[1] - start[1];
      swimming = true;
      if (Math.abs(dx) > .2) heading = dx < 0 ? 180 : 0;
      target = heading;
      tilt = .7 * Math.max(-22, Math.min(22, Math.atan2(dy, Math.abs(dx) || .01) * 180 / Math.PI));
      if (share === 1) { began = null; heading = 0; }
    }
    facing += Math.max(-420 * passed, Math.min(420 * passed, target - facing));
    const [x, y] = at(place);
    lean += (tilt * (target ? -1 : 1) - lean) * Math.min(1, passed * 6);
    fish.turn(facing);
    fish.fold(time, swimming ? { speed:1.5, strength:1.25 } : { speed:.6 });
    guide.style.transform = `translate(${(x * scale - fish.width / 2).toFixed(1)}px,${(y * scale - fish.height - STICK + Math.sin(time * 2.2) * 2).toFixed(1)}px) rotate(${lean.toFixed(1)}deg)`;
    for (const item of dots) {
      const reached = item.distance <= place + 1;
      if (reached !== item.passed) item.dot.classList.toggle('passed', item.passed = reached);
    }
  }

  function choose(index) {
    const same = index === current;
    stops.forEach((stop, k) => stop.setAttribute('aria-pressed', String(k === index)));
    panels.forEach((panel, k) => {
      panel.hidden = k !== index;
      if (panel.hidden) panel.classList.remove('unfold');
      else if (!same && !paused()) panel.classList.add('unfold');
    });
    current = index;
    if (paused()) { // no swimming while paused: be there at once
      place = moorings[index];
      began = null;
      draw(clock);
    } else if (!same) {
      from = place;
      began = clock;
    }
  }

  stops.forEach((stop, index) => stop.addEventListener('click', () => choose(index)));
  map.classList.add('ready');
  let width = 0;
  new ResizeObserver(() => {
    if (map.clientWidth === width) return;
    width = map.clientWidth;
    lay();
  }).observe(map);
  onLite(lay);
  lay();
  choose(0);
  animate(map, draw);
}

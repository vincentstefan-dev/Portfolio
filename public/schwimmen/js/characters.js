// The Schwimmen characters. Each one enters from a random side, follows its own random path across the
// part of the page being read, and leaves. They never fade, so paths that would cover text are avoided.
import { animate, now } from './clock.js';
import { isLite, onLite } from './quality.js';
import { createPuppet, load } from './puppet.js';
import { curve, measure } from './curve.js';

const CAST = ['orca-buceando', 'tiburon-nadando', 'foca-saludando', 'ballena', 'foca-nadando', 'tiburon-saludando', 'orca-sonriente'];
const TRIES = 36; // random paths compared before each swim
const STEPS = 72; // points kept per path
// [width, lane across the page, starting phase, seconds to rise]
const BUBBLES = [[18,.08,.25,7], [25,.89,.62,9], [13,.28,.12,11], [17,.97,.56,8], [23,.51,.91,10], [14,.09,.37,7.5], [26,.77,.75,12], [16,.94,.28,8.5]];
const between = (low, high) => low + Math.random() * (high - low);
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

const make = (parent, className) => {
  const element = document.createElement('div');
  element.className = className;
  parent.append(element);
  return element;
};

// Everyone gets a turn before anyone repeats. Characters already sitting in view wait for later.
let bag = [];
function nextCharacter() {
  if (!bag.length) bag = [...CAST].sort(() => Math.random() - .5);
  const seated = [...document.querySelectorAll('.host')].filter(host => !host.closest('.off')).map(host => host.dataset.character);
  const free = bag.findIndex(name => !seated.includes(name));
  if (free >= 0) return bag.splice(free, 1)[0];
  const others = CAST.filter(name => !seated.includes(name));
  return others[Math.floor(Math.random() * others.length)];
}

export function startCharacters() {
  const world = document.querySelector('.fish-world');
  const waterway = world.parentElement;
  const [hero, programs] = ['.hero', '.programs'].map(name => waterway.querySelector(name));
  const text = [...waterway.querySelectorAll(
    '.eyebrow, .hero h1, .hero p, .actions, .slides, h2, .intro, .card h3, .card p, .card .sub-action, .host, .stop, .footer-inner > div')];
  let obstacles = [], page = { width:0, height:0, top:0 };

  // Two on a phone or in the light scene, three on a wide screen.
  const crowd = () => isLite() || page.width < 700 ? 2 : 3;
  const swimmers = [];
  const bubbles = BUBBLES.slice(0, isLite() ? 4 : 8).map(([size, lane, phase, duration], index) => {
    const element = make(world, 'paper-bubble');
    element.style.width = element.style.height = size + 'px';
    return { element, size, lane, phase, duration, tier:Math.floor(index / 3) };
  });
  onLite(() => {
    bubbles.splice(4).forEach(bubble => bubble.element.remove());
    chart();
  });

  // Where a piece rests, ignoring any pop-up or swing it is in the middle of.
  function settled(element) {
    let left = 0, top = 0;
    for (let box = element; box && box !== waterway; box = box.offsetParent) {
      left += box.offsetLeft;
      top += box.offsetTop;
    }
    return [left, top, left + element.offsetWidth, top + element.offsetHeight];
  }

  // Measured once per layout, so swimming never asks the browser to measure anything.
  function chart() {
    const base = world.getBoundingClientRect();
    const resized = Math.abs(base.width - page.width) > 1;
    page = { width:base.width, height:base.height, top:base.top + scrollY };
    const heroBottom = hero.getBoundingClientRect().bottom - base.top;
    const programsBottom = programs.getBoundingClientRect().bottom - base.top;
    const bands = [[0,heroBottom], [heroBottom,programsBottom], [programsBottom,base.height]];
    obstacles = text.map(settled);
    for (const bubble of bubbles) {
      [bubble.top, bubble.bottom] = bands[bubble.tier];
      bubble.x = base.width * bubble.lane;
    }
    while (swimmers.length > crowd()) swimmers.pop().element.remove();
    while (swimmers.length < crowd()) {
      const element = make(world, 'swimmer');
      swimmers.push({ element, puppet:createPuppet(element), path:null, rest:now() + swimmers.length * 1.6 });
    }
    if (resized) swimmers.forEach((swimmer, index) => retire(swimmer, index * 1.2));
    draw(now());
  }

  function clearance(x, y, halfWidth, halfHeight) {
    let factor = 1;
    for (const [left, top, right, bottom] of obstacles) {
      const distance = Math.max(left - x - halfWidth, x - right - halfWidth, top - y - halfHeight, y - bottom - halfHeight);
      if (distance < 18) factor = Math.min(factor, Math.max(0, (distance + 6) / 24));
    }
    return factor;
  }

  const view = () => {
    const top = clamp(scrollY - page.top, 0, page.height), bottom = clamp(scrollY - page.top + innerHeight, 0, page.height);
    return bottom - top > 160 ? [top, bottom] : null;
  };

  // The open strips of page between texts that are tall enough to swim through.
  function gaps(height, [top, bottom]) {
    const found = [];
    let edge = top;
    for (const [, start, , end] of [...obstacles].sort((a, b) => a[1] - b[1])) {
      if (end < top || start > bottom) continue;
      if (start - edge > height) found.push([edge, start]);
      edge = Math.max(edge, end);
    }
    if (bottom - edge > height) found.push([edge, bottom]);
    return found;
  }

  // One random swim: straight across with bends, or part of the way and back again.
  function sketch(width, height, [top, bottom]) {
    const fromLeft = Math.random() < .5, returns = Math.random() < .3;
    const low = top + height * .5, high = Math.max(low + 1, bottom - height * .5);
    const xs = returns ? [-.02, between(.2, .4), between(.6, .85), between(.35, .55), -.02] : [0, between(.15, .35), between(.4, .6), between(.65, .85), 1];
    let y = between(low, high);
    const bend = Math.min(190, (high - low) * .45) * between(.12, 1); // from nearly straight to very curvy
    const points = xs.map((share, index) => {
      if (index) y = clamp(y + between(-1, 1) * bend, low, high);
      const x = share <= 0 ? -width : share >= 1 ? page.width + width : share * page.width;
      return [fromLeft ? x : page.width - x, y];
    });
    return curve(points, STEPS);
  }

  // How much of a path can be seen: clear of text, inside the page, and never where another swimmer will be.
  function score(path, along, speed, width, height, others) {
    let seen = 0;
    const steps = others.map(() => 0);
    for (let i = 0; i < STEPS; i += 2) {
      const x = path[i * 2], y = path[i * 2 + 1], time = now() + along[i] / speed;
      if (x < 0 || x > page.width) continue;
      let clear = 1;
      for (const [left, top, right, bottom] of obstacles) { // covering words costs far more than open water earns
        if (x + width * .45 > left && x - width * .45 < right && y + height * .42 > top && y - height * .42 < bottom) { clear = -4; break; }
      }
      others.forEach((other, index) => {
        const travelled = (time - other.start) * other.speed;
        if (travelled > other.along[STEPS - 1]) return;
        while (other.along[steps[index] + 1] < travelled) steps[index]++;
        const k = steps[index] * 2;
        if (Math.hypot(other.path[k] - x, other.path[k + 1] - y) < (width + other.puppet.width) * .6) clear = -4;
      });
      seen += clear;
    }
    return seen + Math.random() * 4; // a little luck keeps the same lane from always winning
  }

  function retire(swimmer, pause) {
    swimmer.path = null;
    swimmer.element.style.opacity = 0;
    swimmer.rest = now() + pause;
  }

  async function launch(swimmer) {
    const area = view();
    if (!area) { swimmer.rest = now() + 1; return; }
    swimmer.rest = Infinity; // busy
    const name = nextCharacter();
    const lane = clamp(page.width * .1, 72, 130) * between(.85, 1.12);
    await swimmer.puppet.dress(name, lane).catch(() => {});
    if (swimmer.puppet.name !== name) { swimmer.rest = now() + 2; return; }
    const { width, height } = swimmer.puppet, others = swimmers.filter(other => other !== swimmer && other.path);
    const speed = between(.85, 1.25) * clamp(page.width * .07, 48, 80);
    const open = gaps(height, area);
    let best = 4, chosen = null;
    for (let i = 0; i < TRIES; i++) {
      // Half of the tries roam freely, half aim for an open strip.
      const strip = i % 2 && open.length ? open[Math.floor(Math.random() * open.length)] : area;
      const path = sketch(width, height, strip), along = measure(path), points = score(path, along, speed, width, height, others);
      if (points > best) { best = points; chosen = { path, along }; }
    }
    if (!chosen) { bag.push(name); swimmer.rest = now() + .8; return; } // no clear way right now: look again soon
    Object.assign(swimmer, chosen, { speed, start:now(), before:now(), step:0, facing:null, beat:between(.55, .85) });
    load(bag[0] || CAST[0]); // have the next character ready
  }

  function swim(swimmer, time) {
    const { path, along, puppet } = swimmer, travelled = (time - swimmer.start) * swimmer.speed;
    if (travelled >= along[STEPS - 1]) { retire(swimmer, between(.4, page.width < 700 ? 1.4 : 3.2)); return; }
    while (along[swimmer.step + 1] < travelled) swimmer.step++;
    const i = swimmer.step, k = (travelled - along[i]) / (along[i + 1] - along[i] || 1);
    const dx = path[i * 2 + 2] - path[i * 2], dy = path[i * 2 + 3] - path[i * 2 + 1];
    const x = swimmer.x = path[i * 2] + dx * k, y = swimmer.y = path[i * 2 + 1] + dy * k;

    // Scrolled far away: come back where the visitor is now.
    const top = scrollY - page.top;
    if (y < top - 250 || y > top + innerHeight + 250) { retire(swimmer, .3); return; }

    const passed = time - swimmer.before, target = dx < 0 ? 180 : 0;
    swimmer.before = time;
    if (swimmer.facing === null) { swimmer.facing = target; swimmer.pitch = 0; }
    swimmer.facing += clamp(target - swimmer.facing, -330 * passed, 330 * passed);
    const slope = clamp(Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI, -16, 16) * (target ? -1 : 1);
    swimmer.pitch += (slope - swimmer.pitch) * Math.min(1, passed * 4);
    puppet.turn(swimmer.facing);
    puppet.fold(time, { speed:swimmer.beat });
    // Solid the whole way: it only disappears by swimming off the screen.
    place(swimmer.element, `translate(${(x - puppet.width / 2).toFixed(1)}px,${(y - puppet.height / 2).toFixed(1)}px) rotate(${swimmer.pitch.toFixed(1)}deg)`, 1);
  }

  function place(element, transform, opacity) {
    element.style.transform = transform;
    element.style.opacity = opacity.toFixed(2);
  }

  function draw(time) {
    for (const swimmer of swimmers) {
      if (swimmer.path) swim(swimmer, time);
      else if (time >= swimmer.rest) launch(swimmer);
    }
    for (const bubble of bubbles) {
      const progress = (bubble.phase + time / bubble.duration) % 1, half = bubble.size / 2;
      const x = bubble.x + (progress - .5) * 15, y = bubble.bottom + 8 - (bubble.bottom - bubble.top + 16) * progress;
      place(bubble.element, `translate(${(x - half).toFixed(1)}px,${(y - half).toFixed(1)}px)`,
        .59 * Math.min(1, progress * 9, (1 - progress) * 8) * clearance(x, y, half, half));
    }
  }

  let pending = null;
  new ResizeObserver(() => {
    clearTimeout(pending);
    pending = setTimeout(chart, 120);
  }).observe(waterway);
  document.fonts?.addEventListener?.('loadingdone', () => chart());
  chart();
  animate(world, draw);
}

// Live pool light: the borders between slowly drifting cells, bent by a gentle swell.
import { animate, now } from './clock.js';

export function drawRipples(canvas) {
  const context = canvas.getContext('2d', { alpha:false });
  if (!context) return false;
  const layers = [
    { size:1, speed:.55, drift:[9, 4], seed:3, strokes:[[26, .05], [18, .07], [11, .1], [6, .2], [3, .62]] },
    { size:.62, speed:.75, drift:[-7, 5], seed:11, strokes:[[10, .06], [5, .12], [2.2, .3]] },
  ];
  let width = 0, height = 0, ratio = 1, unit = 150;

  // Neighbours from nearest to farthest, so most far ones can be skipped.
  const around = [];
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (x || y) around.push([x, y]);
  around.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));

  const random = (x, y, seed) => {
    const value = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return value - Math.floor(value);
  };

  // Keeps the part of a cell that is nearer to its own centre than to a neighbour.
  function clip(cell, dx, dy, id) {
    const limit = (dx * dx + dy * dy) / 2;
    const result = [];
    for (let i = 0; i < cell.length; i++) {
      const a = cell[i], b = cell[(i + 1) % cell.length];
      const da = a.x * dx + a.y * dy - limit, db = b.x * dx + b.y * dy - limit;
      if (da <= 0) result.push(a);
      if (da <= 0 !== db <= 0) {
        const k = da / (da - db);
        // Each corner remembers which neighbour made the side that starts there.
        result.push({ x:a.x + (b.x - a.x) * k, y:a.y + (b.y - a.y) * k, id:da <= 0 ? id : a.id });
      }
    }
    return result;
  }

  function ripples(layer, time) {
    const w = unit * layer.size, h = w * .74;
    const shiftX = layer.drift[0] * time, shiftY = layer.drift[1] * time;
    const left = Math.floor(-shiftX / w) - 2, top = Math.floor(-shiftY / h) - 2;
    const columns = Math.ceil(width / w) + 5, rows = Math.ceil(height / h) + 5;
    const points = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < columns; c++) {
      const x = left + c, y = top + r;
      points.push([
        x + .5 + .42 * Math.sin(time * layer.speed + 6.283 * random(x, y, layer.seed)),
        y + .5 + .42 * Math.sin(time * layer.speed * .9 + 6.283 * random(x, y, layer.seed + 5)),
      ]);
    }
    const bend = unit * .11;
    const place = (x, y) => {
      const px = x * w + shiftX, py = y * h + shiftY;
      return [
        px + bend * Math.sin(py / unit * 3.1 + time * .6) + bend * .5 * Math.sin((px + py) / unit * 5.3 - time * .9),
        py + bend * Math.sin(px / unit * 2.7 - time * .5) + bend * .5 * Math.sin((px - py) / unit * 4.9 + time * .8),
      ];
    };
    // Short borders become the bright knots seen in real pool light.
    const path = new Path2D(), knots = new Path2D();
    for (let r = 1; r < rows - 1; r++) for (let c = 1; c < columns - 1; c++) {
      const own = r * columns + c, [ox, oy] = points[own];
      let cell = [[-2,-2], [2,-2], [2,2], [-2,2]].map(([x, y]) => ({ x, y, id:-1 }));
      let reach = 8;
      for (const [nx, ny] of around) {
        if (c + nx < 0 || c + nx >= columns || r + ny < 0 || r + ny >= rows) continue;
        const other = own + ny * columns + nx;
        const dx = points[other][0] - ox, dy = points[other][1] - oy;
        if ((dx * dx + dy * dy) / 4 >= reach) continue;
        cell = clip(cell, dx, dy, other);
        reach = 0;
        for (const corner of cell) reach = Math.max(reach, corner.x * corner.x + corner.y * corner.y);
      }
      cell.forEach((a, index) => {
        if (a.id < own) return; // the neighbour already drew this side
        const b = cell[(index + 1) % cell.length];
        const line = Math.hypot((b.x - a.x) * w, (b.y - a.y) * h) < w * .3 ? knots : path;
        line.moveTo(...place(ox + a.x, oy + a.y));
        for (let k = 1; k <= 5; k++) line.lineTo(...place(ox + a.x + (b.x - a.x) * k / 5, oy + a.y + (b.y - a.y) * k / 5));
      });
    }
    return [path, knots];
  }

  function draw(time) {
    time += 8;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.fillStyle = '#09bce7';
    context.fillRect(0, 0, width, height);
    for (let i = 0; i < 4; i++) { // slow, deeper patches
      const x = width * (.5 + .5 * Math.sin(time * .11 + i * 1.9)), y = height * (.5 + .5 * Math.cos(time * .13 + i * 2.6));
      const deep = context.createRadialGradient(x, y, 0, x, y, unit * 2.6);
      deep.addColorStop(0, '#0596cf66');
      deep.addColorStop(1, '#0596cf00');
      context.fillStyle = deep;
      context.fillRect(0, 0, width, height);
    }
    context.lineCap = context.lineJoin = 'round';
    for (const layer of layers) {
      const [path, knots] = ripples(layer, time);
      for (const [line, alpha] of layer.strokes) {
        context.strokeStyle = 'rgba(255,255,255,' + alpha + ')';
        context.lineWidth = line * unit / 150;
        context.stroke(path);
        context.lineWidth *= 1.7;
        context.stroke(knots);
      }
    }
  }
  new ResizeObserver(() => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const narrow = innerWidth <= 700;
    ratio = narrow ? .8 : .6; // enlarged by the browser: softer light and much less work
    unit = narrow ? 105 : 150;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    draw(now());
  }).observe(canvas);
  animate(canvas, draw, 2);
  return true;
}

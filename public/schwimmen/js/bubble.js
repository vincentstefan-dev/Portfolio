// Draws a speech bubble the way a child would with crayons. Two slightly different takes of the same
// drawing take turns on screen, so the line seems alive.
const wobble = amount => (Math.random() - .5) * amount;

// A soft, lumpy shape around the text. The tail grows out of its lower edge.
function outline(w, h, tail, rough) {
  const points = [], around = Math.max(14, Math.round((w + h) / 26));
  for (let i = 0; i < around; i++) {
    const angle = i / around * Math.PI * 2 - Math.PI / 2, c = Math.cos(angle), s = Math.sin(angle), power = 2 / 3.6; // between an egg and a box
    const x = w / 2 + Math.sign(c) * Math.abs(c) ** power * w / 2 + wobble(rough), y = h / 2 + Math.sign(s) * Math.abs(s) ** power * h / 2 + wobble(rough);
    if (s > .5 && Math.abs(x - tail) < 19) continue; // leave room for the tail
    points.push([x, y]);
  }
  const start = points.findIndex(([x, y]) => y > h * .6 && x < tail);
  const at = start < 0 ? points.length : start;
  const lean = tail < w / 2 ? 7 : -7;
  points.splice(at, 0, [tail + 15 + wobble(2), h - 2], [tail + lean + wobble(3), h + 21 + wobble(3), 1], [tail - 13 + wobble(2), h - 2]);
  const middle = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = points.length, f = value => value.toFixed(1);
  let d = '';
  points.forEach((point, i) => {
    const next = points[(i + 1) % n], end = middle(point, next);
    if (!i) d = 'M' + middle(points[n - 1], point).map(f).join(' ');
    d += point[2] ? `L${point.slice(0, 2).map(f).join(' ')}L${end.map(f).join(' ')}` : `Q${point.map(f).join(' ')} ${end.map(f).join(' ')}`;
  });
  return d + 'Z';
}

function scribble(w, h) {
  let d = `M${w * .45} ${h + 6}`;
  for (let x = w * .45, up = true; x < w + 14; x += 7, up = !up) d += `L${(x + (up ? 26 : 0) + wobble(5)).toFixed(1)} ${(up ? h * .5 + wobble(12) : h + 8).toFixed(1)}`;
  return d;
}

export function drawBubble(bubble, w, h, tail) {
  const take = id => {
    const shape = outline(w, h, tail, 5);
    return `<g class="take"><clipPath id="take-${id}"><path d="${shape}"/></clipPath><path class="shade" d="${shape}" transform="translate(6 9)"/>` +
      `<path class="edge" d="${outline(w, h, tail, 7)}"/><path class="paper" d="${shape}"/><path class="scribble" clip-path="url(#take-${id})" d="${scribble(w, h)}"/><path class="line" d="${shape}"/></g>`;
  };
  bubble.querySelector('svg').outerHTML = `<svg width="${w}" height="${h}" aria-hidden="true">${take(1)}${take(2)}</svg>`;
}

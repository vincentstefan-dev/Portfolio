// Cuts a slightly uneven sheet of paper for each piece. Redrawn only when a piece changes size.
const PIECES = '.header,.map,.action,.nav a,.menu,.theme-toggle,.motion,.eyebrow,.card,.dialog,.hero-photo,.hero-photo figcaption,.slide-arrow,.slide-dots';
const template = document.createElement('template');
template.innerHTML = '<svg class="sheet" aria-hidden="true"><path class="shade" transform="translate(2 2.5)"/>' +
  '<path class="shade" transform="translate(3.500 5)"/><path class="face"/><path class="grain" fill="url(#grain)"/></svg>';
const sheets = new Map();

function measure(piece) {
  const style = getComputedStyle(piece);
  const out = parseFloat(style.getPropertyValue('--out')) || 0;
  return { piece, w:piece.offsetWidth + out * 2, h:piece.offsetHeight + out * 2, corner:style.borderTopLeftRadius, bar:piece.matches('.header') };
}

function outline({ w, h, corner, bar }, seed) {
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5;
  const radius = Math.min(corner.endsWith('%') ? w : parseFloat(corner) || 0, w / 2, h / 2);
  const rough = bar ? 3 : Math.min(3.2, 1 + h / 70);
  const points = [];
  const side = (x1, y1, x2, y2) => {
    const count = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 17));
    for (let i = 0; i < count; i++) {
      const k = (i + (i ? random() * .5 : 0)) / count;
      points.push([x1 + (x2 - x1) * k, y1 + (y2 - y1) * k]);
    }
  };
  const arc = (x, y, from) => {
    const count = Math.max(1, Math.round(radius / 5));
    for (let i = 0; i < count; i++) {
      const angle = (from + 90 * i / count) * Math.PI / 180;
      points.push([x + Math.cos(angle) * radius, y + Math.sin(angle) * radius]);
    }
  };
  side(radius, 0, w - radius, 0); arc(w - radius, radius, -90);
  side(w, radius, w, h - radius); arc(w - radius, h - radius, 0);
  side(w - radius, h, radius, h); arc(radius, h - radius, 90);
  side(0, h - radius, 0, radius); arc(radius, radius, 180);
  return 'M' + points.map(([x, y]) => {
    const nx = bar ? 0 : random() * rough, ny = bar && y < h ? 0 : random() * rough;
    return (x + nx).toFixed(1) + ' ' + (y + ny).toFixed(1);
  }).join('L') + 'Z';
}

// All reads first, then all writes, so the browser lays the page out once.
function cut(pieces) {
  for (const size of pieces.map(measure)) {
    if (!size.piece.offsetWidth) continue;
    const { svg, seed } = sheets.get(size.piece);
    const d = outline(size, seed);
    svg.setAttribute('width', size.w);
    svg.setAttribute('height', size.h);
    for (const path of svg.children) path.setAttribute('d', d);
  }
}

export function cutSheets() {
  const pieces = [...document.querySelectorAll(PIECES)];
  pieces.forEach((piece, index) => {
    const svg = template.content.firstChild.cloneNode(true);
    sheets.set(piece, { svg, seed:(index + 1) * 7919 });
    piece.prepend(svg);
  });
  document.documentElement.classList.add('cut');
  const observer = new ResizeObserver(entries => cut(entries.map(entry => entry.target)));
  pieces.forEach(piece => observer.observe(piece, { box:'border-box' }));
}

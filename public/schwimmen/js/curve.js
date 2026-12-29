// A smooth curve through the given points, as a flat list of x and y.
export function curve(points, steps) {
  const path = new Float32Array(steps * 2), last = points.length - 1;
  for (let i = 0; i < steps; i++) {
    const place = i / (steps - 1) * last, k = Math.min(Math.floor(place), last - 1), t = place - k;
    const [a, b, c, d] = [points[Math.max(k - 1, 0)], points[k], points[k + 1], points[Math.min(k + 2, last)]];
    for (let axis = 0; axis < 2; axis++) {
      path[i * 2 + axis] = .5 * (2 * b[axis] + (c[axis] - a[axis]) * t + (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * t * t +
        (3 * b[axis] - a[axis] - 3 * c[axis] + d[axis]) * t * t * t);
    }
  }
  return path;
}

// Distance travelled at each point, so things can move along the curve at an even speed.
export function measure(path) {
  const along = new Float32Array(path.length / 2);
  for (let i = 1; i < along.length; i++) along[i] = along[i - 1] + Math.hypot(path[i * 2] - path[i * 2 - 2], path[i * 2 + 1] - path[i * 2 - 1]);
  return along;
}

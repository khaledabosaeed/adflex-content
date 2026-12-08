/* Corner-pin maths: map a w×h rectangle onto any four-corner quad (Heckbert's square-to-quad homography). */
export type Pt = [number, number];

/** CSS matrix3d that maps the rect (0,0)-(w,h) onto quad [TL, TR, BR, BL]. Use with transformOrigin '0 0'. */
export const quadMatrix = (w: number, h: number, q: Pt[]): string => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const hh = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, c = x0;
  const d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3, f = y0;
  // unit square -> quad, then scale the input by 1/w, 1/h. Column-major for CSS.
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, c, f, 0, 1];
  return `matrix3d(${m.join(',')})`;
};

export const lerpQuad = (from: Pt[], to: Pt[], p: number): Pt[] =>
  from.map(([x, y], i) => [x + (to[i][0] - x) * p, y + (to[i][1] - y) * p]);

export const centroid = (q: Pt[]): Pt => [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length];

/*
 * The giant robot's foot and leg on the Speed Run pages, modelled in code (no model file, no library). The shapes
 * follow Bryen's reference pictures of the Origins robots: a low hull of a foot, four lamps on the toe, a round
 * hatch between two arcs of lamps in the sole, and a slab of a shin that narrows as it goes up.
 * x runs heel to toe, y is up (the ground is 0), z is across the foot.
 * Every corner carries: position, normal, material, edge (1 = a bevel, where paint wears to bare metal), tone.
 */
export const FLOATS = 9;
const PAINT = 0;
const STEEL = 1;
const LAMP = 2;
const DARK = 3;
const WOOD = 4;
const BRASS = 5;

// Where the lamp lenses are, and how big. footStage.js puts a glow at each, and a warm light at the big ones.
// On the toe: large outside, small inside.
export const LAMPS = [[5.2, 3.2, -1.62, 0.37], [5.2, 3.08, -0.66, 0.23], [5.2, 3.08, 0.66, 0.23], [5.2, 3.2, 1.62, 0.37]];
// The middle of the round hatch in the sole.
export const SOLE = [0.35, 0.2, 0];
// Two arcs in the sole, one past each end of the hatch: two large lamps in the middle, a small one on each outside.
export const SOLE_LAMPS = [0, Math.PI].flatMap((way) => [[-0.6, 1.98, 0.19], [-0.25, 2.1, 0.35], [0.25, 2.1, 0.35], [0.6, 1.98, 0.19]]
  .map(([turn, out, r]) => [SOLE[0] + Math.cos(way + turn) * out, SOLE[1], Math.sin(way + turn) * out, r]));
// The sole seen from above, with its notched ends. The footprint uses it too.
export const SOLE_SHAPE = [
  [-5.3, -1.35], [-4.75, -1.35], [-4.75, -2.1], [-4.25, -2.6], [4.6, -2.6], [5.35, -2.0], [5.35, -1.35], [5.95, -1.35],
  [5.95, 1.35], [5.35, 1.35], [5.35, 2.0], [4.6, 2.6], [-4.25, 2.6], [-4.75, 2.1], [-4.75, 1.35], [-5.3, 1.35],
];

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const same = (p) => p;
const shift = (x, y, z) => (p) => [p[0] + x, p[1] + y, p[2] + z];
// Lay a shape drawn in x/y flat on the ground, rising from the given height.
const flat = (y) => (p) => [p[0], p[2] + y, -p[1]];

function inset(points, by) {
  return points.map((p, i) => {
    const a = points[(i + points.length - 1) % points.length];
    const b = points[(i + 1) % points.length];
    const inward = (from, to) => { const dx = to[0] - from[0]; const dy = to[1] - from[1]; const l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
    const n1 = inward(a, p);
    const n2 = inward(p, b);
    const k = by / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
  });
}

// Cut a flat outline into triangles (ear clipping; the outline runs anticlockwise).
function triangles(points) {
  const left = points.map((_, i) => i);
  const area = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const out = [];
  let guard = 400;
  while (left.length > 3 && guard > 0) {
    guard -= 1;
    const at = left.findIndex((_, i) => {
      const ia = left[(i + left.length - 1) % left.length];
      const ib = left[i];
      const ic = left[(i + 1) % left.length];
      const [a, b, c] = [points[ia], points[ib], points[ic]];
      if (area(a, b, c) <= 0) return false;
      return !left.some((k) => k !== ia && k !== ib && k !== ic
        && area(a, b, points[k]) >= 0 && area(b, c, points[k]) >= 0 && area(c, a, points[k]) >= 0);
    });
    if (at < 0) break;
    out.push([left[(at + left.length - 1) % left.length], left[at], left[(at + 1) % left.length]]);
    left.splice(at, 1);
  }
  if (left.length === 3) out.push(left);
  return out;
}

export function workshop() {
  const data = [];
  let seed = 7;
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  const corner = (p, n, mat, edge, tone) => data.push(p[0], p[1], p[2], n[0], n[1], n[2], mat, edge, tone);
  const tri = (a, b, c, mat, edge, tone, normals) => {
    const n = unit(cross(sub(b, a), sub(c, a)));
    [a, b, c].forEach((p, i) => corner(p, normals ? normals[i] : n, mat, edge, tone));
  };
  const quad = (a, b, c, d, mat, edge, tone, normals) => {
    tri(a, b, c, mat, edge, tone, normals && [normals[0], normals[1], normals[2]]);
    tri(a, c, d, mat, edge, tone, normals && [normals[0], normals[2], normals[3]]);
  };

  // An outline pushed out sideways along z, with both rims bevelled. round: shade the side as one curve.
  const prism = (points, depth, { bevel = 0.08, mat = PAINT, place = same, round = false } = {}) => {
    const tone = random();
    const half = depth / 2;
    const rim = half - bevel;
    const inner = inset(points, bevel);
    const at = (p, z) => place([p[0], p[1], z]);
    triangles(inner).forEach(([a, b, c]) => {
      tri(at(inner[a], half), at(inner[b], half), at(inner[c], half), mat, 0, tone);
      tri(at(inner[c], -half), at(inner[b], -half), at(inner[a], -half), mat, 0, tone);
    });
    const middle = points.reduce((sum, p) => [sum[0] + p[0] / points.length, sum[1] + p[1] / points.length], [0, 0]);
    const out = (p) => unit(sub(place([p[0] * 2 - middle[0], p[1] * 2 - middle[1], 0]), place([p[0], p[1], 0])));
    points.forEach((p, i) => {
      const j = (i + 1) % points.length;
      const q = points[j];
      const normals = round ? [out(p), out(q), out(q), out(p)] : undefined;
      quad(at(p, -rim), at(q, -rim), at(q, rim), at(p, rim), mat, 0, tone, normals);
      quad(at(p, rim), at(q, rim), at(inner[j], half), at(inner[i], half), mat, 1, tone);
      quad(at(q, -rim), at(p, -rim), at(inner[i], -half), at(inner[j], -half), mat, 1, tone);
    });
  };

  const box = (w, h, d, options = {}) => {
    const x = w / 2;
    const y = h / 2;
    const c = Math.min(options.bevel ?? 0.08, x * 0.6, y * 0.6);
    prism([[-x + c, -y], [x - c, -y], [x, -y + c], [x, y - c], [x - c, y], [-x + c, y], [-x, y - c], [-x, -y + c]], d, { bevel: c, ...options });
  };

  const circle = (r, sides) => Array.from({ length: sides }, (_, i) => [Math.cos((i / sides) * Math.PI * 2) * r, Math.sin((i / sides) * Math.PI * 2) * r]);
  const drum = (r, depth, options = {}) => prism(circle(r, options.sides ?? 32), depth, { round: true, ...options });

  // A frame whose z runs from a to b, for rods and pistons.
  const along = (a, b) => {
    const z = unit(sub(b, a));
    const x = unit(cross(Math.abs(z[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], z));
    const y = cross(z, x);
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    return (p) => [0, 1, 2].map((k) => m[k] + x[k] * p[0] + y[k] * p[1] + z[k] * p[2]);
  };
  const rod = (a, b, r, options = {}) => drum(r, Math.hypot(...sub(b, a)), { sides: 18, bevel: Math.min(0.06, r * 0.4), ...options, place: along(a, b) });

  // A bent pipe through a list of points.
  const pipe = (points, r, { mat = DARK, steps = 26, sides = 10 } = {}) => {
    const tone = random();
    const path = Array.from({ length: steps + 1 }, (_, i) => {
      const t = (i / steps) * (points.length - 1);
      const k = Math.min(points.length - 2, Math.floor(t));
      const u = t - k;
      const [p0, p1, p2, p3] = [points[Math.max(0, k - 1)], points[k], points[k + 1], points[Math.min(points.length - 1, k + 2)]];
      return [0, 1, 2].map((n) => 0.5 * (2 * p1[n] + (p2[n] - p0[n]) * u + (2 * p0[n] - 5 * p1[n] + 4 * p2[n] - p3[n]) * u * u + (3 * p1[n] - p0[n] - 3 * p2[n] + p3[n]) * u * u * u));
    });
    const rings = path.map((p, i) => {
      const z = unit(sub(path[Math.min(steps, i + 1)], path[Math.max(0, i - 1)]));
      const x = unit(cross([0.31, 0.2, 0.93], z));
      const y = cross(z, x);
      return circle(1, sides).map(([c, s]) => { const n = [0, 1, 2].map((k) => x[k] * c + y[k] * s); return { n, p: [0, 1, 2].map((k) => p[k] + n[k] * r) }; });
    });
    for (let i = 0; i < steps; i += 1) {
      for (let k = 0; k < sides; k += 1) {
        const [a, b, c, d] = [rings[i][k], rings[i][(k + 1) % sides], rings[i + 1][(k + 1) % sides], rings[i + 1][k]];
        quad(a.p, b.p, c.p, d.p, mat, 0, tone, [a.n, b.n, c.n, d.n]);
      }
    }
  };

  const rivet = (p, n, r = 0.09) => {
    const x = unit(cross(Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], n));
    const y = cross(n, x);
    const ring = (radius, up) => circle(radius, 7).map(([c, s]) => [0, 1, 2].map((k) => p[k] + x[k] * c + y[k] * s + n[k] * up));
    const low = ring(r, 0);
    const high = ring(r * 0.62, r * 0.6);
    const top = [0, 1, 2].map((k) => p[k] + n[k] * r * 0.78);
    const lean = (q, up) => unit([0, 1, 2].map((k) => (q[k] - p[k]) + n[k] * up));
    low.forEach((a, i) => {
      const j = (i + 1) % 7;
      quad(a, low[j], high[j], high[i], PAINT, 0.35, 0.5, [lean(a, 0), lean(low[j], 0), lean(high[j], r * 0.5), lean(high[i], r * 0.5)]);
      tri(high[i], high[j], top, PAINT, 0.7, 0.5, [lean(high[i], r * 0.5), lean(high[j], r * 0.5), n]);
    });
  };
  // Rivets evenly along a line.
  const rivets = (a, b, n, gap = 0.42, r = 0.09) => {
    const count = Math.max(1, Math.round(Math.hypot(...sub(b, a)) / gap));
    for (let i = 0; i <= count; i += 1) rivet([0, 1, 2].map((k) => a[k] + ((b[k] - a[k]) * i) / count), n, r);
  };

  return { data, random, quad, prism, box, drum, rod, pipe, rivet, rivets, circle };
}

export function buildFoot() {
  const { data, prism, box, drum, rod, pipe, rivet, rivets, circle } = workshop();
  const both = [1, -1];

  // An outline seen from above, standing from y0 up to y1. It can shrink (wide, long) and lean on the way up.
  const tower = (plan, y0, y1, { x = 0, wide = 1, long = 1, lean = 0, ...options } = {}) => prism(plan, y1 - y0, {
    ...options,
    place: ([px, pz, up]) => {
      const t = up / (y1 - y0) + 0.5;
      return [x + px * (1 + (long - 1) * t) + lean * t, y0 + t * (y1 - y0), -pz * (1 + (wide - 1) * t)];
    },
  });

  // ---- The sole ----
  prism(SOLE_SHAPE, 0.72, { mat: DARK, bevel: 0.1, place: flat(0.76) });
  // Cleats down both sides and across both ends: the toothed edge you see when it stands.
  both.forEach((side) => {
    for (let x = -3.95; x < 4.7; x += 0.72) box(0.42, 0.46, 0.55, { mat: DARK, bevel: 0.07, place: shift(x, 0.23, side * 2.34) });
  });
  [[5.62, 0.5], [-4.98, 0.5]].forEach(([x, w]) => {
    [-0.96, -0.32, 0.32, 0.96].forEach((z) => box(w, 0.46, 0.38, { mat: DARK, bevel: 0.07, place: shift(x, 0.23, z) }));
  });
  // The panel let into the middle: a plate, a raised frame, a fitting in each corner.
  box(6.1, 3.7, 0.16, { mat: DARK, bevel: 0.3, place: (q) => flat(0.36)([q[0] + SOLE[0], q[1], q[2]]) });
  both.forEach((side) => {
    box(5.4, 0.14, 0.14, { mat: DARK, bevel: 0.03, place: shift(SOLE[0], 0.28, side * 1.74) });
    box(0.14, 0.14, 2.9, { mat: DARK, bevel: 0.03, place: shift(SOLE[0] + side * 2.94, 0.28, 0) });
    both.forEach((end) => {
      drum(0.2, 0.2, { mat: STEEL, sides: 12, bevel: 0.05, place: (q) => flat(0.26)([q[0] + SOLE[0] + end * 2.62, q[1] + side * 1.42, q[2]]) });
    });
    // Two cylinders side by side, let into each end.
    box(1.35, 1.5, 0.2, { mat: DARK, bevel: 0.1, place: (q) => flat(0.34)([q[0] + (side > 0 ? 4.35 : -3.65), q[1], q[2]]) });
    both.forEach((end) => {
      const x = end > 0 ? 4.35 : -3.65;
      rod([x - 0.5, 0.34, side * 0.36], [x + 0.5, 0.34, side * 0.36], 0.22, { mat: STEEL });
      rod([x - 0.62, 0.34, side * 0.36], [x - 0.4, 0.34, side * 0.36], 0.27, { mat: DARK });
      rod([x + 0.4, 0.34, side * 0.36], [x + 0.62, 0.34, side * 0.36], 0.27, { mat: DARK });
    });
  });
  // The hatch: a brass rim round a dark, worn plate.
  drum(1.3, 0.22, { mat: BRASS, bevel: 0.08, sides: 44, place: (q) => flat(0.28)([q[0] + SOLE[0], q[1], q[2]]) });
  drum(1.08, 0.2, { mat: DARK, bevel: 0.05, sides: 44, place: (q) => flat(0.24)([q[0] + SOLE[0], q[1], q[2]]) });
  SOLE_LAMPS.forEach(([x, y, z, r]) => {
    drum(r + 0.09, 0.16, { mat: DARK, bevel: 0.04, sides: 20, place: (q) => flat(y + 0.08)([q[0] + x, q[1] - z, q[2]]) });
    drum(r, 0.12, { mat: LAMP, bevel: 0.03, sides: 20, place: (q) => flat(y + 0.03)([q[0] + x, q[1] - z, q[2]]) });
  });

  // ---- The foot ----
  const plan = [[-4.8, -2.85], [4.5, -2.85], [6.2, -1.6], [6.2, 1.6], [4.5, 2.85], [-4.8, 2.85], [-5.35, 2.3], [-5.35, -2.3]];
  const [low, deck] = [1.5, 2.85];
  tower(plan, 0.5, 1.56, { mat: DARK, bevel: 0.12 });
  tower(plan, low, deck, { long: 0.9, wide: 0.84, lean: -0.2, bevel: 0.16 });
  const up = (y) => (y - low) / (deck - low);
  const toeAt = (y) => 6.2 * (1 - 0.1 * up(y)) - 0.2 * up(y);
  const sideAt = (y) => 2.85 * (1 - 0.16 * up(y));
  const toeOut = [0.855, 0.518, 0];
  rivets([toeAt(1.78), 1.78, -1.4], [toeAt(1.78), 1.78, 1.4], toeOut, 0.31, 0.065);
  rivets([toeAt(2.6), 2.6, -1.25], [toeAt(2.6), 2.6, 1.25], toeOut, 0.31, 0.065);

  // Two loop brackets on the front, with a step between them.
  both.forEach((side) => {
    pipe([[6.0, 1.66, side * 0.95], [6.5, 1.8, side * 0.95], [6.32, 2.94, side * 0.95], [5.62, 3.02, side * 0.95], [5.45, 2.8, side * 0.95]], 0.12, { steps: 22 });
    box(0.3, 0.36, 0.42, { mat: DARK, place: shift(6.05, 1.72, side * 0.95) });
  });
  box(0.36, 0.16, 1.5, { mat: DARK, bevel: 0.04, place: shift(6.12, 1.66, 0) });

  // The lamps on the toe, and the mesh rail round them.
  LAMPS.forEach(([x, y, z, r]) => {
    rod([x - r * 1.5, y, z], [x - 0.03, y, z], r * 1.22, { mat: DARK, sides: 24 });
    rod([x - 0.2, y, z], [x, y, z], r, { mat: LAMP, sides: 24 });
    rod([x - r * 0.8, deck - 0.05, z], [x - r * 0.8, y, z], 0.09, { mat: DARK, sides: 8 });
  });
  const rail = [[3.9, -2.32], [5.0, -2.24], [5.48, -1.75], [5.48, 1.75], [5.0, 2.24], [3.9, 2.32]];
  rail.slice(1).forEach(([x, z], i) => {
    const [x0, z0] = rail[i];
    [0.1, 0.21, 0.32].forEach((y) => rod([x0, deck + y, z0], [x, deck + y, z], 0.02, { mat: DARK, sides: 5 }));
    const posts = Math.max(1, Math.round(Math.hypot(x - x0, z - z0) / 0.3));
    for (let k = 0; k <= posts; k += 1) {
      const [px, pz] = [x0 + ((x - x0) * k) / posts, z0 + ((z - z0) * k) / posts];
      rod([px, deck - 0.04, pz], [px, deck + 0.34, pz], 0.02, { mat: DARK, sides: 5 });
    }
  });

  // The deck: a dark well in front of the ankle, with two pistons up to the shin.
  box(3.1, 3.5, 0.16, { mat: DARK, bevel: 0.2, place: (q) => flat(deck + 0.05)([q[0] + 2.75, q[1], q[2]]) });
  both.forEach((side) => {
    rod([3.75, deck + 0.15, side * 0.85], [1.1, 4.5, side * 0.85], 0.15, { mat: STEEL });
    rod([2.6, 3.65, side * 0.85], [0.9, 4.65, side * 0.85], 0.28);
    box(0.7, 0.42, 0.62, { mat: DARK, place: shift(3.75, deck + 0.16, side * 0.85) });
    pipe([[2.2, 2.9, side * 1.5], [2.5, 3.6, side * 1.6], [1.6, 4.1, side * 1.5], [0.6, 4.1, side * 1.2]], 0.11);
  });

  both.forEach((side) => {
    const out = [0, 0.32, side * 0.947];
    rivets([-4.2, 1.8, side * sideAt(1.8)], [4.15, 1.8, side * sideAt(1.8)], out, 0.36, 0.065);
    rivets([-4.0, 2.62, side * sideAt(2.62)], [3.9, 2.62, side * sideAt(2.62)], out, 0.36, 0.065);
    // The flared skirt along the side.
    prism([[-4.5, 0.62], [3.6, 0.62], [4.75, 1.3], [4.45, 1.74], [-4.1, 1.74], [-4.85, 1.3]], 0.2, {
      bevel: 0.07, place: (q) => [q[0], q[1], q[2] + side * (2.86 + (1.74 - q[1]) * 0.26)],
    });
    rivets([-4.0, 1.54, side * 3.02], [4.0, 1.54, side * 3.02], out, 0.5, 0.07);
    // Slots, a latch and a step.
    const on = (y) => side * (sideAt(y) + 0.05);
    [3.75, 3.25].forEach((x) => box(0.3, 0.13, 0.14, { mat: DARK, bevel: 0.04, place: shift(x, 2.22, on(2.22)) }));
    box(1.7, 0.2, 0.26, { mat: DARK, bevel: 0.05, place: shift(1.5, 2.16, on(2.16)) });
    box(0.42, 0.52, 0.34, { mat: DARK, bevel: 0.07, place: shift(0.5, 2.2, on(2.2)) });
    [-0.35, -0.95, -1.55].forEach((x, i) => box(0.5, 0.36 + i * 0.16, 0.3, { bevel: 0.06, place: shift(x, 2.06 + i * 0.08, on(2.2)) }));
    // The heel bracket: stepped, and higher than the deck.
    prism([[-5.6, 1.3], [-2.9, 1.3], [-2.9, 2.5], [-3.5, 2.9], [-3.8, 3.9], [-4.6, 4.3], [-5.2, 4.0], [-5.6, 3.0]], 0.78, { bevel: 0.12, place: shift(0, 0, side * 2.3) });
    rivet([-4.75, 3.65, side * 2.69], [0, 0, side], 0.13);
    rivet([-4.2, 2.35, side * 2.69], [0, 0, side], 0.13);
    rivet([-5.15, 2.35, side * 2.69], [0, 0, side], 0.13);
  });
  box(1.3, 1.9, 3.9, { mat: DARK, place: shift(-4.8, 2.35, 0) });

  // ---- The ankle ----
  box(4.6, 1.2, 3.1, { mat: DARK, place: shift(-0.9, 3.3, 0) });
  drum(1.3, 3.9, { mat: DARK, bevel: 0.1, place: shift(-0.9, 4.1, 0) });
  const joint = (x, y, z, side, r) => {
    drum(r * 1.08, 0.62, { bevel: 0.16, place: shift(x, y, side * z) });
    drum(r, 0.4, { mat: DARK, bevel: 0.09, place: shift(x, y, side * (z + 0.42)) });
    drum(r * 0.7, 0.3, { bevel: 0.08, place: shift(x, y, side * (z + 0.56)) });
    drum(r * 0.2, 0.4, { mat: STEEL, sides: 6, bevel: 0.05, place: shift(x, y, side * (z + 0.66)) });
    circle(r * 0.85, 6).forEach(([dx, dy]) => drum(r * 0.11, 0.3, { mat: STEEL, sides: 6, bevel: 0.04, place: shift(x + dx, y + dy, side * (z + 0.66)) }));
  };
  // A big bolted disc on the side you see, a smaller one behind.
  joint(-0.9, 4.75, 2.25, 1, 1.42);
  joint(-0.9, 4.6, 2.2, -1, 1.0);

  // ---- The shin: a slab, widest at the ankle ----
  const [shinLow, shinTop] = [3.95, 12.2];
  const shin = [[-2.1, -2.25], [1.75, -2.25], [2.6, -1.4], [2.6, 1.4], [1.75, 2.25], [-2.1, 2.25], [-2.65, 1.7], [-2.65, -1.7]];
  tower(shin, shinLow, shinTop, { x: -0.9, long: 0.58, wide: 0.6, lean: 0.1, bevel: 0.16 });
  tower(shin, shinLow - 0.22, shinLow + 0.5, { x: -0.9, bevel: 0.18 });
  const along = (y) => (y - shinLow) / (shinTop - shinLow);
  const faceAt = (y) => 1.7 - along(y) * 0.99;
  const flankAt = (y) => 2.25 * (1 - 0.4 * along(y));
  const faceOut = [0.993, 0.119, 0];
  // Things on the front face: drawn facing you (x across, y up), standing out along z.
  const onFace = (y, z, out = 0) => (q) => [faceAt(y + q[1]) + q[2] + out, y + q[1], z - q[0]];

  // The raised front plate and its rows of rivets.
  prism([[-1.2, 0], [1.2, 0], [0.86, 6.9], [-0.86, 6.9]], 0.2, { bevel: 0.07, place: onFace(4.75, 0, 0.06) });
  both.forEach((side) => rivets([faceAt(4.95) + 0.16, 4.95, side * 1.04], [faceAt(11.4) + 0.16, 11.4, side * 0.73], faceOut, 0.34, 0.06));
  box(2.5, 0.34, 0.42, { bevel: 0.1, place: onFace(4.55, 0, 0.1) });
  both.forEach((side) => {
    // Upright wedge fins.
    prism([[0, 0], [0.82, 0], [0.82, 0.32], [0.24, 1.9], [0, 1.9]], 0.4, { bevel: 0.07, place: (q) => [faceAt(4.85 + q[1]) + 0.1 + q[0], 4.85 + q[1], q[2] + side * 0.78] });
    // The two bars over the round plate.
    box(0.17, 1.5, 0.17, { mat: DARK, bevel: 0.05, place: onFace(8.25, side * 0.3, 0.36) });
    box(0.1, 0.46, 0.1, { mat: DARK, bevel: 0.03, place: onFace(9.75, side * 0.14, 0.17) });
  });
  // The little ladder between the fins, then the round plate on its hinge.
  box(0.86, 1.5, 0.1, { mat: DARK, bevel: 0.03, place: onFace(5.95, 0, 0.2) });
  [5.5, 5.9, 6.3].forEach((y) => box(0.5, 0.1, 0.16, { mat: STEEL, bevel: 0.03, place: onFace(y, 0, 0.28) }));
  drum(0.84, 0.2, { bevel: 0.07, sides: 36, place: onFace(8.45, 0, 0.22) });
  box(1.3, 0.28, 0.4, { mat: DARK, bevel: 0.08, place: onFace(7.48, 0, 0.3) });

  both.forEach((side) => {
    const out = [0, 0.11, side * 0.994];
    [[0.75, 0.0], [-2.65, -2.1]].forEach(([from, to]) => {
      rivets([from, 5.0, side * flankAt(5.0)], [to, 11.8, side * flankAt(11.8)], out, 0.36, 0.06);
    });
    rivets([-2.3, 8.2, side * flankAt(8.2)], [0.35, 8.2, side * flankAt(8.2)], out, 0.36, 0.06);
    [7.2, 9.4].forEach((y) => {
      box(0.5, 0.56, 0.3, { mat: DARK, bevel: 0.07, place: shift(-0.2, y, side * (flankAt(y) + 0.1)) });
      drum(0.13, 0.24, { mat: STEEL, sides: 10, bevel: 0.04, place: shift(-0.2, y, side * (flankAt(y) + 0.3)) });
    });
    // The drum near the top of the shin.
    drum(0.78, 1.0, { bevel: 0.1, place: shift(-0.75, 11.2, side * 1.6) });
    drum(0.86, 0.34, { mat: DARK, bevel: 0.07, place: shift(-0.75, 11.2, side * 2.1) });
  });

  // ---- The knee and the thigh, for the leg standing far off ----
  box(1.5, 1.3, 0.5, { mat: DARK, bevel: 0.12, place: onFace(11.75, 0, 0.1) });
  both.forEach((side) => [11.4, 12.1].forEach((y) => box(0.22, 0.22, 0.2, { mat: STEEL, bevel: 0.04, place: onFace(y, side * 0.48, 0.4) })));
  box(2.5, 1.9, 2.3, { bevel: 0.3, place: shift(-0.75, 13.2, 0) });
  both.forEach((side) => joint(-0.75, 13.2, 1.3, side, 0.78));
  rod([-0.75, 14.0, 0], [-0.75, 22, 0], 1.12, { sides: 28 });
  rod([-0.75, 14.5, 0], [-0.75, 14.9, 0], 1.32, { sides: 28 });
  pipe([[-0.75, 14.6, -1.3], [-0.6, 15.4, -2.1], [-0.9, 18.5, -2.6], [-0.75, 21.5, -1.4]], 0.17);

  return new Float32Array(data);
}

// Small things on the ground that show how big the foot is: stakes, the wire strung between them, crossed beams,
// and bare trees further off in the fog.
export function buildGround() {
  const { data, random, rod, pipe } = workshop();
  const stakes = [];
  for (let x = -24; x <= 24; x += 1.9) stakes.push([x + (random() - 0.5) * 0.9, 0.55 + random() * 0.55, -3.4 + (random() - 0.5) * 0.8, (random() - 0.5) * 0.4]);
  stakes.forEach(([x, h, z, lean]) => rod([x, -0.1, z], [x + lean, h, z], 0.055, { mat: WOOD, sides: 7 }));
  stakes.slice(1).forEach(([x, h, z, lean], i) => {
    const [x0, h0, z0, lean0] = stakes[i];
    [0.9, 0.55].forEach((k) => {
      const a = [x0 + lean0 * k, h0 * k, z0];
      const b = [x + lean * k, h * k, z];
      pipe([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.12, (z + z0) / 2], b], 0.016, { mat: WOOD, steps: 6, sides: 3 });
    });
  });

  [-15.5, -10.4, 8.6, 13.2, 19.5].forEach((x) => {
    [[0.8, 0.5], [-0.8, 0.45], [0.05, -0.9]].forEach(([dx, dz]) => {
      rod([x - dx, -0.1, -2.6 - dz], [x + dx, 1.25, -2.6 + dz], 0.08, { mat: WOOD, sides: 5 });
    });
  });

  const branch = (from, angle, length, r, left) => {
    const to = [from[0] + Math.sin(angle) * length, from[1] + Math.cos(angle) * length, from[2] + (random() - 0.5) * 0.6];
    rod(from, to, r, { mat: WOOD, sides: 5 });
    if (left === 0) return;
    const forks = left > 2 ? 2 : 2 + Math.round(random());
    for (let i = 0; i < forks; i += 1) {
      branch(to, angle + (i - (forks - 1) / 2) * 0.75 + (random() - 0.5) * 0.5, length * (0.55 + random() * 0.25), r * 0.62, left - 1);
    }
  };
  [[-19, -10, 2.0], [-12.5, -14, 2.4], [-7, -11, 1.5], [6.5, -13, 2.0], [23, -12, 2.5], [31, -15, 2.2]].forEach(([x, z, size]) => {
    branch([x, -0.1, z], (random() - 0.5) * 0.25, size, size * 0.07, 4);
  });
  return new Float32Array(data);
}

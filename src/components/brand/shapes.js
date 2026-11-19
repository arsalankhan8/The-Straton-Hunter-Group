/**
 * Geometry of the StratonHunter mark on a 100×100 grid, traced from the logo.
 * A square cut by a rising S-curve: green field (top-left), red sliver
 * (bottom-left) and navy wedge (right). Reused by every brand shape.
 */
export const MARK = {
  green: 'M0 0H96C82 9 72 24 63 39C50 62 32 79 0 75Z',
  red: 'M0 85C22 88 46 80 58 61C48 79 37 92 25 100H0Z',
  navy: 'M100 6V100H40C58 84 71 64 78 42C84 27 91 15 100 6Z',
  /** The white gap between the fields — the "growth curve". */
  swoosh: 'M20 100C42 86 62 62 71 40C79 21 87 8 98 0',
};

/**
 * The same rising S-curve stretched across a wide band (viewBox 1000×100),
 * shared by <CurveEdge> and the Approach growth line.
 * Low on the left, steep in the middle, high on the right.
 */
export const BAND_CURVE = { p0: [0, 92], c1: [380, 96], c2: [640, 70], p1: [1000, 6] };
export const bandCurvePath = ({ p0, c1, c2, p1 } = BAND_CURVE) => `M${p0} C${c1} ${c2} ${p1}`;

/** y (0–100) of the band curve at a given x (0–1000), by sampling the cubic. */
export function bandCurveY(x, { p0, c1, c2, p1 } = BAND_CURVE) {
  const at = (t, a, b, c, d) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0; i <= 400; i += 1) {
    const t = i / 400;
    const d = Math.abs(at(t, p0[0], c1[0], c2[0], p1[0]) - x);
    if (d < bestDist) {
      bestDist = d;
      best = t;
    }
  }
  return at(best, p0[1], c1[1], c2[1], p1[1]);
}

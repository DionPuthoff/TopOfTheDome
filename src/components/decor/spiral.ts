/**
 * Geometry for the Haze Bloom spiral: wedge-shaped bands that twist
 * logarithmically out from a center point, like a 70s hypno-poster.
 */
const cache = new Map<string, string[]>();

export function spiralPaths(cx: number, cy: number, R: number, bands: number, twist = 2, steps = 72): string[] {
  const key = [cx, cy, R, bands, twist, steps].join(",");
  const hit = cache.get(key);
  if (hit) return hit;

  const edge = (t: number): [number, number][] => {
    const pts: [number, number][] = [];
    for (let s = 0; s <= steps; s++) {
      const r = (R * s) / steps;
      const a = t + twist * Math.log1p(r / 60);
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return pts;
  };

  const out: string[] = [];
  for (let i = 0; i < bands; i++) {
    const e1 = edge((2 * Math.PI * i) / bands);
    const e2 = edge((2 * Math.PI * (i + 1)) / bands).reverse();
    out.push("M" + [...e1, ...e2].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + "Z");
  }
  cache.set(key, out);
  return out;
}

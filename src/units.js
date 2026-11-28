// Each unit: factor to the base unit of its category. Temperature is handled separately.
export const CATEGORIES = {
  length: { base: 'm', units: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344, nmi: 1852 } },
  mass: { base: 'kg', units: { mg: 1e-6, g: 0.001, kg: 1, t: 1000, oz: 0.028349523125, lb: 0.45359237, st: 6.35029318 } },
  volume: { base: 'l', units: { ml: 0.001, l: 1, m3: 1000, tsp: 0.00492892159375, tbsp: 0.01478676478125, cup: 0.2365882365, pt: 0.473176473, qt: 0.946352946, gal: 3.785411784 } },
  area: { base: 'm2', units: { cm2: 0.0001, m2: 1, ha: 10000, km2: 1e6, in2: 0.00064516, ft2: 0.09290304, ac: 4046.8564224, mi2: 2589988.110336 } },
  speed: { base: 'm/s', units: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, kn: 1852 / 3600, 'ft/s': 0.3048 } },
  time: { base: 's', units: { ms: 0.001, s: 1, min: 60, h: 3600, d: 86400, wk: 604800 } },
  data: { base: 'B', units: { B: 1, KB: 1000, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 1024, MiB: 1048576, GiB: 1073741824 } },
  temperature: { base: 'K', units: { C: 1, F: 1, K: 1 } },
};
const toK = { C: (v) => v + 273.15, F: (v) => ((v - 32) * 5) / 9 + 273.15, K: (v) => v };
const fromK = { C: (k) => k - 273.15, F: (k) => ((k - 273.15) * 9) / 5 + 32, K: (k) => k };
export const categoryOf = (u) => Object.keys(CATEGORIES).find((c) => u in CATEGORIES[c].units);
export function convert(value, from, to) {
  const c = categoryOf(from);
  if (!c) throw new Error('Unknown unit: ' + from);
  if (categoryOf(to) !== c) throw new Error(categoryOf(to) ? `Cannot convert ${from} to ${to}` : 'Unknown unit: ' + to);
  if (!Number.isFinite(value)) throw new Error('Not a number');
  if (c === 'temperature') return fromK[to](toK[from](value));
  const u = CATEGORIES[c].units; return (value * u[from]) / u[to];
}
export function format(n, digits = 6) {
  if (n === 0) return '0';
  const a = Math.abs(n); if (a >= 1e12 || a < 1e-6) return n.toExponential(3);
  return String(Number(n.toPrecision(digits)));
}
export function parseQuery(text) {
  const m = text.trim().match(/^(-?\d+(?:\.\d+)?)\s*([A-Za-z/0-9]+)\s+(?:to|in|->)\s+([A-Za-z/0-9]+)$/);
  if (!m) throw new Error('Try something like: 5 km to mi');
  return { value: Number(m[1]), from: m[2], to: m[3] };
}
export const table = (value, from) => { const c = categoryOf(from); return Object.keys(CATEGORIES[c].units).filter((u) => u !== from).map((u) => ({ unit: u, value: convert(value, from, u) })); };

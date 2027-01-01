const MULTI_STOPS = [
  { stop: 1.0, rgb: [255, 215, 0] },
  { stop: 1.5, rgb: [255, 59, 48] },
  { stop: 2.0, rgb: [250, 204, 21] },
  { stop: 3.0, rgb: [255, 77, 166] },
  { stop: 5.0, rgb: [0, 191, 255] },
  { stop: 10.0, rgb: [57, 255, 20] },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const theme = ([r, g, b]: number[]) => ({ rgb: [r, g, b], color: `rgb(${r}, ${g}, ${b})`, rgba: `rgba(${r}, ${g}, ${b}, 0.42)` });

export function getSmoothMultiTheme(val: number) {
  if (val <= MULTI_STOPS[0].stop) return theme(MULTI_STOPS[0].rgb);
  for (let i = 0; i < MULTI_STOPS.length - 1; i++) {
    const curr = MULTI_STOPS[i];
    const next = MULTI_STOPS[i + 1];
    if (val <= next.stop) {
      const rawT = (val - curr.stop) / (next.stop - curr.stop);
      const t = rawT * rawT * (3 - 2 * rawT);
      return theme(curr.rgb.map((c, k) => Math.round(lerp(c, next.rgb[k], t))));
    }
  }
  return theme(MULTI_STOPS[MULTI_STOPS.length - 1].rgb);
}

export function getMultiTier(val: number) {
  const { color, rgba } = getSmoothMultiTheme(val);
  const cls = val < 1.5 ? "t0" : val < 2 ? "t1" : val < 3 ? "t2" : val < 5 ? "t3" : val < 10 ? "t4" : "t5";
  return { cls, color, rgba };
}

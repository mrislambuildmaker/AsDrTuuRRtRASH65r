const MULTI_TIERS = [
  { min: 1.0, rgb: [0, 191, 255] },       // 1.00x - 1.99x Cyan
  { min: 2.0, rgb: [57, 255, 20] },       // 2.00x - 4.99x Green
  { min: 5.0, rgb: [250, 204, 21] },      // 5.00x - 9.99x Yellow
  { min: 10.0, rgb: [255, 215, 0] },      // 10.00x - 49.99x Gold
  { min: 50.0, rgb: [255, 77, 166] },     // 50.00x - 99.99x Pink
  { min: 100.0, rgb: [255, 59, 48] },     // 100.00x and above Red
];

const theme = ([r, g, b]: number[]) => ({
  rgb: [r, g, b],
  color: `rgb(${r}, ${g}, ${b})`,
  rgba: `rgba(${r}, ${g}, ${b}, 0.42)`,
});

function getTierIndex(val: number) {
  if (val < 2) return 0;
  if (val < 5) return 1;
  if (val < 10) return 2;
  if (val < 50) return 3;
  if (val < 100) return 4;
  return 5;
}

export function getSmoothMultiTheme(val: number) {
  return theme(MULTI_TIERS[getTierIndex(val)].rgb);
}

export function getMultiTier(val: number) {
  const index = getTierIndex(val);
  const { color, rgba } = getSmoothMultiTheme(val);
  return { cls: `t${index}`, color, rgba };
}

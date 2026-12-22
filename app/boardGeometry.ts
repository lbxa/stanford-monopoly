export const playerColors = ['#b41832', '#2060b2', '#14804a', '#d77a00', '#7942ad', '#047e88'];

// The 12-unit board has 1½-unit corners and nine regular spaces per side.
export function tile(id: number) {
  const side = Math.floor(id / 10);
  const offset = id % 10;
  const along = offset === 0 ? 5.25 : 5 - offset;
  return {
    x: [along, -5.25, -along, 5.25][side],
    z: [5.25, along, -5.25, -along][side],
    angle: side * Math.PI / 2,
    width: offset === 0 ? 1.5 : 1,
  };
}

const tiles = Array.from({length: 40}, (_, i) => tile(i));

export function locate(x: number, z: number) {
  const index = tiles.findIndex((t,i) =>
    Math.abs(x - t.x) <= (i % 20 < 10 ? t.width : 1.5) / 2 &&
    Math.abs(z - t.z) <= (i % 20 < 10 ? 1.5 : t.width) / 2);
  return index === -1 ? null : index;
}

export function heatColor(share: number) {
  // Fixed bins keep colors comparable across model changes.
  if (share >= .04) return '#86142a';
  if (share >= .03) return '#c32d37';
  if (share >= .026) return '#e75540';
  if (share >= .022) return '#f69862';
  if (share >= .018) return '#fac699';
  return '#ffebd6';
}

// Place each project in the shortest column so the masonry stays balanced
// and the numbering reads left to right.
export function distributeInColumns(items, columnCount) {
  const columns = Array.from({ length: columnCount }, () => []);
  const heights = new Array(columnCount).fill(0);
  items.forEach((project, index) => {
    const target = heights.indexOf(Math.min(...heights));
    columns[target].push({ project, index });
    heights[target] += project.height / project.width + 0.3;
  });
  return columns;
}

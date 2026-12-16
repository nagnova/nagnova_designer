// Hauteur relative d'une carte (visuel + légende).
const cardHeight = (project) => project.height / project.width + 0.3;

// Écart de hauteur entre la colonne la plus haute et la plus basse.
function columnGap(items, columnCount) {
  const heights = distributeInColumns(items, columnCount).map((column) =>
    column.reduce((sum, { project }) => sum + cardHeight(project), 0),
  );
  return Math.max(...heights) - Math.min(...heights);
}

// Nombre de projets à montrer avant « Voir plus » : autour de `base`, celui
// dont les colonnes finissent le plus à la même hauteur. Tout est montré s'il
// ne resterait qu'un ou deux projets cachés.
export function pickVisibleCount(items, columnCount, base) {
  if (items.length <= base + 2) return items.length;
  let best = base;
  let bestGap = columnGap(items.slice(0, base), columnCount);
  for (let count = base - 2; count <= base + 2; count += 1) {
    if (count < 1 || count === base || count > items.length - 2) continue;
    const gap = columnGap(items.slice(0, count), columnCount);
    if (gap < bestGap - 0.05) {
      best = count;
      bestGap = gap;
    }
  }
  return best;
}

// Place each project in the shortest column so the masonry stays balanced
// and the numbering reads left to right.
export function distributeInColumns(items, columnCount) {
  const columns = Array.from({ length: columnCount }, () => []);
  const heights = new Array(columnCount).fill(0);
  items.forEach((project, index) => {
    const target = heights.indexOf(Math.min(...heights));
    columns[target].push({ project, index });
    heights[target] += cardHeight(project);
  });
  return columns;
}

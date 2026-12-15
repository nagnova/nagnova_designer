import { useEffect, useState } from "react";

// Colonnes de la galerie : 3 sur ordinateur, 2 sur tablette, 1 sur téléphone.
// Garder ces seuils alignés sur les media queries du portfolio (App.css).
const ONE_COLUMN_QUERY = "(max-width: 560px)";
const TWO_COLUMNS_QUERY = "(max-width: 960px)";

const readCount = () => {
  if (window.matchMedia(ONE_COLUMN_QUERY).matches) return 1;
  if (window.matchMedia(TWO_COLUMNS_QUERY).matches) return 2;
  return 3;
};

export default function useColumnCount() {
  const [count, setCount] = useState(readCount);
  useEffect(() => {
    const queries = [ONE_COLUMN_QUERY, TWO_COLUMNS_QUERY].map((query) =>
      window.matchMedia(query),
    );
    const update = () => setCount(readCount());
    queries.forEach((media) => media.addEventListener("change", update));
    return () =>
      queries.forEach((media) => media.removeEventListener("change", update));
  }, []);
  return count;
}

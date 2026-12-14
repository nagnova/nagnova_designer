import { useEffect, useState } from "react";

const TWO_COLUMNS_QUERY = "(max-width: 960px)";

export default function useColumnCount() {
  const [count, setCount] = useState(() =>
    window.matchMedia(TWO_COLUMNS_QUERY).matches ? 2 : 3,
  );
  useEffect(() => {
    const media = window.matchMedia(TWO_COLUMNS_QUERY);
    const update = () => setCount(media.matches ? 2 : 3);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return count;
}

import { useEffect, useRef, useState } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const easeOutCubic = (t) => 1 - (1 - t) ** 3;

// Nombre qui défile jusqu'à sa valeur : à l'apparition à l'écran (depuis 0),
// puis à chaque changement de valeur (depuis la précédente).
// repeat : repart de 0 à chaque retour à l'écran, vers le haut ou le bas.
export default function useCountUp(target, { duration = 900, repeat = false } = {}) {
  const elementRef = useRef(null);
  const valueRef = useRef(0);
  const [seen, setSeen] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !("IntersectionObserver" in window)) {
      setSeen(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6) {
          setSeen(true);
          if (!repeat) observer.disconnect();
        } else if (repeat && !entry.isIntersecting) {
          // Hors écran : remettre à zéro pour recompter au retour.
          setSeen(false);
          valueRef.current = 0;
          setValue(0);
        }
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [repeat]);

  useEffect(() => {
    if (!seen) return undefined;
    const from = valueRef.current;
    const update = (next) => {
      valueRef.current = next;
      setValue(next);
    };
    if (from === target || window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      update(target);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      update(Math.round(from + (target - from) * easeOutCubic(progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, target, duration]);

  return [elementRef, value];
}

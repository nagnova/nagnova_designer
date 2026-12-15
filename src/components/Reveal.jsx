import { useEffect, useRef, useState } from "react";

// Apparition au défilement, sur tout le site.
// - Par défaut (repeat) : l'élément se masque quand il sort complètement de
//   l'écran et rejoue son animation à chaque retour, en descendant comme en
//   remontant (il arrive du côté par lequel il entre : data-from="top|bottom").
// - repeat={false} : une seule apparition, la première fois.
export default function Reveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
  repeat = true,
  ...props
}) {
  const [visible, setVisible] = useState(false);
  const [from, setFrom] = useState("bottom");
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const frame = immediate
      ? window.requestAnimationFrame(() => setVisible(true))
      : null;

    let showFrame = null;
    const observer = repeat
      ? new IntersectionObserver(
          ([entry]) => {
            window.cancelAnimationFrame(showFrame);
            // Côté de l'écran où se trouve l'élément : celui d'où il arrive.
            const side =
              entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0)
                ? "top"
                : "bottom";
            setFrom(side);
            // Assez visible : 12 % de l'élément, ou un quart de l'écran pour
            // les blocs plus hauts que l'écran.
            const shown =
              entry.intersectionRatio >= 0.12 ||
              entry.intersectionRect.height >=
                (entry.rootBounds?.height ?? window.innerHeight) * 0.25;
            if (shown) {
              // Laisser d'abord s'appliquer la position de départ (après un
              // défilement rapide, l'élément a pu changer de côté sans être vu).
              showFrame = window.requestAnimationFrame(() => {
                showFrame = window.requestAnimationFrame(() => setVisible(true));
              });
            } else if (!entry.isIntersecting) {
              setVisible(false);
            }
          },
          { threshold: [0, 0.05, 0.12, 0.25, 0.5] },
        )
      : new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setVisible(true);
              observer.disconnect();
            }
          },
          { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
        );
    observer.observe(element);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(showFrame);
      observer.disconnect();
    };
  }, [immediate, repeat]);

  return (
    <div
      ref={elementRef}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
      data-from={repeat ? from : undefined}
      {...props}
    >
      {children}
    </div>
  );
}

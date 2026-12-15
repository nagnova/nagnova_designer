import { useEffect, useRef, useState } from "react";

// Distance (px) à partir de laquelle un appui devient un glissement.
const DRAG_THRESHOLD = 6;

// Barre horizontale que l'on peut faire glisser : au doigt (défilement natif)
// comme à la souris ou au stylet. Un glissement n'active pas le bouton sous le
// pointeur ; un simple clic, si. Indique aussi s'il reste du contenu caché de
// chaque côté, pour afficher les fondus et la flèche.
export default function useDragScroll() {
  const scrollerRef = useRef(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    const updateEdges = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      const next = {
        start: scroller.scrollLeft > 6,
        end: max > 6 && scroller.scrollLeft < max - 6,
      };
      setEdges((previous) =>
        previous.start === next.start && previous.end === next.end
          ? previous
          : next,
      );
    };

    let press = null;
    let suppressClick = false;

    const onPointerDown = (event) => {
      // Le doigt utilise le défilement natif du navigateur.
      if (event.pointerType === "touch" || event.button !== 0) return;
      if (scroller.scrollWidth <= scroller.clientWidth) return;
      press = {
        id: event.pointerId,
        x: event.clientX,
        scrollLeft: scroller.scrollLeft,
        moved: false,
      };
    };
    const onPointerMove = (event) => {
      if (!press || event.pointerId !== press.id) return;
      const dx = event.clientX - press.x;
      if (!press.moved && Math.abs(dx) < DRAG_THRESHOLD) return;
      if (!press.moved) {
        press.moved = true;
        scroller.setPointerCapture(event.pointerId);
        setDragging(true);
      }
      scroller.scrollLeft = press.scrollLeft - dx;
    };
    const endPress = (event) => {
      if (!press || event.pointerId !== press.id) return;
      if (press.moved) {
        suppressClick = true;
        // Le clic suit immédiatement le relâchement ; sinon on l'oublie.
        window.setTimeout(() => {
          suppressClick = false;
        }, 0);
        setDragging(false);
      }
      press = null;
    };
    const onClickCapture = (event) => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    };

    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(scroller);
    if (scroller.firstElementChild) observer.observe(scroller.firstElementChild);
    scroller.addEventListener("scroll", updateEdges, { passive: true });
    scroller.addEventListener("pointerdown", onPointerDown);
    scroller.addEventListener("pointermove", onPointerMove);
    scroller.addEventListener("pointerup", endPress);
    scroller.addEventListener("pointercancel", endPress);
    scroller.addEventListener("click", onClickCapture, true);
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", updateEdges);
      scroller.removeEventListener("pointerdown", onPointerDown);
      scroller.removeEventListener("pointermove", onPointerMove);
      scroller.removeEventListener("pointerup", endPress);
      scroller.removeEventListener("pointercancel", endPress);
      scroller.removeEventListener("click", onClickCapture, true);
    };
  }, []);

  // Faire défiler d'environ une page de filtres (flèche ›).
  const scrollByPage = (direction) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollBy({
      left: direction * scroller.clientWidth * 0.7,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return { scrollerRef, edges, dragging, scrollByPage };
}

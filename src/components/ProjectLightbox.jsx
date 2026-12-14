import { useEffect, useRef } from "react";
import { pad2 } from "../lib/format.js";
import ZoomableImage from "./ZoomableImage.jsx";

// Aperçu plein écran d'une réalisation : zoom, navigation clavier et balayage.
export default function ProjectLightbox({
  project,
  index,
  total,
  closing,
  language,
  t,
  onRequestClose,
  onClosed,
  onStep,
}) {
  const dialogRef = useRef(null);
  const open = project != null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onStep]);

  return (
    <dialog
      ref={dialogRef}
      className={`portfolio-lightbox${closing ? " is-closing" : ""}`}
      aria-labelledby="portfolio-lightbox-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onRequestClose();
      }}
      onClose={onClosed}
    >
      {project && (
        <>
          <div className="portfolio-lightbox-top">
            <p className="portfolio-lightbox-counter">
              <strong>{pad2(index + 1)}</strong>
              {" / "}
              {pad2(total)}
            </p>
            <p className="portfolio-lightbox-hint">
              <span className="hint-pointer">{t.zoomHint}</span>
              <span className="hint-touch">{t.zoomHintTouch}</span>
            </p>
            <button
              type="button"
              className="portfolio-lightbox-close"
              aria-label={t.close}
              onClick={onRequestClose}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="portfolio-lightbox-stage">
            <ZoomableImage
              key={project.id}
              src={`/realisations/${project.image}`}
              hdSrc={`/realisations/hd/${project.image}`}
              alt={project[language][0]}
              width={project.width}
              height={project.height}
              labels={t}
              onSwipe={onStep}
            />
            {total > 1 && (
              <>
                <button
                  type="button"
                  className="portfolio-lightbox-nav is-prev"
                  aria-label={t.previous}
                  onClick={() => onStep(-1)}
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  className="portfolio-lightbox-nav is-next"
                  aria-label={t.next}
                  onClick={() => onStep(1)}
                >
                  <span aria-hidden="true">→</span>
                </button>
              </>
            )}
          </div>
          <div className="portfolio-lightbox-caption">
            <p className="portfolio-lightbox-category">
              {t.categories[project.category]}
              {project.concept && (
                <span className="portfolio-badge">{t.concept}</span>
              )}
            </p>
            <h2 id="portfolio-lightbox-title">{project[language][0]}</h2>
            <p className="portfolio-lightbox-description">
              {project[language][1]}
            </p>
          </div>
        </>
      )}
    </dialog>
  );
}

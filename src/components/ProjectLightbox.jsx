import { useEffect, useRef, useState } from "react";
import { whatsappLink } from "../data/site.js";
import { pad2 } from "../lib/format.js";
import ZoomableImage from "./ZoomableImage.jsx";

// Fiche d'une réalisation : grand visuel zoomable, galerie du projet et
// informations. Navigation clavier (flèches), balayage et bouton retour.
export default function ProjectLightbox({
  project,
  index,
  total,
  direction,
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
        <ProjectDetail
          key={project.id}
          project={project}
          index={index}
          total={total}
          direction={direction}
          language={language}
          t={t}
          onRequestClose={onRequestClose}
          onStep={onStep}
        />
      )}
    </dialog>
  );
}

// Contenu remonté à chaque projet : le visuel affiché repart du premier.
function ProjectDetail({
  project,
  index,
  total,
  direction,
  language,
  t,
  onRequestClose,
  onStep,
}) {
  const [visualIndex, setVisualIndex] = useState(0);
  // Sens du glissement de l'image : projet suivant / précédent, ou miniature.
  const [slide, setSlide] = useState(direction);
  const [title, description] = project[language];
  const details = project.details?.[language] ?? {};
  const visuals = [
    { image: project.image, width: project.width, height: project.height },
    ...(project.gallery ?? []),
  ];
  const visual = visuals[visualIndex];

  return (
    <>
      <div className="lightbox-bar">
        <p className="portfolio-lightbox-counter">
          <strong className="lightbox-counter-current" key={index}>
            {pad2(index + 1)}
          </strong>
          {" / "}
          {pad2(total)}
        </p>
        <button
          type="button"
          className="portfolio-lightbox-close"
          aria-label={t.close}
          onClick={onRequestClose}
        >
          <span className="lightbox-close-label">{t.closeShort}</span>
          <span className="lightbox-close-icon" aria-hidden="true">
            ×
          </span>
        </button>
      </div>

      <div className="lightbox-media" data-slide={Math.sign(slide)}>
        <div className="portfolio-lightbox-stage">
          <ZoomableImage
            key={`${project.id}-${visualIndex}`}
            src={`/realisations/${visual.image}`}
            hdSrc={`/realisations/hd/${visual.image}`}
            alt={
              visuals.length > 1
                ? `${title} — ${visualIndex + 1}/${visuals.length}`
                : title
            }
            width={visual.width}
            height={visual.height}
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

        {visuals.length > 1 && (
          <div
            className="lightbox-thumbs"
            role="group"
            aria-label={t.projectGallery}
          >
            {visuals.map((item, itemIndex) => (
              <button
                key={item.image}
                type="button"
                className="lightbox-thumb"
                aria-pressed={itemIndex === visualIndex}
                aria-label={t.showVisual(itemIndex + 1, visuals.length)}
                style={{ "--i": itemIndex }}
                onClick={() => {
                  setSlide(itemIndex - visualIndex);
                  setVisualIndex(itemIndex);
                }}
              >
                <img
                  src={`/realisations/${item.image}`}
                  alt=""
                  width={item.width}
                  height={item.height}
                  decoding="async"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lightbox-info">
        <p className="portfolio-lightbox-category">
          {t.categories[project.category]}
          {project.concept && (
            <span className="portfolio-badge">{t.concept}</span>
          )}
        </p>
        <h2 id="portfolio-lightbox-title">{title}</h2>

        <dl className="lightbox-facts">
          <div>
            <dt>{t.projectDescription}</dt>
            <dd>{description}</dd>
          </div>
          {details.objective && (
            <div>
              <dt>{t.projectObjective}</dt>
              <dd>{details.objective}</dd>
            </div>
          )}
          {details.solution && (
            <div>
              <dt>{t.projectSolution}</dt>
              <dd>{details.solution}</dd>
            </div>
          )}
          {visuals.length > 1 && (
            <div>
              <dt>{t.projectGallery}</dt>
              <dd>{t.visuals(visuals.length)}</dd>
            </div>
          )}
        </dl>

        <p className="portfolio-lightbox-hint">
          <span className="hint-pointer">{t.zoomHint}</span>
          <span className="hint-touch">{t.zoomHintTouch}</span>
        </p>
      </div>

      <div className="lightbox-actions">
        <a
          className="button button-primary"
          href={whatsappLink(t.projectWhatsapp(title))}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.projectCta} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </>
  );
}

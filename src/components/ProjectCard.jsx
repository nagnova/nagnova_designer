import { useCallback, useState } from "react";
import { pad2 } from "../lib/format.js";

// Carte d'une réalisation : le visuel garde ses proportions d'origine et
// reste l'élément dominant ; numéro, titre et catégorie l'accompagnent.
export default function ProjectCard({ project, index, language, t, onOpen }) {
  const [loaded, setLoaded] = useState(false);
  // Une image déjà en cache peut être chargée avant que React n'écoute load.
  const imageRef = useCallback((image) => {
    if (image?.complete && image.naturalWidth > 0) setLoaded(true);
  }, []);
  const [title] = project[language];
  const visualCount = 1 + (project.gallery?.length ?? 0);
  const label = project.concept ? `${title} (${t.concept})` : title;

  return (
    <button
      type="button"
      className="project-card"
      aria-label={`${t.open} : ${label}`}
      onClick={onOpen}
    >
      <span
        className={`project-card-media${loaded ? " is-loaded" : ""}`}
        style={{ aspectRatio: `${project.width} / ${project.height}` }}
      >
        <img
          ref={imageRef}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          src={`/realisations/${project.image}`}
          alt=""
          width={project.width}
          height={project.height}
          loading="lazy"
          decoding="async"
        />
        <span className="project-card-index" aria-hidden="true">
          {pad2(index + 1)}
        </span>
        {visualCount > 1 && (
          <span className="project-card-count" aria-hidden="true">
            {t.visuals(visualCount)}
          </span>
        )}
        <span className="project-card-overlay" aria-hidden="true">
          <span className="project-card-view">
            {t.view} <span className="project-card-arrow">↗</span>
          </span>
        </span>
      </span>
      <span className="project-card-meta" aria-hidden="true">
        <span className="project-card-title">
          <span className="project-card-title-text">{title}</span>
        </span>
        <span className="project-card-category">
          {t.categories[project.category]}
        </span>
        {project.concept && (
          <span className="portfolio-badge">{t.concept}</span>
        )}
      </span>
    </button>
  );
}

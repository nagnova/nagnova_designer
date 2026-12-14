import { useCallback, useEffect, useMemo, useState } from "react";
import { categoryCounts, projects } from "../data/projects.js";
import { LIGHTBOX_STATE, PORTFOLIO_FILTER_EVENT } from "../data/site.js";
import useColumnCount from "../hooks/useColumnCount.js";
import { pad2 } from "../lib/format.js";
import { distributeInColumns } from "../lib/masonry.js";
import ProjectLightbox from "./ProjectLightbox.jsx";
import Reveal from "./Reveal.jsx";

const releaseHistoryEntry = () => {
  if (window.history.state?.[LIGHTBOX_STATE]) window.history.back();
};

export default function Portfolio({ t, language }) {
  const [category, setCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(null);
  const [closingProject, setClosingProject] = useState(false);
  const columnCount = useColumnCount();

  const filteredProjects = useMemo(
    () =>
      category === "all"
        ? projects
        : projects.filter((project) => project.category === category),
    [category],
  );
  const projectColumns = useMemo(
    () => distributeInColumns(filteredProjects, columnCount),
    [filteredProjects, columnCount],
  );
  const activeProject =
    activeIndex === null ? null : filteredProjects[activeIndex];

  // The preview owns a history entry, so the phone's back button closes it
  // instead of leaving the page.
  const openProject = (index) => {
    window.history.pushState({ [LIGHTBOX_STATE]: true }, "");
    setActiveIndex(index);
  };

  const closeProjectPreview = useCallback(() => {
    if (activeIndex === null || closingProject) return;
    setClosingProject(true);
    window.setTimeout(() => {
      setActiveIndex(null);
      setClosingProject(false);
      releaseHistoryEntry();
    }, 180);
  }, [activeIndex, closingProject]);

  const handleDialogClosed = () => {
    setActiveIndex(null);
    setClosingProject(false);
    releaseHistoryEntry();
  };

  // Filtre demandé depuis une autre section (ex. « Voir des exemples »).
  useEffect(() => {
    const onFilter = (event) => {
      if (event.detail in categoryCounts) setCategory(event.detail);
    };
    window.addEventListener(PORTFOLIO_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(PORTFOLIO_FILTER_EVENT, onFilter);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onPopState = () => {
      setActiveIndex(null);
      setClosingProject(false);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [activeIndex]);

  const stepProject = useCallback(
    (direction) => {
      setActiveIndex((index) =>
        index === null
          ? index
          : (index + direction + filteredProjects.length) %
            filteredProjects.length,
      );
    },
    [filteredProjects.length],
  );

  return (
    <section className="portfolio-section" id="realisations">
      <div className="section-wrap">
        <Reveal>
          <div className="portfolio-header">
            <div>
              <p className="eyebrow">
                <span className="red-dot" />
                {t.portfolioEyebrow}
              </p>
              <h2>
                {t.portfolioTitle}
                <sup className="portfolio-total">({pad2(projects.length)})</sup>
              </h2>
            </div>
            <p className="portfolio-intro">{t.portfolioIntro}</p>
          </div>
        </Reveal>

        <div className="portfolio-toolbar">
          <div
            className="portfolio-filters"
            role="group"
            aria-label={t.filtersLabel}
          >
            {Object.entries(t.categories).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className="portfolio-filter"
                aria-pressed={category === key}
                onClick={() => setCategory(key)}
              >
                {label}
                <sup>{categoryCounts[key]}</sup>
              </button>
            ))}
          </div>
          <p className="portfolio-hint">{t.portfolioHint}</p>
        </div>

        <div className="portfolio-grid">
          {projectColumns.map((column, columnIndex) => (
            <ul className="portfolio-column" key={columnIndex}>
              {column.map(({ project, index }) => {
                const [title] = project[language];
                const label = project.concept ? `${title} (${t.concept})` : title;
                return (
                  <li
                    className="portfolio-item"
                    key={`${category}-${project.id}`}
                  >
                    <Reveal delay={columnIndex * 80}>
                      <button
                        type="button"
                        className="portfolio-card"
                        aria-label={`${t.open} : ${label}`}
                        onClick={() => openProject(index)}
                      >
                        <span
                          className="portfolio-media"
                          style={{
                            aspectRatio: `${project.width} / ${project.height}`,
                          }}
                        >
                          <img
                            src={`/realisations/${project.image}`}
                            alt=""
                            width={project.width}
                            height={project.height}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="portfolio-overlay" aria-hidden="true">
                            <span className="portfolio-view">
                              {t.view} <span>↗</span>
                            </span>
                          </span>
                        </span>
                        <span className="portfolio-meta" aria-hidden="true">
                          <span className="portfolio-index">
                            {pad2(index + 1)}
                          </span>
                          <span className="portfolio-text">
                            <span className="portfolio-title">{title}</span>
                            <span className="portfolio-category">
                              {t.categories[project.category]}
                            </span>
                            {project.concept && (
                              <span className="portfolio-badge">
                                {t.concept}
                              </span>
                            )}
                          </span>
                        </span>
                      </button>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>

        <Reveal className="portfolio-cta">
          <p>{t.portfolioCta}</p>
          <a className="button button-primary" href="#contact">
            {t.contact} <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>

      <ProjectLightbox
        project={activeProject}
        index={activeIndex}
        total={filteredProjects.length}
        closing={closingProject}
        language={language}
        t={t}
        onRequestClose={closeProjectPreview}
        onClosed={handleDialogClosed}
        onStep={stepProject}
      />
    </section>
  );
}

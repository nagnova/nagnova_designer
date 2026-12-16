import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { categoryCounts, projects } from "../data/projects.js";
import { LIGHTBOX_STATE, PORTFOLIO_FILTER_EVENT } from "../data/site.js";
import useColumnCount from "../hooks/useColumnCount.js";
import useCountUp from "../hooks/useCountUp.js";
import useDragScroll from "../hooks/useDragScroll.js";
import { pad2 } from "../lib/format.js";
import { distributeInColumns, pickVisibleCount } from "../lib/masonry.js";
import ProjectCard from "./ProjectCard.jsx";
import ProjectLightbox from "./ProjectLightbox.jsx";
import Reveal from "./Reveal.jsx";

// Décalage maximal de l'apparition des cartes, pour ne jamais faire attendre.
const MAX_REVEAL_DELAY = 240;
// Durée de sortie des cartes avant l'affichage d'un autre filtre (App.css).
const FILTER_EXIT_MS = 220;
// Projets affichés avant « Voir plus », selon le nombre de colonnes
// (1, 2 ou 3) ; ajusté ensuite pour que les colonnes finissent à niveau.
const INITIAL_VISIBLE = { 1: 6, 2: 8, 3: 9 };

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const releaseHistoryEntry = () => {
  if (window.history.state?.[LIGHTBOX_STATE]) window.history.back();
};

export default function Portfolio({ t, language }) {
  // `category` suit le bouton choisi ; `shownCategory` la grille affichée,
  // qui change une fois la sortie des cartes terminée.
  const [category, setCategory] = useState("all");
  const [shownCategory, setShownCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(null);
  const [stepDirection, setStepDirection] = useState(0);
  const [closingProject, setClosingProject] = useState(false);
  const [indicator, setIndicator] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const focusAfterExpand = useRef(false);
  const gridRef = useRef(null);
  const columnCount = useColumnCount();
  const [counterRef, shownCount] = useCountUp(categoryCounts[category], {
    repeat: true,
  });
  const filtersRef = useRef(null);
  const {
    scrollerRef: filtersScrollerRef,
    edges: filterEdges,
    dragging: draggingFilters,
    scrollByPage: scrollFilters,
  } = useDragScroll();
  const exitTimer = useRef(null);

  const leaving = category !== shownCategory;

  const filteredProjects = useMemo(
    () =>
      shownCategory === "all"
        ? projects
        : projects.filter((project) => project.category === shownCategory),
    [shownCategory],
  );
  const initialCount = useMemo(
    () =>
      pickVisibleCount(
        filteredProjects,
        columnCount,
        INITIAL_VISIBLE[columnCount] ?? 9,
      ),
    [filteredProjects, columnCount],
  );
  const hiddenCount = expanded ? 0 : filteredProjects.length - initialCount;
  const canCollapse = expanded && filteredProjects.length > initialCount;
  const visibleProjects = useMemo(
    () =>
      expanded ? filteredProjects : filteredProjects.slice(0, initialCount),
    [filteredProjects, expanded, initialCount],
  );
  const projectColumns = useMemo(
    () => distributeInColumns(visibleProjects, columnCount),
    [visibleProjects, columnCount],
  );
  const activeProject =
    activeIndex === null ? null : filteredProjects[activeIndex];

  const selectCategory = useCallback((next) => {
    if (!(next in categoryCounts)) return;
    window.clearTimeout(exitTimer.current);
    setCategory(next);
    setExpanded(false);
    if (prefersReducedMotion()) {
      setShownCategory(next);
      return;
    }
    exitTimer.current = window.setTimeout(
      () => setShownCategory(next),
      FILTER_EXIT_MS,
    );
  }, []);

  useEffect(() => () => window.clearTimeout(exitTimer.current), []);

  // Après « Voir plus », le clavier reprend sur la première carte ajoutée.
  useEffect(() => {
    if (!expanded || !focusAfterExpand.current) return;
    focusAfterExpand.current = false;
    gridRef.current
      ?.querySelector(`[data-index="${initialCount}"] .project-card`)
      ?.focus({ preventScroll: true });
  }, [expanded, initialCount]);

  const showMore = () => {
    focusAfterExpand.current = true;
    setExpanded(true);
  };

  const showLess = () => {
    setExpanded(false);
    gridRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  };

  // Pastille du filtre actif : elle glisse d'un bouton à l'autre.
  useLayoutEffect(() => {
    const container = filtersRef.current;
    if (!container) return undefined;
    const measure = () => {
      const active = container.querySelector('[aria-pressed="true"]');
      if (!active) return;
      setIndicator((previous) => ({
        x: active.offsetLeft,
        y: active.offsetTop,
        width: active.offsetWidth,
        height: active.offsetHeight,
        animate: previous !== null,
      }));
      // Sur mobile, la barre défile : garder le filtre actif visible.
      const toolbar = container.parentElement;
      if (toolbar.scrollWidth > toolbar.clientWidth) {
        toolbar.scrollTo({
          left: active.offsetLeft - 24,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [category, language]);

  // The preview owns a history entry, so the phone's back button closes it
  // instead of leaving the page.
  const openProject = (index) => {
    window.history.pushState({ [LIGHTBOX_STATE]: true }, "");
    setStepDirection(0);
    setActiveIndex(index);
  };

  const closeProjectPreview = useCallback(() => {
    if (activeIndex === null || closingProject) return;
    setClosingProject(true);
    // The dialog's close event then releases the history entry, once.
    window.setTimeout(() => {
      setActiveIndex(null);
      setClosingProject(false);
    }, 180);
  }, [activeIndex, closingProject]);

  // Single exit point (close button, Escape, back button): calling
  // history.back() twice would leave the page.
  const handleDialogClosed = () => {
    setActiveIndex(null);
    setClosingProject(false);
    releaseHistoryEntry();
  };

  // Filtre demandé depuis une autre section (ex. « Voir des exemples »).
  useEffect(() => {
    const onFilter = (event) => selectCategory(event.detail);
    window.addEventListener(PORTFOLIO_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(PORTFOLIO_FILTER_EVENT, onFilter);
  }, [selectCategory]);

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
      setStepDirection(direction);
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
    <section
      className="portfolio-section"
      id="realisations"
      aria-labelledby="portfolio-title"
    >
      <div className="section-wrap">
        <Reveal>
          <header className="portfolio-header">
            <div className="portfolio-heading">
              <p className="eyebrow">
                <span className="red-dot" />
                {t.portfolioEyebrow}
              </p>
              <h2 id="portfolio-title">
                <span className="portfolio-title-line">{t.portfolioTitle}</span>
              </h2>
            </div>
            <div className="portfolio-aside">
              <p className="portfolio-intro">{t.portfolioIntro}</p>
              <p className="portfolio-counter" ref={counterRef}>
                <span className="portfolio-counter-value" aria-hidden="true">
                  <strong>{pad2(shownCount)}</strong>
                  <span>/{pad2(projects.length)}</span>
                </span>
                <span className="portfolio-counter-label" aria-hidden="true">
                  {t.portfolioCount}
                </span>
                <span className="visually-hidden" aria-live="polite">
                  {t.portfolioShowing(categoryCounts[category], projects.length)}
                </span>
              </p>
            </div>
          </header>
        </Reveal>

        <Reveal className="portfolio-toolbar">
          <div
            className={`portfolio-filters-bar${
              filterEdges.start ? " has-before" : ""
            }${filterEdges.end ? " has-after" : ""}`}
          >
            <div
              className={`portfolio-filters-scroller${
                draggingFilters ? " is-dragging" : ""
              }`}
              ref={filtersScrollerRef}
            >
              <div
                className={`portfolio-filters${indicator ? " has-indicator" : ""}`}
                role="group"
                aria-label={t.filtersLabel}
                ref={filtersRef}
              >
                {indicator && (
                  <span
                    className={`portfolio-filter-indicator${
                      indicator.animate ? " is-animated" : ""
                    }`}
                    aria-hidden="true"
                    style={{
                      width: indicator.width,
                      height: indicator.height,
                      transform: `translate(${indicator.x}px, ${indicator.y}px)`,
                    }}
                  />
                )}
                {Object.entries(t.categories).map(([key, label], filterIndex) => (
                  <button
                    key={key}
                    type="button"
                    className="portfolio-filter"
                    style={{ "--i": filterIndex }}
                    aria-pressed={category === key}
                    onClick={() => selectCategory(key)}
                  >
                    {label}
                    <span className="portfolio-filter-count">
                      {pad2(categoryCounts[key] ?? 0)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            {/* Raccourci souris : le clavier parcourt déjà chaque filtre. */}
            <button
              type="button"
              className="portfolio-filters-more is-before"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => scrollFilters(-1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              className="portfolio-filters-more is-after"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => scrollFilters(1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          <p className="portfolio-hint">{t.portfolioHint}</p>
        </Reveal>

        <div
          className={`portfolio-grid${leaving ? " is-leaving" : ""}`}
          key={shownCategory}
          aria-busy={leaving}
          ref={gridRef}
        >
          {projectColumns.map((column, columnIndex) => (
            <ul className="portfolio-column" key={columnIndex}>
              {column.map(({ project, index }, rowIndex) => (
                <li
                  className="portfolio-item"
                  key={project.id}
                  data-index={index}
                >
                  <Reveal
                    delay={Math.min(
                      columnIndex * 70 + rowIndex * 45,
                      MAX_REVEAL_DELAY,
                    )}
                  >
                    <ProjectCard
                      project={project}
                      index={index}
                      language={language}
                      t={t}
                      onOpen={() => openProject(index)}
                    />
                  </Reveal>
                </li>
              ))}
            </ul>
          ))}
        </div>

        {(hiddenCount > 0 || canCollapse) && !leaving && (
          <div className="portfolio-more">
            <button
              type="button"
              className="button button-secondary portfolio-more-button"
              aria-expanded={expanded}
              onClick={expanded ? showLess : showMore}
            >
              {expanded ? t.showLess : t.showMore(hiddenCount)}
              <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
            </button>
          </div>
        )}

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
        direction={stepDirection}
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

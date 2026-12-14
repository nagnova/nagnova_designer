import Reveal from "./Reveal.jsx";

export default function Hero({ t }) {
  return (
    <section className="hero" id="accueil">
      <Reveal className="hero-copy" immediate>
        <p className="eyebrow">
          <span className="red-dot" />
          {t.heroEyebrow}
        </p>
        <h1>
          {t.heroTitle}
          <span className="headline-accent"> {t.heroAccent}</span>
        </h1>
        <p className="hero-lead">{t.heroLead}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#realisations">
            {t.work} <span aria-hidden="true">↓</span>
          </a>
          <a className="button button-secondary" href="#contact">
            {t.contact} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-note">
          <span className="note-line" />
          {t.heroNote}
        </div>
      </Reveal>
      <Reveal
        className="hero-visual"
        delay={120}
        immediate
        role="img"
        aria-label={t.heroVisual}
      >
        <div className="visual-grid" />
        <div className="visual-label visual-label-top">N° 01 — DESIGN STUDIO</div>
        {/* Monogramme officiel : ne jamais le déformer, l'incliner ni l'ombrer. */}
        <div className="visual-logo-wrap" aria-hidden="true">
          <img
            className="visual-logo"
            src="/LG-n-noir-03.png"
            alt=""
            width="300"
            height="300"
            fetchPriority="high"
          />
        </div>
        <div className="visual-label visual-label-bottom">
          <span>{t.strategy}</span>
          <span className="label-divider" />
          <span>{t.creativity}</span>
        </div>
      </Reveal>
    </section>
  );
}

import Method from "./Method.jsx";
import Reveal from "./Reveal.jsx";

export default function About({ t }) {
  return (
    <>
      <section className="about-section" id="apropos">
        <div className="section-wrap about-inner">
          <div className="about-main">
            <Reveal className="about-photo-reveal">
              <div className="about-photo-placeholder">
                <img
                  className="about-photo"
                  src="/nagnova-houssen-bin-yliasse.jpeg"
                  alt={t.aboutPortrait}
                  width="960"
                  height="1280"
                  loading="lazy"
                  decoding="async"
                  onLoad={(event) => {
                    event.currentTarget.nextElementSibling.hidden = true;
                  }}
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                  }}
                />
                <div className="about-photo-fallback" aria-hidden="true">
                  <span className="about-photo-icon">
                    <svg viewBox="0 0 64 64" fill="none">
                      <circle cx="32" cy="22" r="11" />
                      <path d="M11 56c1.8-12 9.2-18 21-18s19.2 6 21 18" />
                    </svg>
                  </span>
                  <span>{t.aboutPhotoPlaceholder}</span>
                </div>
                <div className="about-photo-badge">
                  <strong>{t.aboutPhotoBadgeValue}</strong>
                  <span>{t.aboutPhotoBadge}</span>
                </div>
              </div>
            </Reveal>
            <Reveal className="about-profile" delay={100}>
              <p className="about-editorial-label">{t.aboutEyebrow}</p>
              <h2 className="about-editorial-title">
                {t.aboutTitleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>
              <div className="about-identity">
                <p className="about-name">{t.aboutName}</p>
                <p className="about-role">{t.aboutRole}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="about-details-section" aria-label={t.aboutEyebrow}>
        <div className="section-wrap about-details-inner">
          <Reveal className="about-story">
            <div className="about-bio">
              <p className="about-bio-text">{t.aboutBio}</p>
              <p className="about-bio-text">{t.aboutBioSecond}</p>
            </div>
            <p className="about-mantra">
              <span>{t.aboutMantra[0]}</span> {t.aboutMantra[1]}
            </p>
            <div className="about-vision">
              <h3>{t.aboutVision}</h3>
              <p>{t.aboutVisionText}</p>
            </div>
            <a className="button button-primary about-cta" href="#contact">
              {t.aboutContact} <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
          <Method t={t} />
          <Reveal className="about-expertise" delay={180}>
            <h3>{t.aboutExpertise}</h3>
            <ul>
              {t.aboutExpertises.map((expertise) => (
                <li key={expertise}>{expertise}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}

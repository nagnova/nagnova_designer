import { pad2 } from "../lib/format.js";
import Reveal from "./Reveal.jsx";

// Méthode de travail en quatre étapes.
export default function Method({ t }) {
  return (
    <section className="about-method" aria-labelledby="about-method-title">
      <div className="about-method-heading">
        <p className="about-method-eyebrow">{t.aboutMethodEyebrow}</p>
        <h3 id="about-method-title">{t.aboutMethodTitle}</h3>
      </div>
      <ol className="about-method-grid">
        {t.aboutMethodSteps.map(([title, description], index) => (
          <li key={title}>
            <Reveal className="about-method-step" delay={index * 90}>
              <div className="about-method-marker" aria-hidden="true">
                <span className="about-method-number">{pad2(index + 1)}</span>
                <span className="about-method-dot" />
              </div>
              <div className="about-method-copy">
                <h4>{title}</h4>
                <p>{description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

import { pad2 } from "../lib/format.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

// Méthode de travail en quatre étapes.
export default function Method({ t }) {
  return (
    <section className="method-section" id="methode">
      <div className="section-wrap">
        <SectionHeading
          eyebrow={t.aboutMethodEyebrow}
          title={t.aboutMethodTitle}
          intro={t.aboutMethodIntro}
        />
        <ol className="method-grid">
          {t.aboutMethodSteps.map(([title, description], index) => (
            <li key={title}>
              <Reveal className="method-step" delay={index * 90}>
                <div className="method-marker" aria-hidden="true">
                  <span className="method-number">{pad2(index + 1)}</span>
                  <span className="method-dot" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

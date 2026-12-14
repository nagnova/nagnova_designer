import { PORTFOLIO_FILTER_EVENT } from "../data/site.js";
import { pad2 } from "../lib/format.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

// Services prioritaires (charte V2.0, §6) puis services complémentaires.
export default function Services({ t }) {
  return (
    <section className="services section-wrap" id="services">
      <SectionHeading
        eyebrow={t.sectionServices}
        title={t.servicesTitle}
        intro={t.servicesIntro}
      />
      <div className="service-grid">
        {t.services.map((service, index) => (
          <Reveal key={service.tag} delay={index * 90}>
            <article className="service-card">
              <div className="service-top">
                <span className="service-number">{pad2(index + 1)}</span>
                <span className="service-tag">{service.tag}</span>
              </div>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-links">
                {service.filter && (
                  <a
                    className="service-link"
                    href="#realisations"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent(PORTFOLIO_FILTER_EVENT, {
                          detail: service.filter,
                        }),
                      )
                    }
                  >
                    {t.seeExamples} <span aria-hidden="true">↑</span>
                  </a>
                )}
                <a className="service-link" href="#contact">
                  {t.contact} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="service-extra" delay={120}>
        <div className="service-extra-heading">
          <h3>{t.complementaryTitle}</h3>
          <p>{t.complementaryIntro}</p>
        </div>
        <ul className="service-extra-list">
          {t.complementary.map((item, index) => (
            <li key={item}>
              <span className="service-extra-index" aria-hidden="true">
                {pad2(index + 4)}
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

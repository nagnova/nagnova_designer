import { pad2 } from "../lib/format.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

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
                <span className="service-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="service-tag">{service.tag}</p>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

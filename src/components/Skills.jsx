import { technologies } from "../data/projects.js";
import { pad2 } from "../lib/format.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Skills({ t }) {
  return (
    <section className="skills-section" id="competences">
      <div className="section-wrap">
        <SectionHeading
          eyebrow={t.skillsEyebrow}
          title={t.skillsTitle}
          intro={t.skillsIntro}
        />
        <div className="skills-grid">
          {t.skills.map((skill, index) => (
            <Reveal key={skill.tools} delay={index * 70}>
              <article className="skill-card">
                <span className="skill-number">{pad2(index + 1)}</span>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <span className="skill-tools">{skill.tools}</span>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="technology-reveal" delay={120}>
          <div className="technology-carousel">
            <p className="technology-caption">{t.tools}</p>
            <div className="technology-marquee">
              <div className="technology-track">
                {/* Deux copies pour une boucle continue ; la seconde est masquée
                    aux lecteurs d'écran. */}
                {[0, 1].map((copy) => (
                  <ul
                    className="technology-group"
                    key={copy}
                    aria-hidden={copy === 1 ? "true" : undefined}
                  >
                    {technologies.map((technology) => (
                      <li className="technology-item" key={technology.name}>
                        <span
                          className={`technology-mark ${technology.style}`}
                          aria-hidden="true"
                        >
                          {technology.mark}
                        </span>
                        <span className="technology-name">
                          {technology.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

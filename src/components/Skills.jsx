import { technologies } from "../data/projects.js";
import { pad2 } from "../lib/format.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

// Chaque copie du bandeau répète la liste : sa largeur dépasse ainsi
// toujours la zone visible, sans vide pendant la boucle.
const loopTechnologies = [false, true].flatMap((repeat) =>
  technologies.map((technology) => ({ technology, repeat })),
);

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
                    {loopTechnologies.map(({ technology, repeat }) => (
                      <li
                        className={`technology-item${
                          repeat ? " is-repeat" : ""
                        }`}
                        key={`${technology.name}-${repeat}`}
                        aria-hidden={repeat ? "true" : undefined}
                      >
                        <img
                          className={`technology-logo${
                            technology.wordmark ? " is-wordmark" : ""
                          }`}
                          src={`/outils/${technology.logo}`}
                          alt=""
                          width={technology.wordmark ? 80 : 42}
                          height={technology.wordmark ? 30 : 42}
                          loading="lazy"
                          decoding="async"
                        />
                        <span
                          className={
                            technology.wordmark
                              ? "visually-hidden"
                              : "technology-name"
                          }
                        >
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

import Reveal from "./Reveal.jsx";

// En-tête de section : surtitre, titre et introduction alignée à droite.
export default function SectionHeading({ eyebrow, title, intro }) {
  return (
    <Reveal>
      <div className="section-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <p className="section-intro">{intro}</p>
      </div>
    </Reveal>
  );
}

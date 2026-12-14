import { CURRENT_YEAR, SECTION_IDS } from "../data/site.js";
import SocialLinks from "./SocialLinks.jsx";

export default function Footer({ t, inert }) {
  return (
    <footer className="site-footer" inert={inert}>
      <div className="footer-main">
        <div className="footer-brand-block">
          <a className="footer-brand" href="#accueil" aria-label={t.backHome}>
            <img
              className="footer-logo"
              src="/logo-nagnova-web.png"
              alt="NAGNOVA DESIGNER"
              width="150"
              height="34"
              loading="lazy"
            />
          </a>
          <p className="footer-tagline">{t.slogan}</p>
        </div>
        <nav className="footer-navigation" aria-label={t.footerNav}>
          {SECTION_IDS.map((id, index) => (
            <a key={id} href={`#${id}`}>
              {t.nav[index]}
            </a>
          ))}
        </nav>
        <div className="footer-actions">
          <a className="footer-contact" href="#contact">
            {t.contact} <span aria-hidden="true">↗</span>
          </a>
          <a className="footer-top-link" href="#accueil">
            {t.top}
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {CURRENT_YEAR} NAGNOVA. {t.footer}
        </p>
        <nav className="footer-social" aria-label={t.socialNav}>
          <SocialLinks whatsappMessage={t.whatsappMessage} />
        </nav>
      </div>
    </footer>
  );
}

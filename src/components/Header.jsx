import { useEffect, useRef, useState } from "react";
import { MOBILE_MENU_QUERY, SECTION_IDS } from "../data/site.js";
import { pad2 } from "../lib/format.js";
import SocialLinks from "./SocialLinks.jsx";

export default function Header({
  t,
  language,
  setLanguage,
  menuOpen,
  setMenuOpen,
  activeSection,
}) {
  const menuToggleRef = useRef(null);
  const navigationRef = useRef(null);
  const menuOpenedByKeyboard = useRef(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleLanguage = () =>
    setLanguage((current) => (current === "fr" ? "en" : "fr"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const root = document.documentElement;
    const mobile = window.matchMedia(MOBILE_MENU_QUERY);
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    const onViewportChange = () => {
      if (!mobile.matches) setMenuOpen(false);
    };
    // overflow: hidden alone does not stop touch scrolling on phones:
    // block scroll gestures unless they happen inside a scrollable menu.
    const blockScroll = (event) => {
      const nav = navigationRef.current;
      if (nav?.contains(event.target) && nav.scrollHeight > nav.clientHeight) {
        return;
      }
      event.preventDefault();
    };
    root.classList.add("menu-is-open");
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("wheel", blockScroll, { passive: false });
    document.addEventListener("touchmove", blockScroll, { passive: false });
    mobile.addEventListener("change", onViewportChange);
    if (menuOpenedByKeyboard.current) {
      navigationRef.current?.querySelector("a")?.focus({ preventScroll: true });
    }
    return () => {
      root.classList.remove("menu-is-open");
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("wheel", blockScroll);
      document.removeEventListener("touchmove", blockScroll);
      mobile.removeEventListener("change", onViewportChange);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${
        menuOpen ? " is-menu-open" : ""
      }`}
    >
      <a className="brand" href="#accueil" aria-label={t.homeLabel}>
        <img
          className="brand-logo"
          src="/logo-nagnova-web.png"
          alt="NAGNOVA DESIGNER"
          width="190"
          height="44"
        />
      </a>
      <div className="header-controls">
        <button
          type="button"
          className="language-toggle language-toggle-mobile"
          aria-label={t.switchLanguage}
          onClick={toggleLanguage}
        >
          {language === "fr" ? "EN" : "FR"}
        </button>
        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? t.menuClose : t.menuOpen}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={(event) => {
            // detail === 0: activated with Enter/Space, not a tap or click.
            menuOpenedByKeyboard.current = event.detail === 0;
            setMenuOpen((open) => !open);
          }}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav
        id="main-navigation"
        ref={navigationRef}
        className={`navigation${menuOpen ? " is-open" : ""}`}
        aria-label={t.mainNav}
        onClick={(event) => {
          if (event.target.closest("a")) setMenuOpen(false);
        }}
      >
        <ul className="nav-links">
          {SECTION_IDS.map((id, index) => (
            <li key={id} style={{ "--i": index }}>
              <a
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
              >
                <span className="nav-index" aria-hidden="true">
                  {pad2(index + 1)}
                </span>
                <span className="nav-label">{t.nav[index]}</span>
                <span className="nav-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="nav-contact"
          aria-current={activeSection === "contact" ? "location" : undefined}
        >
          {t.contact} <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          className="language-toggle"
          aria-label={t.switchLanguage}
          onClick={toggleLanguage}
        >
          {language === "fr" ? "EN" : "FR"}
        </button>
        <div className="nav-mobile-footer">
          <p className="nav-tagline">{t.slogan}</p>
          <div className="nav-mobile-meta">
            <div
              className="nav-language"
              role="group"
              aria-label={t.languageLabel}
            >
              {["fr", "en"].map((code) => (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  aria-pressed={language === code}
                  onClick={() => setLanguage(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="nav-social">
              <SocialLinks whatsappMessage={t.whatsappMessage} />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

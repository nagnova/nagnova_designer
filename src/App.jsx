import { useEffect, useState } from "react";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Method from "./components/Method.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Services from "./components/Services.jsx";
import Skills from "./components/Skills.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import { LANGUAGE_KEY, OBSERVED_SECTIONS } from "./data/site.js";
import { translations } from "./data/translations.js";
import useActiveSection from "./hooks/useActiveSection.js";
import { readStoredLanguage } from "./lib/language.js";
import "./App.css";

function App() {
  const [language, setLanguage] = useState(readStoredLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(OBSERVED_SECTIONS);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      // Ignore storage errors; the choice still applies to this visit.
    }
  }, [language]);

  return (
    <>
      <a className="skip-link" href="#contenu">
        {t.skipLink}
      </a>

      <Header
        t={t}
        language={language}
        setLanguage={setLanguage}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        activeSection={activeSection}
      />

      <main id="contenu" tabIndex={-1} inert={menuOpen}>
        <Hero t={t} />
        <Portfolio t={t} language={language} />
        <Services t={t} />
        <Method t={t} />
        <About t={t} />
        <Skills t={t} />
        <Contact t={t} />
      </main>

      <Footer t={t} inert={menuOpen} />

      <WhatsAppButton t={t} hidden={menuOpen} />
    </>
  );
}

export default App;

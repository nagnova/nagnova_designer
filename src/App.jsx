import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_i4swkdg";
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_iqqzjw4";
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "EnAD4Mi1DEUkLsLMM";

const CONTACT_EMAIL = "contact.nagnova@gmail.com";
const WHATSAPP_URL = "https://wa.me/261383963224";
const FACEBOOK_URL = "https://www.facebook.com/nagnova.design";
const LANGUAGE_KEY = "nagnova-language";
const LIGHTBOX_STATE = "nagnovaLightbox";
const MOBILE_MENU_QUERY = "(max-width: 960px)";
const CURRENT_YEAR = new Date().getFullYear();

const SECTION_IDS = [
  "accueil",
  "apropos",
  "services",
  "competences",
  "realisations",
];
const OBSERVED_SECTIONS = [...SECTION_IDS, "contact"];

const projects = [
  {
    id: "new-years",
    image: "new-years.webp",
    width: 800,
    height: 800,
    category: "posters",
    fr: ["Nouvel An", "Création visuelle événementielle."],
    en: ["New Year", "Event visual design."],
  },
  {
    id: "porsche",
    image: "porshe-design.webp",
    width: 500,
    height: 889,
    category: "social",
    fr: ["Porsche Design", "Visuel automobile au format story."],
    en: ["Porsche Design", "Automotive visual in story format."],
  },
  {
    id: "brochure-asaf-recto",
    image: "brochure-esaf-recto.webp",
    width: 1600,
    height: 1131,
    category: "print",
    fr: [
      "Brochure ASAF — recto",
      "Dépliant trois volets pour l’Association Sainte Fatima.",
    ],
    en: [
      "ASAF brochure — front",
      "Tri-fold brochure for the Sainte Fatima Association.",
    ],
  },
  {
    id: "burger",
    image: "social-design-burger.webp",
    width: 500,
    height: 889,
    category: "social",
    fr: ["Social Design — Burger", "Visuel promotionnel pour la restauration."],
    en: ["Social Design — Burger", "Promotional food and beverage design."],
  },
  {
    id: "poster-movies",
    image: "poster-movies.webp",
    width: 800,
    height: 800,
    category: "posters",
    fr: ["Poster Movies", "Création d’affiche inspirée du cinéma."],
    en: ["Poster Movies", "Movie-inspired poster design."],
  },
  {
    id: "article-journal",
    image: "article-journal.webp",
    width: 1131,
    height: 1600,
    category: "print",
    fr: [
      "Article de presse — UPA",
      "Mise en page éditoriale pour l’Université Privée d’Ambohidratrimo.",
    ],
    en: [
      "Press article — UPA",
      "Editorial layout for the Ambohidratrimo Private University.",
    ],
  },
  {
    id: "tacos",
    image: "tacos.webp",
    width: 800,
    height: 800,
    category: "social",
    fr: ["Tacos", "Visuel promotionnel pour la restauration."],
    en: ["Tacos", "Promotional food and beverage design."],
  },
  {
    id: "show-poster",
    image: "show-poster.webp",
    width: 800,
    height: 800,
    category: "posters",
    fr: ["Show Poster", "Création d’affiche événementielle."],
    en: ["Show Poster", "Event poster design."],
  },
  {
    id: "social-design",
    image: "social-design.webp",
    width: 800,
    height: 800,
    category: "social",
    fr: ["Social Design", "Communication visuelle digitale."],
    en: ["Social Design", "Digital visual communication."],
  },
  {
    id: "brochure-asaf-verso",
    image: "brochure-esaf-verso.webp",
    width: 1600,
    height: 1131,
    category: "print",
    fr: [
      "Brochure ASAF — verso",
      "Présentation des axes d’action de l’association.",
    ],
    en: [
      "ASAF brochure — back",
      "Overview of the association’s areas of action.",
    ],
  },
];

const categoryCounts = projects.reduce(
  (counts, project) => {
    counts[project.category] = (counts[project.category] ?? 0) + 1;
    return counts;
  },
  { all: projects.length },
);

const technologies = [
  { name: "Illustrator", mark: "Ai", style: "illustrator" },
  { name: "InDesign", mark: "Id", style: "indesign" },
  { name: "Canva", mark: "C", style: "canva" },
  { name: "Photoshop", mark: "Ps", style: "photoshop" },
  { name: "Lightroom", mark: "Lr", style: "lightroom" },
  { name: "Premiere Pro", mark: "Pr", style: "premiere" },
  { name: "After Effects", mark: "Ae", style: "after-effects" },
  { name: "Microsoft Office", mark: "▦", style: "office" },
  { name: "Sage 100", mark: "sage", style: "sage" },
];

const translations = {
  fr: {
    nav: ["Accueil", "À propos", "Services", "Compétences", "Réalisations"],
    skipLink: "Aller au contenu",
    contact: "Parlons de votre projet",
    heroEyebrow: "STUDIO CRÉATIF · DESIGN · STRATÉGIE",
    heroTitle: "Donnons à votre marque",
    heroAccent: "une identité forte.",
    discover: "Découvrir nos services",
    work: "Voir les réalisations",
    heroNote: "CRÉER AVEC SENS. MARQUER LES ESPRITS.",
    heroVisual: "Composition graphique animée avec le N de NAGNOVA",
    strategy: "STRATÉGIE",
    creativity: "CRÉATIVITÉ",
    sectionServices: "CE QUE NOUS FAISONS",
    servicesTitle: "Le design au service de vos ambitions.",
    servicesIntro:
      "Des solutions créatives pensées pour construire une marque cohérente et mémorable.",
    services: [
      {
        tag: "BRANDING",
        title: "Identité visuelle",
        description:
          "Construisons une identité visuelle cohérente pour aider votre entreprise à affirmer sa personnalité.",
      },
      {
        tag: "DESIGN",
        title: "Design graphique",
        description:
          "Des créations graphiques adaptées à votre activité pour présenter vos produits et vos messages avec clarté.",
      },
      {
        tag: "LOGO",
        title: "Création de logo",
        description:
          "Un logo pensé pour représenter votre activité et rendre votre marque reconnaissable.",
      },
      {
        tag: "RÉSEAUX SOCIAUX",
        title: "Community management",
        description:
          "Une communication organisée sur les réseaux sociaux pour présenter votre entreprise et garder le lien avec votre public.",
      },
    ],
    skillsEyebrow: "SAVOIR-FAIRE",
    skillsTitle: "Des idées, de la création et du savoir-faire.",
    skillsIntro:
      "Nous donnons forme aux idées avec une approche créative et soignée, en associant design graphique et photographie.",
    skills: [
      {
        title: "Création graphique",
        description:
          "Identité visuelle, mise en page et déclinaisons adaptées à chaque support.",
        tools: "Illustrator · InDesign · Canva",
      },
      {
        title: "Photographie & retouche",
        description:
          "Photographie événementielle, retouche colorimétrique et traitement d’images.",
        tools: "Photoshop · Lightroom",
      },
      {
        title: "Communication digitale",
        description:
          "Création de contenus numériques et animation des réseaux sociaux au service des marques.",
        tools: "Contenu · Réseaux sociaux · Marque",
      },
      {
        title: "Montage vidéo",
        description:
          "Montage vidéo et création de contenus animés pour raconter une idée en mouvement.",
        tools: "Notions : Premiere Pro · After Effects",
      },
    ],
    tools: "LES OUTILS QUE NOUS UTILISONS",
    portfolioEyebrow: "NOTRE UNIVERS CRÉATIF",
    portfolioTitle: "Nos réalisations",
    portfolioIntro:
      "Découvrez une sélection de créations graphiques imaginées pour donner vie aux idées et valoriser les marques.",
    filtersLabel: "Filtrer les réalisations",
    categories: {
      all: "Tout",
      posters: "Affiches & événements",
      social: "Réseaux sociaux",
      print: "Print & édition",
    },
    portfolioHint: "Cliquez sur un projet pour l’agrandir",
    portfolioCta: "Un projet similaire en tête ?",
    view: "Voir le projet",
    open: "Agrandir le projet",
    close: "Fermer l’aperçu",
    previous: "Projet précédent",
    zoomIn: "Zoomer",
    zoomOut: "Dézoomer",
    zoomReset: "Ajuster à l’écran",
    zoomHint: "Clic ou molette pour zoomer · glisser pour se déplacer",
    zoomHintTouch: "Touchez ou pincez pour zoomer",
    next: "Projet suivant",
    aboutEyebrow: "À PROPOS",
    aboutTitleLines: [
      "Designer graphique,",
      "bâtisseur",
      "d’identités de marque.",
    ],
    aboutName: "NAGNOVA Houssen bin Yliasse",
    aboutRole: "Designer graphique & créatif visuel",
    aboutPortrait: "Portrait professionnel de NAGNOVA Houssen bin Yliasse",
    aboutBio:
      "Je suis le fondateur de NAGNOVA, un studio de design graphique qui transforme des idées en systèmes visuels clairs, cohérents et mémorables. Depuis 2022, je travaille comme graphiste et photographe indépendant. Chaque projet s’appuie sur une structure solide, une identité forte et une exécution soignée.",
    aboutBioSecond:
      "Du logo à la charte graphique complète, en passant par les supports de communication et l’édition imprimée, je conçois des identités pensées pour durer, rigoureuses dans la grille et audacieuses dans l’exécution.",
    aboutMantra: ["Le beau attire.", "Le sens convainc."],
    aboutPhotoBadgeValue: "04+",
    aboutPhotoBadge: "ANS D’EXPÉRIENCE",
    aboutVision: "Ma vision",
    aboutVisionText:
      "Créer des designs qui ne se contentent pas d’être beaux, mais qui ont un objectif, racontent une histoire et permettent aux marques de se distinguer.",
    aboutExpertise: "Mes domaines de création",
    aboutExpertises: [
      "Identité visuelle et branding",
      "Design UI/UX",
      "Affiches publicitaires et supports de communication",
      "Illustration",
    ],
    aboutMethodEyebrow: "MÉTHODE DE TRAVAIL",
    aboutMethodTitle: "Comment je travaille",
    aboutMethodSteps: [
      [
        "Découverte",
        "Analyse du besoin, de la marque et de son marché pour poser des bases solides.",
      ],
      [
        "Concept",
        "Exploration créative : moodboards, pistes graphiques et premières directions visuelles.",
      ],
      [
        "Création",
        "Construction du système visuel : logo, couleurs, typographie et éléments graphiques.",
      ],
      [
        "Livraison",
        "Remise des fichiers finaux et des éléments graphiques prévus pour le projet, prêts à être utilisés.",
      ],
    ],
    aboutPhotoPlaceholder: "Emplacement pour votre photo professionnelle",
    aboutContact: "Parlons de votre projet",
    contactEyebrow: "VOTRE PROCHAIN CHAPITRE",
    contactTitle: "Un projet en tête ?",
    contactText:
      "Vous dirigez une entreprise ou possédez un commerce ? Parlons de vos idées et donnons-leur vie à travers une communication visuelle créative, professionnelle et adaptée à votre activité.",
    contactDirect: "Ou écrivez-nous directement",
    name: "Votre nom",
    namePlaceholder: "Nom et prénom",
    email: "Votre adresse e-mail",
    emailPlaceholder: "vous@exemple.com",
    subject: "Sujet",
    subjectPlaceholder: "Votre projet",
    message: "Votre message",
    messagePlaceholder: "Parlez-nous de votre projet…",
    honeypot: "Ne pas remplir ce champ",
    sending: "Envoi en cours…",
    send: "Envoyer le message",
    fallback: "Ouvrir l’e-mail prérempli ↗",
    footer: "Tous droits réservés.",
    top: "Retour en haut ↑",
    backHome: "Retour à l'accueil NAGNOVA DESIGNER",
    homeLabel: "NAGNOVA DESIGNER, accueil",
    success:
      "Votre message a bien été envoyé. Merci, nous vous répondrons bientôt !",
    failed:
      "L'envoi automatique a échoué. Vous pouvez ouvrir un e-mail prérempli ou réessayer.",
    config: "EmailJS n'est pas correctement configuré.",
    mainNav: "Navigation principale",
    footerNav: "Navigation du pied de page",
    socialNav: "Réseaux et contact",
    menuClose: "Fermer le menu",
    menuOpen: "Ouvrir le menu",
    languageLabel: "Langue",
    switchLanguage: "Switch to English",
    mailSubject: "Demande de contact",
  },
  en: {
    nav: ["Home", "About", "Services", "Skills", "Portfolio"],
    skipLink: "Skip to content",
    contact: "Let’s talk about your project",
    heroEyebrow: "CREATIVE STUDIO · DESIGN · STRATEGY",
    heroTitle: "Let’s give your brand",
    heroAccent: "a bold identity.",
    discover: "Explore our services",
    work: "See our work",
    heroNote: "CREATE WITH PURPOSE. MAKE AN IMPACT.",
    heroVisual: "Animated graphic composition featuring the NAGNOVA N",
    strategy: "STRATEGY",
    creativity: "CREATIVITY",
    sectionServices: "WHAT WE DO",
    servicesTitle: "Design that brings your ambitions to life.",
    servicesIntro:
      "Creative solutions designed to build a consistent, memorable brand.",
    services: [
      {
        tag: "BRANDING",
        title: "Visual identity",
        description:
          "Let’s build a consistent visual identity that helps your business express its personality.",
      },
      {
        tag: "DESIGN",
        title: "Graphic design",
        description:
          "Graphic design tailored to your business, presenting your products and messages clearly.",
      },
      {
        tag: "LOGO",
        title: "Logo design",
        description:
          "A logo designed to represent your business and make your brand recognizable.",
      },
      {
        tag: "SOCIAL MEDIA",
        title: "Social media management",
        description:
          "A thoughtful social media presence to showcase your business and stay connected with your audience.",
      },
    ],
    skillsEyebrow: "OUR EXPERTISE",
    skillsTitle: "Ideas, creativity, and expertise.",
    skillsIntro:
      "We shape ideas with a thoughtful, creative approach that brings together graphic design and photography.",
    skills: [
      {
        title: "Graphic design",
        description: "Visual identity, layout, and adaptations for every medium.",
        tools: "Illustrator · InDesign · Canva",
      },
      {
        title: "Photography & retouching",
        description: "Event photography, color correction, and image editing.",
        tools: "Photoshop · Lightroom",
      },
      {
        title: "Digital communication",
        description:
          "Digital content creation and social media management for brands.",
        tools: "Content · Social media · Branding",
      },
      {
        title: "Video editing",
        description: "Video editing and motion content that bring ideas to life.",
        tools: "Basics: Premiere Pro · After Effects",
      },
    ],
    tools: "TOOLS WE USE",
    portfolioEyebrow: "OUR CREATIVE WORLD",
    portfolioTitle: "Selected work",
    portfolioIntro:
      "Explore a selection of graphic design projects created to bring ideas to life and elevate brands.",
    filtersLabel: "Filter projects",
    categories: {
      all: "All",
      posters: "Posters & events",
      social: "Social media",
      print: "Print & editorial",
    },
    portfolioHint: "Click a project to enlarge it",
    portfolioCta: "Have a similar project in mind?",
    view: "View project",
    open: "Enlarge project",
    close: "Close preview",
    previous: "Previous project",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    zoomReset: "Fit to screen",
    zoomHint: "Click or scroll to zoom · drag to move",
    zoomHintTouch: "Tap or pinch to zoom",
    next: "Next project",
    aboutEyebrow: "ABOUT",
    aboutTitleLines: ["Graphic designer,", "builder", "of brand identities."],
    aboutName: "NAGNOVA Houssen bin Yliasse",
    aboutRole: "Graphic designer & visual creative",
    aboutPortrait: "Professional portrait of NAGNOVA Houssen bin Yliasse",
    aboutBio:
      "I’m the founder of NAGNOVA, a graphic design studio that turns ideas into clear, consistent, memorable visual systems. Since 2022, I’ve worked as an independent graphic designer and photographer. Every project is grounded in a strong structure, a distinctive identity, and thoughtful execution.",
    aboutBioSecond:
      "From logos and complete brand guidelines to communication materials and print, I create identities designed to last, precise in their grid and bold in their execution.",
    aboutMantra: ["Beauty attracts.", "Meaning persuades."],
    aboutPhotoBadgeValue: "04+",
    aboutPhotoBadge: "YEARS OF EXPERIENCE",
    aboutVision: "My vision",
    aboutVisionText:
      "Creating designs that do more than look beautiful: they have a purpose, tell a story, and help brands stand out.",
    aboutExpertise: "Creative fields",
    aboutExpertises: [
      "Visual identity & branding",
      "UI/UX design",
      "Advertising posters & communication materials",
      "Illustration",
    ],
    aboutMethodEyebrow: "HOW I WORK",
    aboutMethodTitle: "My process",
    aboutMethodSteps: [
      [
        "Discovery",
        "Understanding the brief, the brand, and its market to build a solid foundation.",
      ],
      [
        "Concept",
        "Creative exploration through moodboards, graphic directions, and early visual ideas.",
      ],
      [
        "Creation",
        "Building the visual system: logo, colors, typography, and graphic elements.",
      ],
      [
        "Delivery",
        "Handing over the final files and agreed visual assets, ready to use.",
      ],
    ],
    aboutPhotoPlaceholder: "Space for your professional photo",
    aboutContact: "Let’s talk about your project",
    contactEyebrow: "YOUR NEXT CHAPTER",
    contactTitle: "Have a project in mind?",
    contactText:
      "Run a business or own a shop? Let’s talk about your ideas and bring them to life with creative, professional visual communication tailored to your needs.",
    contactDirect: "Or email us directly",
    name: "Your name",
    namePlaceholder: "First and last name",
    email: "Your email address",
    emailPlaceholder: "you@example.com",
    subject: "Subject",
    subjectPlaceholder: "Your project",
    message: "Your message",
    messagePlaceholder: "Tell us about your project…",
    honeypot: "Leave this field empty",
    sending: "Sending…",
    send: "Send message",
    fallback: "Open prefilled email ↗",
    footer: "All rights reserved.",
    top: "Back to top ↑",
    backHome: "Back to NAGNOVA DESIGNER home",
    homeLabel: "NAGNOVA DESIGNER, home",
    success: "Your message has been sent. Thank you—we’ll be in touch soon!",
    failed:
      "Automatic sending failed. You can open a prefilled email or try again.",
    config: "EmailJS is not configured correctly.",
    mainNav: "Main navigation",
    footerNav: "Footer navigation",
    socialNav: "Social and contact",
    menuClose: "Close menu",
    menuOpen: "Open menu",
    languageLabel: "Language",
    switchLanguage: "Passer en français",
    mailSubject: "Contact request",
  },
};

function readStoredLanguage() {
  try {
    if (localStorage.getItem(LANGUAGE_KEY) === "en") return "en";
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
  }
  if (typeof navigator !== "undefined" && navigator.language?.startsWith("en")) {
    return "en";
  }
  return "fr";
}

function Reveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
  ...props
}) {
  const [visible, setVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const frame = immediate
      ? window.requestAnimationFrame(() => setVisible(true))
      : null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(element);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [immediate]);

  return (
    <div
      ref={elementRef}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
      {...props}
    >
      {children}
    </div>
  );
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const TWO_COLUMNS_QUERY = "(max-width: 960px)";

function useColumnCount() {
  const [count, setCount] = useState(() =>
    window.matchMedia(TWO_COLUMNS_QUERY).matches ? 2 : 3,
  );
  useEffect(() => {
    const media = window.matchMedia(TWO_COLUMNS_QUERY);
    const update = () => setCount(media.matches ? 2 : 3);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return count;
}

// Place each project in the shortest column so the masonry stays balanced
// and the numbering reads left to right.
function distributeInColumns(items, columnCount) {
  const columns = Array.from({ length: columnCount }, () => []);
  const heights = new Array(columnCount).fill(0);
  items.forEach((project, index) => {
    const target = heights.indexOf(Math.min(...heights));
    columns[target].push({ project, index });
    heights[target] += project.height / project.width + 0.3;
  });
  return columns;
}

const ZOOM_MIN = 1;
const ZOOM_MAX = 5;
const ZOOM_STEP = 1.6;
const ZOOM_TAP = 2.5;
const INITIAL_VIEW = { s: 1, x: 0, y: 0 };

// Keep the zoomed image inside the viewport: center it when it is smaller
// than the box, otherwise stop panning at its edges.
function clampView(scale, x, y, box, aspect) {
  const s = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, scale));
  const imageWidth = Math.min(box.width, box.height * aspect);
  const imageHeight = imageWidth / aspect;
  const offsetX = (box.width - imageWidth) / 2;
  const offsetY = (box.height - imageHeight) / 2;
  const fit = (value, size, boxSize, offset) =>
    size * s <= boxSize
      ? (boxSize - size * s) / 2 - s * offset
      : Math.min(-s * offset, Math.max(boxSize - s * (offset + size), value));
  return {
    s,
    x: fit(x, imageWidth, box.width, offsetX),
    y: fit(y, imageHeight, box.height, offsetY),
  };
}

function ZoomableImage({ src, hdSrc, alt, width, height, labels, onSwipe }) {
  const boxRef = useRef(null);
  const viewRef = useRef(INITIAL_VIEW);
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const [view, setView] = useState(INITIAL_VIEW);
  const [interacting, setInteracting] = useState(false);
  const [hdReady, setHdReady] = useState(false);
  const aspect = width / height;

  const commit = useCallback((next) => {
    viewRef.current = next;
    setView(next);
  }, []);

  const zoomAt = useCallback(
    (nextScale, pointX, pointY) => {
      const box = boxRef.current?.getBoundingClientRect();
      if (!box) return;
      const { s, x, y } = viewRef.current;
      const scale = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, nextScale));
      commit(
        clampView(
          scale,
          pointX - (scale * (pointX - x)) / s,
          pointY - (scale * (pointY - y)) / s,
          box,
          aspect,
        ),
      );
    },
    [aspect, commit],
  );

  const zoomBy = useCallback(
    (factor) => {
      const box = boxRef.current?.getBoundingClientRect();
      if (box) zoomAt(viewRef.current.s * factor, box.width / 2, box.height / 2);
    },
    [zoomAt],
  );

  const reset = useCallback(() => commit(INITIAL_VIEW), [commit]);

  useEffect(() => {
    const box = boxRef.current;
    const onWheel = (event) => {
      event.preventDefault();
      const rect = box.getBoundingClientRect();
      zoomAt(
        viewRef.current.s * Math.exp(-event.deltaY * 0.0022),
        event.clientX - rect.left,
        event.clientY - rect.top,
      );
    };
    const onKeyDown = (event) => {
      if (event.key === "+" || event.key === "=") zoomBy(ZOOM_STEP);
      if (event.key === "-" || event.key === "_") zoomBy(1 / ZOOM_STEP);
      if (event.key === "0") reset();
    };
    const onResize = () => {
      const { s, x, y } = viewRef.current;
      commit(clampView(s, x, y, box.getBoundingClientRect(), aspect));
    };
    // Safari (iOS) fires its own pinch events: stop them zooming the page.
    const preventGesture = (event) => event.preventDefault();
    box.addEventListener("gesturestart", preventGesture);
    box.addEventListener("gesturechange", preventGesture);
    box.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      box.removeEventListener("wheel", onWheel);
      box.removeEventListener("gesturestart", preventGesture);
      box.removeEventListener("gesturechange", preventGesture);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [zoomAt, zoomBy, reset, commit, aspect]);

  const localPoint = (event) => {
    const rect = boxRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  function handlePointerDown(event) {
    boxRef.current.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, localPoint(event));
    setInteracting(true);
    const points = [...pointers.current.values()];
    if (points.length === 1) {
      gesture.current = {
        type: "pan",
        start: points[0],
        last: points[0],
        moved: false,
      };
    } else if (points.length === 2) {
      const [a, b] = points;
      gesture.current = {
        type: "pinch",
        distance: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        view: viewRef.current,
      };
    }
  }

  function handlePointerMove(event) {
    if (!pointers.current.has(event.pointerId)) return;
    const point = localPoint(event);
    pointers.current.set(event.pointerId, point);
    const current = gesture.current;
    const box = boxRef.current.getBoundingClientRect();

    if (current?.type === "pinch" && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const { s, x, y } = current.view;
      const scale = Math.min(
        ZOOM_MAX,
        Math.max(ZOOM_MIN, (s * distance) / current.distance),
      );
      commit(
        clampView(
          scale,
          current.mid.x - (scale * (current.mid.x - x)) / s + (mid.x - current.mid.x),
          current.mid.y - (scale * (current.mid.y - y)) / s + (mid.y - current.mid.y),
          box,
          aspect,
        ),
      );
    } else if (current?.type === "pan") {
      if (Math.hypot(point.x - current.start.x, point.y - current.start.y) > 6) {
        current.moved = true;
      }
      const { s, x, y } = viewRef.current;
      if (s > 1) {
        commit(
          clampView(
            s,
            x + point.x - current.last.x,
            y + point.y - current.last.y,
            box,
            aspect,
          ),
        );
      }
      current.last = point;
    }
  }

  function handlePointerUp(event) {
    if (!pointers.current.has(event.pointerId)) return;
    const point = localPoint(event);
    pointers.current.delete(event.pointerId);
    const current = gesture.current;

    if (current?.type === "pan" && pointers.current.size === 0) {
      const dx = point.x - current.start.x;
      const dy = point.y - current.start.y;
      if (!current.moved) {
        if (viewRef.current.s > 1) reset();
        else zoomAt(ZOOM_TAP, point.x, point.y);
      } else if (
        viewRef.current.s === 1 &&
        Math.abs(dx) > 60 &&
        Math.abs(dx) > Math.abs(dy)
      ) {
        onSwipe(dx < 0 ? 1 : -1);
      }
    }

    if (pointers.current.size === 1) {
      const [remaining] = pointers.current.values();
      gesture.current = {
        type: "pan",
        start: remaining,
        last: remaining,
        moved: true,
      };
    } else if (pointers.current.size === 0) {
      gesture.current = null;
      setInteracting(false);
    }
  }

  const zoomed = view.s > 1.01;

  return (
    <>
      <div
        ref={boxRef}
        className={`zoom-area${zoomed ? " is-zoomed" : ""}${
          interacting ? " is-interacting" : ""
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className="zoom-content"
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
          }}
        >
          <img
            className="zoom-image"
            src={src}
            alt={alt}
            width={width}
            height={height}
            draggable="false"
          />
          <img
            className={`zoom-image is-hd${hdReady ? " is-ready" : ""}`}
            src={hdSrc}
            alt=""
            aria-hidden="true"
            draggable="false"
            onLoad={() => setHdReady(true)}
          />
        </div>
      </div>
      <div className="zoom-controls">
        <button
          type="button"
          aria-label={labels.zoomOut}
          aria-disabled={!zoomed}
          onClick={() => zoomed && zoomBy(1 / ZOOM_STEP)}
        >
          <span aria-hidden="true">−</span>
        </button>
        <output className="zoom-level" aria-live="off">
          {Math.round(view.s * 100)}%
        </output>
        <button
          type="button"
          aria-label={labels.zoomIn}
          aria-disabled={view.s >= ZOOM_MAX}
          onClick={() => view.s < ZOOM_MAX && zoomBy(ZOOM_STEP)}
        >
          <span aria-hidden="true">+</span>
        </button>
        <button
          type="button"
          className="zoom-fit"
          aria-label={labels.zoomReset}
          aria-disabled={!zoomed}
          onClick={reset}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
        </button>
      </div>
    </>
  );
}

function App() {
  const projectDialogRef = useRef(null);
  const menuToggleRef = useRef(null);
  const navigationRef = useRef(null);
  const menuOpenedByKeyboard = useRef(false);
  const [category, setCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(null);
  const [closingProject, setClosingProject] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);
  const [language, setLanguage] = useState(readStoredLanguage);
  const activeSection = useActiveSection(OBSERVED_SECTIONS);
  const columnCount = useColumnCount();
  const t = translations[language];

  const filteredProjects = useMemo(
    () =>
      category === "all"
        ? projects
        : projects.filter((project) => project.category === category),
    [category],
  );
  const projectColumns = useMemo(
    () => distributeInColumns(filteredProjects, columnCount),
    [filteredProjects, columnCount],
  );
  const activeProject =
    activeIndex === null ? null : filteredProjects[activeIndex];

  const toggleLanguage = () =>
    setLanguage((current) => (current === "fr" ? "en" : "fr"));

  // The preview owns a history entry, so the phone's back button closes it
  // instead of leaving the page.
  const openProject = (index) => {
    window.history.pushState({ [LIGHTBOX_STATE]: true }, "");
    setActiveIndex(index);
  };

  const releaseHistoryEntry = () => {
    if (window.history.state?.[LIGHTBOX_STATE]) window.history.back();
  };

  const closeProjectPreview = useCallback(() => {
    if (activeIndex === null || closingProject) return;
    setClosingProject(true);
    window.setTimeout(() => {
      setActiveIndex(null);
      setClosingProject(false);
      releaseHistoryEntry();
    }, 180);
  }, [activeIndex, closingProject]);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onPopState = () => {
      setActiveIndex(null);
      setClosingProject(false);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [activeIndex]);

  const stepProject = useCallback(
    (direction) => {
      setActiveIndex((index) =>
        index === null
          ? index
          : (index + direction + filteredProjects.length) %
            filteredProjects.length,
      );
    },
    [filteredProjects.length],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      // Ignore storage errors; the choice still applies to this visit.
    }
  }, [language]);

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
  }, [menuOpen]);

  useEffect(() => {
    const dialog = projectDialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "ArrowRight") stepProject(1);
      if (event.key === "ArrowLeft") stepProject(-1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, stepProject]);

  async function handleContactSubmit(event) {
    event.preventDefault();
    if (sending) return;

    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    // Honeypot: real visitors never see or fill this field.
    if (form.get("website")) {
      formElement.reset();
      setFormStatus({ type: "success", message: t.success });
      return;
    }

    const mailBody = [
      `${t.name} : ${form.get("from_name")}`,
      `${t.email} : ${form.get("reply_to")}`,
      `${t.subject} : ${form.get("subject")}`,
      "",
      String(form.get("message") ?? ""),
    ].join("\n");

    const fallbackHref = `mailto:${CONTACT_EMAIL}?${new URLSearchParams({
      subject: `${t.mailSubject} — ${form.get("subject")}`,
      body: mailBody,
    }).toString()}`;

    setFormStatus({ type: "", message: "" });

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setFormStatus({ type: "error", message: t.config, fallbackHref });
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.get("from_name"),
          reply_to: form.get("reply_to"),
          subject: form.get("subject"),
          message: form.get("message"),
        },
        EMAILJS_PUBLIC_KEY,
      );
      formElement.reset();
      setFormStatus({ type: "success", message: t.success });
    } catch (error) {
      console.error("EmailJS error:", error?.status, error?.text ?? error);
      setFormStatus({ type: "error", message: t.failed, fallbackHref });
    } finally {
      setSending(false);
    }
  }

  const navLinks = SECTION_IDS.map((id, index) => (
    <li key={id} style={{ "--i": index }}>
      <a
        href={`#${id}`}
        aria-current={activeSection === id ? "location" : undefined}
      >
        <span className="nav-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="nav-label">{t.nav[index]}</span>
      </a>
    </li>
  ));

  return (
    <>
      <a className="skip-link" href="#contenu">
        {t.skipLink}
      </a>

      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${
          menuOpen ? " is-menu-open" : ""
        }`}
      >
        <a className="brand" href="#accueil" aria-label={t.homeLabel}>
          <img
            className="brand-logo"
            src="/logo-nagnova.png"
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
          <ul className="nav-links">{navLinks}</ul>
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
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`}>E-mail</a>
            </div>
          </div>
        </nav>
      </header>

      <main id="contenu" tabIndex={-1} inert={menuOpen}>
        <section className="hero" id="accueil">
          <Reveal className="hero-copy" immediate>
            <p className="eyebrow">
              <span className="red-dot" />
              {t.heroEyebrow}
            </p>
            <h1>
              {t.heroTitle}
              <span className="headline-accent"> {t.heroAccent}</span>
            </h1>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">
                {t.discover} <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-secondary" href="#realisations">
                {t.work}
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              {t.heroNote}
            </div>
          </Reveal>
          <Reveal
            className="hero-visual"
            delay={120}
            immediate
            role="img"
            aria-label={t.heroVisual}
          >
            <div className="visual-grid" />
            <div className="visual-label visual-label-top">
              N° 01 — DESIGN STUDIO
            </div>
            <div className="visual-logo-wrap" aria-hidden="true">
              <img
                className="visual-logo"
                src="/LG-n-noir-03.png"
                alt=""
                width="300"
                height="300"
                fetchPriority="high"
              />
              <span className="visual-logo-grid" />
            </div>
            <div className="visual-label visual-label-bottom">
              <span>{t.strategy}</span>
              <span className="label-divider" />
              <span>{t.creativity}</span>
            </div>
          </Reveal>
        </section>

        <section className="about-section" id="apropos">
          <div className="section-wrap about-inner">
            <div className="about-main">
              <Reveal className="about-photo-reveal">
                <div className="about-photo-placeholder">
                  <img
                    className="about-photo"
                    src="/nagnova-houssen-bin-yliasse.jpeg"
                    alt={t.aboutPortrait}
                    width="960"
                    height="1280"
                    loading="lazy"
                    decoding="async"
                    onLoad={(event) => {
                      event.currentTarget.nextElementSibling.hidden = true;
                    }}
                    onError={(event) => {
                      event.currentTarget.hidden = true;
                    }}
                  />
                  <div className="about-photo-fallback" aria-hidden="true">
                    <span className="about-photo-icon">
                      <svg viewBox="0 0 64 64" fill="none">
                        <circle cx="32" cy="22" r="11" />
                        <path d="M11 56c1.8-12 9.2-18 21-18s19.2 6 21 18" />
                      </svg>
                    </span>
                    <span>{t.aboutPhotoPlaceholder}</span>
                  </div>
                  <div className="about-photo-badge">
                    <strong>{t.aboutPhotoBadgeValue}</strong>
                    <span>{t.aboutPhotoBadge}</span>
                  </div>
                </div>
              </Reveal>
              <Reveal className="about-profile" delay={100}>
                <p className="about-editorial-label">{t.aboutEyebrow}</p>
                <h2 className="about-editorial-title">
                  {t.aboutTitleLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
                <div className="about-identity">
                  <p className="about-name">{t.aboutName}</p>
                  <p className="about-role">{t.aboutRole}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="about-details-section" aria-label={t.aboutEyebrow}>
          <div className="section-wrap about-details-inner">
            <Reveal className="about-story">
              <div className="about-bio">
                <p className="about-bio-text">{t.aboutBio}</p>
                <p className="about-bio-text">{t.aboutBioSecond}</p>
              </div>
              <p className="about-mantra">
                <span>{t.aboutMantra[0]}</span> {t.aboutMantra[1]}
              </p>
              <div className="about-vision">
                <h3>{t.aboutVision}</h3>
                <p>{t.aboutVisionText}</p>
              </div>
              <a className="button button-primary about-cta" href="#contact">
                {t.aboutContact} <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
            <section
              className="about-method"
              aria-labelledby="about-method-title"
            >
              <div className="about-method-heading">
                <p className="about-method-eyebrow">{t.aboutMethodEyebrow}</p>
                <h3 id="about-method-title">{t.aboutMethodTitle}</h3>
              </div>
              <ol className="about-method-grid">
                {t.aboutMethodSteps.map(([title, description], index) => (
                  <li key={title}>
                    <Reveal className="about-method-step" delay={index * 90}>
                      <div className="about-method-marker" aria-hidden="true">
                        <span className="about-method-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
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
            <Reveal className="about-expertise" delay={180}>
              <h3>{t.aboutExpertise}</h3>
              <ul>
                {t.aboutExpertises.map((expertise) => (
                  <li key={expertise}>{expertise}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="services section-wrap" id="services">
          <Reveal>
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.sectionServices}</p>
                <h2>{t.servicesTitle}</h2>
              </div>
              <p className="section-intro">{t.servicesIntro}</p>
            </div>
          </Reveal>
          <div className="service-grid">
            {t.services.map((service, index) => (
              <Reveal key={service.tag} delay={index * 90}>
                <article className="service-card">
                  <div className="service-top">
                    <span className="service-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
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

        <section className="skills-section" id="competences">
          <div className="section-wrap">
            <Reveal>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{t.skillsEyebrow}</p>
                  <h2>{t.skillsTitle}</h2>
                </div>
                <p className="section-intro">{t.skillsIntro}</p>
              </div>
            </Reveal>
            <div className="skills-grid">
              {t.skills.map((skill, index) => (
                <Reveal key={skill.tools} delay={index * 70}>
                  <article className="skill-card">
                    <span className="skill-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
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
                    {[0, 1].map((copy) => (
                      <ul
                        className="technology-group"
                        key={copy}
                        aria-hidden={copy === 1 ? "true" : undefined}
                      >
                        {technologies.map((technology) => (
                          <li
                            className="technology-item"
                            key={technology.name}
                          >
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

        <section className="portfolio-section" id="realisations">
          <div className="section-wrap">
            <Reveal>
              <div className="portfolio-header">
                <div>
                  <p className="eyebrow">
                    <span className="red-dot" />
                    {t.portfolioEyebrow}
                  </p>
                  <h2>
                    {t.portfolioTitle}
                    <sup className="portfolio-total">
                      ({String(projects.length).padStart(2, "0")})
                    </sup>
                  </h2>
                </div>
                <p className="portfolio-intro">{t.portfolioIntro}</p>
              </div>
            </Reveal>

            <div className="portfolio-toolbar">
              <div
                className="portfolio-filters"
                role="group"
                aria-label={t.filtersLabel}
              >
                {Object.entries(t.categories).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className="portfolio-filter"
                    aria-pressed={category === key}
                    onClick={() => setCategory(key)}
                  >
                    {label}
                    <sup>{categoryCounts[key]}</sup>
                  </button>
                ))}
              </div>
              <p className="portfolio-hint">{t.portfolioHint}</p>
            </div>

            <div className="portfolio-grid">
              {projectColumns.map((column, columnIndex) => (
                <ul className="portfolio-column" key={columnIndex}>
                  {column.map(({ project, index }) => {
                    const [title] = project[language];
                    return (
                      <li
                        className="portfolio-item"
                        key={`${category}-${project.id}`}
                      >
                        <Reveal delay={columnIndex * 80}>
                          <button
                            type="button"
                            className="portfolio-card"
                            aria-label={`${t.open} : ${title}`}
                            onClick={() => openProject(index)}
                          >
                            <span
                              className="portfolio-media"
                              style={{
                                aspectRatio: `${project.width} / ${project.height}`,
                              }}
                            >
                              <img
                                src={`/realisations/${project.image}`}
                                alt=""
                                width={project.width}
                                height={project.height}
                                loading="lazy"
                                decoding="async"
                              />
                              <span
                                className="portfolio-overlay"
                                aria-hidden="true"
                              >
                                <span className="portfolio-view">
                                  {t.view} <span>↗</span>
                                </span>
                              </span>
                            </span>
                            <span className="portfolio-meta" aria-hidden="true">
                              <span className="portfolio-index">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="portfolio-text">
                                <span className="portfolio-title">{title}</span>
                                <span className="portfolio-category">
                                  {t.categories[project.category]}
                                </span>
                              </span>
                            </span>
                          </button>
                        </Reveal>
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>

            <Reveal className="portfolio-cta">
              <p>{t.portfolioCta}</p>
              <a className="button button-primary" href="#contact">
                {t.contact} <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          </div>

          <dialog
            ref={projectDialogRef}
            className={`portfolio-lightbox${closingProject ? " is-closing" : ""}`}
            aria-labelledby="portfolio-lightbox-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) closeProjectPreview();
            }}
            onClose={() => {
              setActiveIndex(null);
              setClosingProject(false);
              releaseHistoryEntry();
            }}
          >
            {activeProject && (
              <>
                <div className="portfolio-lightbox-top">
                  <p className="portfolio-lightbox-counter">
                    <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
                    {" / "}
                    {String(filteredProjects.length).padStart(2, "0")}
                  </p>
                  <p className="portfolio-lightbox-hint">
                    <span className="hint-pointer">{t.zoomHint}</span>
                    <span className="hint-touch">{t.zoomHintTouch}</span>
                  </p>
                  <button
                    type="button"
                    className="portfolio-lightbox-close"
                    aria-label={t.close}
                    onClick={closeProjectPreview}
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <div className="portfolio-lightbox-stage">
                  <ZoomableImage
                    key={activeProject.id}
                    src={`/realisations/${activeProject.image}`}
                    hdSrc={`/realisations/hd/${activeProject.image}`}
                    alt={activeProject[language][0]}
                    width={activeProject.width}
                    height={activeProject.height}
                    labels={t}
                    onSwipe={stepProject}
                  />
                  {filteredProjects.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="portfolio-lightbox-nav is-prev"
                        aria-label={t.previous}
                        onClick={() => stepProject(-1)}
                      >
                        <span aria-hidden="true">←</span>
                      </button>
                      <button
                        type="button"
                        className="portfolio-lightbox-nav is-next"
                        aria-label={t.next}
                        onClick={() => stepProject(1)}
                      >
                        <span aria-hidden="true">→</span>
                      </button>
                    </>
                  )}
                </div>
                <div className="portfolio-lightbox-caption">
                  <p className="portfolio-lightbox-category">
                    {t.categories[activeProject.category]}
                  </p>
                  <h2 id="portfolio-lightbox-title">
                    {activeProject[language][0]}
                  </h2>
                  <p className="portfolio-lightbox-description">
                    {activeProject[language][1]}
                  </p>
                </div>
              </>
            )}
          </dialog>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <Reveal className="contact-copy">
            <p className="eyebrow">{t.contactEyebrow}</p>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className="contact-actions">
              <a
                className="button button-secondary"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button button-secondary"
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
              >
                Facebook <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="contact-direct">
              {t.contactDirect}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={100}>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label htmlFor="contact-name">{t.name}</label>
              <input
                id="contact-name"
                name="from_name"
                type="text"
                autoComplete="name"
                placeholder={t.namePlaceholder}
                maxLength={100}
                required
              />
              <label htmlFor="contact-email">{t.email}</label>
              <input
                id="contact-email"
                name="reply_to"
                type="email"
                autoComplete="email"
                placeholder={t.emailPlaceholder}
                maxLength={150}
                required
              />
              <label htmlFor="contact-subject">{t.subject}</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder={t.subjectPlaceholder}
                maxLength={150}
                required
              />
              <label htmlFor="contact-message">{t.message}</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder={t.messagePlaceholder}
                maxLength={3000}
                required
              />
              <div className="form-hp" aria-hidden="true">
                <label htmlFor="contact-website">{t.honeypot}</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <button
                className="button button-primary"
                type="submit"
                disabled={sending}
              >
                {sending ? t.sending : t.send}
                <span aria-hidden="true">↗</span>
              </button>
              <div aria-live="polite">
                {formStatus.message && (
                  <p className={`form-feedback ${formStatus.type}`}>
                    {formStatus.message}
                    {formStatus.fallbackHref && (
                      <a
                        className="form-fallback"
                        href={formStatus.fallbackHref}
                      >
                        {t.fallback}
                      </a>
                    )}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer" inert={menuOpen}>
        <div className="footer-main">
          <div className="footer-brand-block">
            <a className="footer-brand" href="#accueil" aria-label={t.backHome}>
              <img
                className="footer-logo"
                src="/logo-nagnova.png"
                alt="NAGNOVA DESIGNER"
                width="150"
                height="34"
                loading="lazy"
              />
            </a>
            <p className="footer-tagline">{t.heroNote}</p>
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
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`}>E-mail</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

export default App;

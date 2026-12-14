// Réalisations réelles du studio : ne jamais y ajouter de projet fictif.
export const projects = [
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
    // Concept personnel : ne jamais le présenter comme une commande client.
    concept: true,
    fr: [
      "Porsche Design",
      "Concept personnel : visuel automobile au format story, réalisé hors commande.",
    ],
    en: [
      "Porsche Design",
      "Personal concept: automotive visual in story format, not a client commission.",
    ],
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

export const categoryCounts = projects.reduce(
  (counts, project) => {
    counts[project.category] = (counts[project.category] ?? 0) + 1;
    return counts;
  },
  { all: projects.length },
);

export const technologies = [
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

// Réalisations réelles du studio : ne jamais y ajouter de projet fictif.
//
// Champs d'un projet :
// - image, width, height : visuel de couverture (public/realisations/ et hd/).
// - gallery (facultatif) : autres visuels du même projet.
// - fr / en : [titre, description].
// - details (facultatif) : { fr: { objective, solution }, en: { … } }.
//   À remplir uniquement avec des informations réelles ; la fiche du projet
//   n'affiche ces rubriques que si elles sont renseignées.
export const projects = [
  {
    id: "jbl-boombox-3",
    image: "JBL-BOOMBOX-3.jpg",
    width: 800,
    height: 800,
    category: "social",
    fr: [
      "JBL Boombox 3",
      "Visuel publicitaire produit pour les réseaux sociaux : enceinte portable, 24 h d’autonomie.",
    ],
    en: [
      "JBL Boombox 3",
      "Product advertising visual for social media: portable speaker, 24-hour battery life.",
    ],
  },
  {
    id: "mofo-gasy",
    image: "MOFO-GASY.jpg",
    width: 800,
    height: 800,
    category: "social",
    fr: [
      "Mofo Gasy",
      "Visuel promotionnel pour les réseaux sociaux autour d’une spécialité malgache.",
    ],
    en: [
      "Mofo Gasy",
      "Social media promotional visual featuring a Malagasy speciality.",
    ],
  },
  {
    id: "merch-nagnova",
    image: "hoodie-nagnova.jpg",
    width: 800,
    height: 534,
    category: "merch",
    gallery: [{ image: "tshirt-nagnova.jpg", width: 800, height: 533 }],
    fr: [
      "Merch NAGNOVA",
      "Marquage textile aux couleurs du studio, présenté en mockups sur hoodie et t-shirt.",
    ],
    en: [
      "NAGNOVA merch",
      "Apparel print in the studio’s colours, shown as hoodie and T-shirt mockups.",
    ],
  },
  {
    id: "wow-burger",
    image: "wow-burger.jpg",
    width: 800,
    height: 800,
    category: "social",
    fr: ["Wow Burger", "Visuel promotionnel pour la restauration rapide."],
    en: ["Wow Burger", "Promotional fast-food design."],
  },
  {
    id: "coffee-menu",
    image: "COFFEE.jpg",
    width: 800,
    height: 800,
    category: "social",
    fr: ["Coffee Menu", "Visuel promotionnel pour un café, prix mis en avant."],
    en: ["Coffee Menu", "Promotional coffee shop visual with price highlight."],
  },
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
    id: "brochure-asaf",
    image: "brochure-esaf-recto.webp",
    width: 1600,
    height: 1131,
    category: "print",
    // Visuels supplémentaires affichés dans la fiche du projet.
    gallery: [{ image: "brochure-esaf-verso.webp", width: 1600, height: 1131 }],
    fr: [
      "Brochure ASAF",
      "Dépliant trois volets (recto et verso) pour l’Association Sainte Fatima, avec la présentation de ses axes d’action.",
    ],
    en: [
      "ASAF brochure",
      "Tri-fold brochure (front and back) for the Sainte Fatima Association, presenting its areas of action.",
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
];

export const categoryCounts = projects.reduce(
  (counts, project) => {
    counts[project.category] = (counts[project.category] ?? 0) + 1;
    return counts;
  },
  { all: projects.length },
);

// Logos officiels des logiciels (public/outils/), dans leurs couleurs d'origine.
// `wordmark` : le logo contient déjà le nom, qui n'est donc pas répété.
export const technologies = [
  { name: "Illustrator", logo: "illustrator.svg" },
  { name: "InDesign", logo: "indesign.svg" },
  { name: "Canva", logo: "canva.svg", wordmark: true },
  { name: "Photoshop", logo: "photoshop.svg" },
  { name: "Lightroom", logo: "lightroom.svg" },
  { name: "Premiere Pro", logo: "premiere.svg" },
  { name: "After Effects", logo: "after-effects.svg" },
];

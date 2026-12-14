// Coordonnées et réglages globaux du site NAGNOVA DESIGNER.
export const CONTACT_EMAIL = "contact.nagnova@gmail.com";
export const WHATSAPP_URL = "https://wa.me/261383963224";
// Lien WhatsApp avec un premier message prérempli.
export const whatsappLink = (message) =>
  message ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}` : WHATSAPP_URL;
// Événement qui applique un filtre au portfolio depuis une autre section.
export const PORTFOLIO_FILTER_EVENT = "nagnova:portfolio-filter";
export const FACEBOOK_URL = "https://www.facebook.com/nagnova.design";

export const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_i4swkdg";
export const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_iqqzjw4";
export const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "EnAD4Mi1DEUkLsLMM";

export const LANGUAGE_KEY = "nagnova-language";
export const LIGHTBOX_STATE = "nagnovaLightbox";
export const MOBILE_MENU_QUERY = "(max-width: 960px)";
export const CURRENT_YEAR = new Date().getFullYear();

// Sections listées dans la navigation, dans l'ordre d'affichage.
export const SECTION_IDS = [
  "accueil",
  "realisations",
  "services",
  "methode",
  "apropos",
];
export const OBSERVED_SECTIONS = [...SECTION_IDS, "contact"];

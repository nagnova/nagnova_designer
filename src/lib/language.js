import { LANGUAGE_KEY } from "../data/site.js";

export function readStoredLanguage() {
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

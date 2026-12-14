import { CONTACT_EMAIL, FACEBOOK_URL, whatsappLink } from "../data/site.js";

// Liens WhatsApp, Facebook et e-mail, partagés par le menu mobile et le footer.
export default function SocialLinks({ whatsappMessage }) {
  return (
    <>
      <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
      <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">
        Facebook
      </a>
      <a href={`mailto:${CONTACT_EMAIL}`}>E-mail</a>
    </>
  );
}

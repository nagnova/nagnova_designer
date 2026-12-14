import { useState } from "react";
import {
  CONTACT_EMAIL,
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  FACEBOOK_URL,
  whatsappLink,
} from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Contact({ t }) {
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);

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
      // Chargé à la demande : la bibliothèque n’alourdit pas l’ouverture du site.
      const { default: emailjs } = await import("@emailjs/browser");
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

  return (
    <section className="contact-section section-wrap" id="contact">
      <Reveal className="contact-copy">
        <p className="eyebrow">{t.contactEyebrow}</p>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactText}</p>
        <div className="contact-actions">
          <a
            className="button button-secondary"
            href={whatsappLink(t.whatsappMessage)}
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
                  <a className="form-fallback" href={formStatus.fallbackHref}>
                    {t.fallback}
                  </a>
                )}
              </p>
            )}
          </div>
        </form>
      </Reveal>
    </section>
  );
}

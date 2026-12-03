export const CONTACT_PHONE_DISPLAY = "06 79 61 36 53";
export const CONTACT_PHONE_HREF = "tel:+212679613653";

export const HEAD_OFFICE_ADDRESS = "Fès, Maroc";
export const HEAD_OFFICE_PHONES = [
  { display: "05 35 65 74 98", href: "tel:+212535657498" },
  { display: "05 35 65 79 14", href: "tel:+212535657914" },
] as const;

const WHATSAPP_BASE = "https://wa.me/212679613653";

function buildWhatsAppUrl(encodedText: string): string {
  return `${WHATSAPP_BASE}?text=${encodedText}`;
}

export function buildWhatsAppMessageUrl(message: string): string {
  return buildWhatsAppUrl(encodeURIComponent(message));
}

export const WHATSAPP_LINKS = {
  header: buildWhatsAppUrl(
    "Bonjour%2C%20je%20suis%20opticien%20et%20je%20souhaite%20recevoir%20le%20catalogue%20professionnel.",
  ),
  hero: buildWhatsAppUrl(
    "Bonjour%2C%20je%20souhaite%20recevoir%20le%20catalogue%20et%20les%20prix%20professionnels.",
  ),
  howToOrder: buildWhatsAppUrl(
    "Bonjour%2C%20je%20souhaite%20passer%20commande.%20Voici%20mes%20r%C3%A9f%C3%A9rences%20%3A",
  ),
  faq: buildWhatsAppUrl("Bonjour%2C%20j%27ai%20une%20question%20sur%20vos%20produits."),
  finalCta: buildWhatsAppUrl(
    "Bonjour%2C%20je%20souhaite%20ouvrir%20un%20compte%20professionnel%20et%20recevoir%20le%20catalogue.",
  ),
  contact: buildWhatsAppUrl(
    "Bonjour%2C%20je%20souhaite%20recevoir%20le%20catalogue%20professionnel.",
  ),
  stickyBar: buildWhatsAppUrl(
    "Bonjour%2C%20je%20suis%20opticien%20et%20je%20souhaite%20recevoir%20le%20catalogue%20professionnel.",
  ),
  founder: buildWhatsAppMessageUrl(
    "Bonjour Imad, je suis opticien et je souhaite recevoir le catalogue WordOptique.",
  ),
} as const;

export const WHATSAPP_HREF = WHATSAPP_LINKS.hero;

export const WHATSAPP_MICRO_COPY =
  "Envoyez « Catalogue » avec votre numéro d'ordre. Réponse sous 24h ouvrées.";

import type { Metadata } from "next";

import { HomeLandingClient } from "@/components/home-landing-client";

const pageTitle =
  "WordOptique — Distributeur B2B de lentilles de contact au Maroc | WhatsApp 06 79 61 36 53";
const pageDescription =
  "Distributeur B2B de lentilles de contact au Maroc et en Afrique. Marques exclusives et officielles, stock réel à Fès, traçabilité réglementaire. Catalogue et prix par WhatsApp — réponse sous 24h.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function WordOptiqueHome() {
  return <HomeLandingClient />;
}

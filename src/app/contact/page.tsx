import type { Metadata } from "next";

import { ContactPage } from "@/components/contact-page-client";

const pageTitle = "Contactez WordOptique — Distributeur B2B de lentilles au Maroc";
const pageDescription =
  "Contactez WordOptique sur WhatsApp au 06 79 61 36 53 ou par téléphone au siège de Fès (05 35 65 74 98 / 05 35 65 79 14), ou demandez à être rappelé sous 24h ouvrées.";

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

export default function ContactRoute() {
  return <ContactPage />;
}

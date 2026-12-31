import type { Metadata } from "next";

import { EnergyColorClient } from "@/components/energy-color-client";

const pageTitle =
  "Energy Lens Color — 24 teintes de lentilles colorées B2B (Color Blends, Dimensions, Colors) | WordOptique";
const pageDescription =
  "Découvrez les 24 teintes officielles Energy Lens Color (11 avec correction de -0,50 à -10,00 D., 13 sans correction Plan). Lentilles trimestrielles 43% H₂O, 57% POLYHEMA. Commande B2B opticiens sur WhatsApp.";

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

export default function EnergyColorPage() {
  return <EnergyColorClient />;
}

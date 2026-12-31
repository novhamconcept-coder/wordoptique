import type { Metadata } from "next";

import { CatalogueProPage } from "@/components/catalogue-pro-client";
import { fetchCatalogProducts } from "@/lib/sanity";

const pageTitle = "Catalogue professionnel B2B — Lentilles, entretien & diagnostic | WordOptique";
const pageDescription =
  "Consultez le catalogue B2B WordOptique réservé aux opticiens et optométristes : Energy Lens, Aqua Light HM & GP, Celestine, Aveo, Mark'ennovy, Oté, Speciality, Smartlens, Lenticon, Dreamcon. Tarifs sur WhatsApp.";

export const revalidate = 60;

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

export default async function CatalogueProRoute({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const rawMarque = resolvedSearchParams["marque"];
  const marque = typeof rawMarque === "string" && rawMarque.trim() ? rawMarque.trim() : undefined;

  const { products } = await fetchCatalogProducts();

  return <CatalogueProPage initialBrandSlug={marque} products={products} />;
}

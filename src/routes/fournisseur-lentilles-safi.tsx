import { createFileRoute } from "@tanstack/react-router";

import { CityLandingPage } from "@/components/city-landing-page";
import { CITY_PAGES } from "@/lib/city-pages";

const cityData = CITY_PAGES.safi;

export const Route = createFileRoute("/fournisseur-lentilles-safi")({
  head: () => ({
    meta: [
      { title: cityData.metaTitle },
      { name: "description", content: cityData.metaDescription },
      { property: "og:title", content: cityData.metaTitle },
      { property: "og:description", content: cityData.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SafiLandingPage,
});

export function SafiLandingPage() {
  return <CityLandingPage data={cityData} />;
}

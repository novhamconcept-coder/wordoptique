import type { Metadata } from "next";

import { CityLandingPage } from "@/components/city-landing-page";
import { CITY_PAGES } from "@/lib/city-pages";

const cityData = CITY_PAGES.settat;

export const metadata: Metadata = {
  title: cityData.metaTitle,
  description: cityData.metaDescription,
  openGraph: {
    title: cityData.metaTitle,
    description: cityData.metaDescription,
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: cityData.metaTitle,
    description: cityData.metaDescription,
  },
};

export default function SettatLandingPage() {
  return <CityLandingPage data={cityData} />;
}

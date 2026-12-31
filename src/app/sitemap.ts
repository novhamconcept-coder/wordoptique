import type { MetadataRoute } from "next";

import { CITY_NAV_LINKS } from "@/lib/city-pages";

const SITE_URL = (process.env["NEXT_PUBLIC_SITE_URL"] || "https://wordoptique.com").replace(
  /\/$/,
  "",
);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/catalogue-pro`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/energy-color`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const cityRoutes: MetadataRoute.Sitemap = CITY_NAV_LINKS.map((city) => ({
    url: `${SITE_URL}${city.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...cityRoutes];
}

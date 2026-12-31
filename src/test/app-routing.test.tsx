import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

const EXPECTED_ROUTES = [
  "/",
  "/catalogue-pro",
  "/energy-color",
  "/contact",
  "/fournisseur-lentilles-casablanca",
  "/fournisseur-lentilles-rabat",
  "/fournisseur-lentilles-agadir",
  "/fournisseur-lentilles-marrakech",
  "/fournisseur-lentilles-settat",
  "/fournisseur-lentilles-khouribga",
  "/fournisseur-lentilles-safi",
] as const;

describe("Next.js App Router routes & SEO metadata", () => {
  it("has an App Router page.tsx file for every expected route and omits /a-propos", () => {
    const appDir = path.resolve(process.cwd(), "src/app");

    for (const route of EXPECTED_ROUTES) {
      const pagePath =
        route === "/"
          ? path.join(appDir, "page.tsx")
          : path.join(appDir, route.slice(1), "page.tsx");
      expect(existsSync(pagePath), `Expected page file at ${pagePath}`).toBe(true);
    }

    expect(existsSync(path.join(appDir, "a-propos", "page.tsx"))).toBe(false);
    expect(existsSync(path.join(appDir, "layout.tsx"))).toBe(true);
    expect(existsSync(path.join(appDir, "not-found.tsx"))).toBe(true);
    expect(existsSync(path.join(appDir, "api", "revalidate", "route.ts"))).toBe(true);
  });

  it("publishes all 11 routes in sitemap.ts and exposes robots.ts pointing to sitemap.xml", () => {
    const entries = sitemap();
    const paths = entries.map((entry) => new URL(entry.url).pathname);

    expect(paths).toEqual([...EXPECTED_ROUTES]);
    expect(paths).not.toContain("/a-propos");

    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toMatch(/\/sitemap\.xml$/);
  });
});

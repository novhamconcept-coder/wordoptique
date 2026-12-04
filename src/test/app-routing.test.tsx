import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches /contact cleanly and does not route /a-propos", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/contact").at(-1)?.routeId).toBe("/contact");
    expect(router.matchRoutes("/a-propos").at(-1)?.routeId).not.toBe("/a-propos");
  });

  it("matches all localized SEO city routes cleanly", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/fournisseur-lentilles-casablanca").at(-1)?.routeId).toBe(
      "/fournisseur-lentilles-casablanca",
    );
    expect(router.matchRoutes("/fournisseur-lentilles-rabat").at(-1)?.routeId).toBe(
      "/fournisseur-lentilles-rabat",
    );
    expect(router.matchRoutes("/fournisseur-lentilles-agadir").at(-1)?.routeId).toBe(
      "/fournisseur-lentilles-agadir",
    );
    expect(router.matchRoutes("/fournisseur-lentilles-marrakech").at(-1)?.routeId).toBe(
      "/fournisseur-lentilles-marrakech",
    );
    expect(router.matchRoutes("/fournisseur-lentilles-settat").at(-1)?.routeId).toBe(
      "/fournisseur-lentilles-settat",
    );
    expect(router.matchRoutes("/fournisseur-lentilles-khouribga").at(-1)?.routeId).toBe(
      "/fournisseur-lentilles-khouribga",
    );
    expect(router.matchRoutes("/fournisseur-lentilles-safi").at(-1)?.routeId).toBe(
      "/fournisseur-lentilles-safi",
    );
  });
});

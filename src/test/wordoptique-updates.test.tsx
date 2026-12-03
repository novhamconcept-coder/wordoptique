import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRootRouteWithContext,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { toast } from "sonner";

import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  HEAD_OFFICE_ADDRESS,
  HEAD_OFFICE_PHONES,
  WHATSAPP_LINKS,
  WHATSAPP_MICRO_COPY,
} from "@/lib/contact-links";
import {
  AGADIR_WHATSAPP_HREF,
  CASABLANCA_WHATSAPP_HREF,
  CITY_PAGE_LIST,
  MARRAKECH_WHATSAPP_HREF,
  RABAT_WHATSAPP_HREF,
} from "@/lib/city-pages";
import { BRANDS, EXCLUSIVE_BRANDS, FAQ_ITEMS, PARTNER_BRANDS } from "@/lib/wordoptique-content";
import { callbackRequestSchema } from "@/lib/callback-schema";
import { CityLandingPage } from "@/components/city-landing-page";
import {
  BrandCard,
  SiteFooter,
  SiteHeader,
  StickyMobileActionBar,
  WhatsAppButton,
} from "@/components/site-shell";
import { RootComponent } from "@/routes/__root";
import { FounderAboutPage } from "@/routes/a-propos";
import { AgadirLandingPage } from "@/routes/fournisseur-lentilles-agadir";
import { CasablancaLandingPage } from "@/routes/fournisseur-lentilles-casablanca";
import { MarrakechLandingPage } from "@/routes/fournisseur-lentilles-marrakech";
import { RabatLandingPage } from "@/routes/fournisseur-lentilles-rabat";
import { FaqAccordion, WordOptiqueHome } from "@/routes/index";
import { ContactPage } from "@/routes/contact";

function renderWithRouter(ui: React.ReactNode) {
  const rootRoute = createRootRoute({
    component: () => <>{ui}</>,
  });
  const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: "/" });
  const aboutRoute = createRoute({ getParentRoute: () => rootRoute, path: "/a-propos" });
  const contactRoute = createRoute({ getParentRoute: () => rootRoute, path: "/contact" });
  const catalogueRoute = createRoute({ getParentRoute: () => rootRoute, path: "/catalogue-pro" });
  const casablancaRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/fournisseur-lentilles-casablanca",
  });
  const rabatRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/fournisseur-lentilles-rabat",
  });
  const agadirRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/fournisseur-lentilles-agadir",
  });
  const marrakechRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/fournisseur-lentilles-marrakech",
  });
  const settatRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/fournisseur-lentilles-settat",
  });
  const khouribgaRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/fournisseur-lentilles-khouribga",
  });
  const safiRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/fournisseur-lentilles-safi",
  });
  const routeTree = rootRoute.addChildren([
    indexRoute,
    aboutRoute,
    contactRoute,
    catalogueRoute,
    casablancaRoute,
    rabatRoute,
    agadirRoute,
    marrakechRoute,
    settatRoute,
    khouribgaRoute,
    safiRoute,
  ]);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });

  return render(<RouterProvider router={router} />);
}

describe("WordOptique contact links & metadata rules", () => {
  it("uses 06 79 61 36 53 for WhatsApp/mobile and Fès head office numbers", () => {
    expect(CONTACT_PHONE_DISPLAY).toBe("06 79 61 36 53");
    expect(CONTACT_PHONE_HREF).toBe("tel:+212679613653");
    expect(HEAD_OFFICE_ADDRESS).toBe("Fès, Maroc");
    expect(HEAD_OFFICE_PHONES).toEqual([
      { display: "05 35 65 74 98", href: "tel:+212535657498" },
      { display: "05 35 65 79 14", href: "tel:+212535657914" },
    ]);
  });

  it("provides exact source-specific WhatsApp URLs on 212679613653", () => {
    expect(WHATSAPP_LINKS.header).toBe(
      "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20opticien%20et%20je%20souhaite%20recevoir%20le%20catalogue%20professionnel.",
    );
    expect(WHATSAPP_LINKS.hero).toBe(
      "https://wa.me/212679613653?text=Bonjour%2C%20je%20souhaite%20recevoir%20le%20catalogue%20et%20les%20prix%20professionnels.",
    );
    expect(WHATSAPP_LINKS.howToOrder).toBe(
      "https://wa.me/212679613653?text=Bonjour%2C%20je%20souhaite%20passer%20commande.%20Voici%20mes%20r%C3%A9f%C3%A9rences%20%3A",
    );
    expect(WHATSAPP_LINKS.faq).toBe(
      "https://wa.me/212679613653?text=Bonjour%2C%20j%27ai%20une%20question%20sur%20vos%20produits.",
    );
    expect(WHATSAPP_LINKS.finalCta).toBe(
      "https://wa.me/212679613653?text=Bonjour%2C%20je%20souhaite%20ouvrir%20un%20compte%20professionnel%20et%20recevoir%20le%20catalogue.",
    );
    expect(WHATSAPP_LINKS.contact).toBe(
      "https://wa.me/212679613653?text=Bonjour%2C%20je%20souhaite%20recevoir%20le%20catalogue%20professionnel.",
    );
    expect(WHATSAPP_LINKS.stickyBar).toBe(
      "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20opticien%20et%20je%20souhaite%20recevoir%20le%20catalogue%20professionnel.",
    );
    expect(WHATSAPP_MICRO_COPY).toBe(
      "Envoyez « Catalogue » avec votre numéro d'ordre. Réponse sous 24h ouvrées.",
    );
  });
});

describe("Header & Footer navigation + WhatsApp standardization", () => {
  it("contains main nav items, Villes dropdown with Casablanca, and footer city links", async () => {
    renderWithRouter(
      <>
        <SiteHeader />
        <SiteFooter />
      </>,
    );

    const headerNav = await screen.findByRole("navigation", { name: "Navigation principale" });
    const headerLinks = Array.from(headerNav.querySelectorAll("a"));
    expect(headerLinks.map((link) => link.textContent)).toEqual([
      "Nos marques",
      "Qualité & Réglementation",
      "Le Dirigeant",
      "Contact",
    ]);
    expect(headerLinks[2]).toHaveAttribute("href", "/a-propos");
    expect(headerLinks[3]).toHaveAttribute("href", "/contact");

    const villesButton = screen.getByRole("button", { name: "Villes" });
    expect(villesButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(villesButton);
    expect(villesButton).toHaveAttribute("aria-expanded", "true");

    const casablancaItem = screen.getByRole("menuitem", { name: "Casablanca" });
    const rabatItem = screen.getByRole("menuitem", { name: "Rabat, Salé & Témara" });
    const agadirItem = screen.getByRole("menuitem", { name: "Agadir & Souss-Massa" });
    const marrakechItem = screen.getByRole("menuitem", { name: "Marrakech" });
    const settatItem = screen.getByRole("menuitem", { name: "Settat" });
    const khouribgaItem = screen.getByRole("menuitem", { name: "Khouribga" });
    const safiItem = screen.getByRole("menuitem", { name: "Safi" });
    expect(casablancaItem).toHaveAttribute("href", "/fournisseur-lentilles-casablanca");
    expect(rabatItem).toHaveAttribute("href", "/fournisseur-lentilles-rabat");
    expect(agadirItem).toHaveAttribute("href", "/fournisseur-lentilles-agadir");
    expect(marrakechItem).toHaveAttribute("href", "/fournisseur-lentilles-marrakech");
    expect(settatItem).toHaveAttribute("href", "/fournisseur-lentilles-settat");
    expect(khouribgaItem).toHaveAttribute("href", "/fournisseur-lentilles-khouribga");
    expect(safiItem).toHaveAttribute("href", "/fournisseur-lentilles-safi");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(villesButton).toHaveAttribute("aria-expanded", "false");

    const footerNavHeading = screen.getByRole("heading", { name: "Navigation" });
    const footerNavList = footerNavHeading.parentElement?.querySelector("ul");
    const footerLinks = Array.from(footerNavList?.querySelectorAll("a") ?? []);
    expect(footerLinks.map((link) => link.textContent)).toEqual([
      "Nos marques",
      "Qualité & Réglementation",
      "Le Dirigeant",
      "Contact",
    ]);
    expect(footerLinks[2]).toHaveAttribute("href", "/a-propos");
    expect(footerLinks[3]).toHaveAttribute("href", "/contact");

    const footerVillesHeading = screen.getByRole("heading", { name: "Villes" });
    const footerVillesList = footerVillesHeading.parentElement?.querySelector("ul");
    const footerCityLinks = Array.from(footerVillesList?.querySelectorAll("a") ?? []);
    expect(footerCityLinks.map((link) => link.getAttribute("href"))).toEqual([
      "/fournisseur-lentilles-casablanca",
      "/fournisseur-lentilles-rabat",
      "/fournisseur-lentilles-agadir",
      "/fournisseur-lentilles-marrakech",
      "/fournisseur-lentilles-settat",
      "/fournisseur-lentilles-khouribga",
      "/fournisseur-lentilles-safi",
    ]);

    const footerContactHeading = screen.getByRole("heading", { name: "Contact" });
    const footerContactAddress = footerContactHeading.parentElement?.querySelector("address");
    expect(footerContactAddress?.textContent).toContain("Siège social : Fès, Maroc");
    expect(footerContactAddress?.textContent).not.toContain("Casablanca");
    expect(footerContactAddress?.textContent).toContain("Siège :");
    expect(footerContactAddress?.textContent).toContain("Gérant :");
    expect(footerContactAddress?.querySelector('a[href="tel:+212535657498"]')).not.toBeNull();
    expect(footerContactAddress?.querySelector('a[href="tel:+212535657914"]')).not.toBeNull();
    expect(footerContactAddress?.querySelector('a[href="tel:+212679613653"]')).not.toBeNull();
    const footerWhatsAppLink = footerContactAddress?.querySelector(
      `a[href="${WHATSAPP_LINKS.contact}"]`,
    );
    expect(footerWhatsAppLink).not.toBeNull();
    expect(footerWhatsAppLink?.textContent).toContain("06 79 61 36 53");
    expect(footerContactAddress?.querySelector(".bg-\\[\\#25D366\\] svg")).not.toBeNull();

    const logoImages = screen.getAllByAltText("Logo WordOptique");
    expect(logoImages).toHaveLength(2);
    const headerLogo = logoImages[0];
    const footerLogo = logoImages[1];
    expect(headerLogo).toHaveAttribute("src", "/wordoptique-logo.png");
    expect(headerLogo).toHaveAttribute("loading", "lazy");
    expect(headerLogo?.className).toContain("h-[32px]");
    expect(headerLogo?.closest("a")).toHaveAttribute("href", "/");
    expect(headerLogo?.closest("a")?.textContent).toBe("");

    const headerEl = headerLogo?.closest("header");
    expect(headerEl?.className).toContain("fixed");
    expect(headerEl?.className).toContain("bg-white");
    expect(headerEl?.className).toContain("shadow-");
    expect(headerEl?.textContent).not.toContain(WHATSAPP_MICRO_COPY);

    const headerPhoneLink = headerEl?.querySelector(`a[href="${CONTACT_PHONE_HREF}"]`);
    expect(headerPhoneLink).not.toBeNull();
    expect(headerPhoneLink?.textContent).toContain("06 79 61 36 53");
    expect(headerPhoneLink?.querySelector("svg")).not.toBeNull();

    const headerWhatsAppLink = headerEl?.querySelector(`a[href="${WHATSAPP_LINKS.header}"]`);
    expect(headerWhatsAppLink).not.toBeNull();
    expect(headerWhatsAppLink?.className).toContain("rounded-[8px]");
    expect(headerWhatsAppLink?.className).toContain("px-5");
    expect(headerWhatsAppLink?.className).toContain("py-[10px]");
    expect(headerWhatsAppLink?.className).toContain("bg-[#25D366]");

    expect(footerLogo).toHaveAttribute("src", "/wordoptique-logo.png");
    expect(footerLogo).toHaveAttribute("loading", "lazy");
    expect(footerLogo?.className).toContain("h-[48px]");
    expect(footerLogo?.className).toContain("brightness-0");
    expect(footerLogo?.className).toContain("invert");
    expect(footerLogo?.closest("a")?.textContent).toBe("");

    expect(screen.queryByText("Catalogue pro")).not.toBeInTheDocument();
  });

  it("renders Fès headquarters, catalog section, visual photography, and animations on homepage", async () => {
    const { container } = renderWithRouter(<WordOptiqueHome />);

    const heroImg = await screen.findByAltText(
      "Stock de fournitures médicales et boîtes de lentilles WordOptique",
    );
    expect(heroImg).toHaveAttribute("src", expect.stringContaining("images.unsplash.com"));
    expect(heroImg).toHaveAttribute("loading", "lazy");
    expect(heroImg.closest(".hero-image-reveal")).not.toBeNull();

    const heroHeading = screen.getByRole("heading", {
      level: 1,
      name: "Distributeur B2B de lentilles de contact au Maroc",
    });
    expect(heroHeading.className).toContain("md:text-[40px]");
    expect(heroHeading.className).toContain("mb-6");

    const stockProof = screen.getByText("Stock réel à Fès · Livraison 24-48h au Maroc");
    expect(stockProof).toBeInTheDocument();
    expect(stockProof.closest("li")?.className).toContain("text-[14px]");
    expect(stockProof.closest("li")?.className).toContain("text-[#475467]");
    expect(stockProof.closest("ul")?.className).toContain("flex-col");
    expect(stockProof.closest("ul")?.className).not.toContain("sm:flex-row");

    expect(
      screen.getByRole("heading", { level: 2, name: "Nos marques et partenaires" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Nos marques exclusives" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Energy Lens").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText("Aqua Light HM").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText("Oté").length).toBeGreaterThanOrEqual(2);
    expect(
      screen.getByRole("heading", { level: 3, name: "Nos marques partenaires" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Avero")).toBeInTheDocument();
    expect(screen.getByText("Mark'ennovy")).toBeInTheDocument();
    expect(screen.getByText("Hera")).toBeInTheDocument();
    expect(screen.getByText("Speciality")).toBeInTheDocument();
    expect(screen.getByText("Claria")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Un catalogue complet pour tous les besoins de vos patients",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Lentilles spécialisées")).toBeInTheDocument();
    expect(screen.getByText("Produits d'entretien")).toBeInTheDocument();
    expect(screen.getByText("Matériel de diagnostic")).toBeInTheDocument();

    const proCatalogSection = container.querySelector("#catalogue-professionnel");
    expect(proCatalogSection?.textContent).toContain("Energy Lens");
    expect(proCatalogSection?.textContent).toContain("Aqua Light HM");
    expect(proCatalogSection?.textContent).toContain("Oté");
    expect(proCatalogSection?.textContent).not.toContain("Alcon");
    expect(proCatalogSection?.textContent).not.toContain("CooperVision");
    expect(proCatalogSection?.textContent).not.toContain("Bausch + Lomb");

    const qualityImg = screen.getByAltText(
      "Boîte Aqua Light HM avec numéro de lot, date de péremption et marquage CE vérifiés",
    );
    expect(qualityImg).toHaveAttribute("src", "/produit.png");
    expect(qualityImg).toHaveAttribute("loading", "lazy");
    expect(qualityImg.className).toContain("hover:scale-[1.03]");

    expect(screen.getByText("Un stock réel, à Fès")).toBeInTheDocument();
    const depotImg = screen.getByAltText("Photo : dépôt WordOptique à Fès");
    expect(depotImg).toHaveAttribute("src", expect.stringContaining("images.unsplash.com"));
    expect(depotImg).toHaveAttribute("loading", "lazy");
    expect(depotImg.closest(".depot-image-reveal")).not.toBeNull();
    expect(depotImg.className).toContain("hover:scale-[1.03]");
    expect(depotImg.className).toContain("duration-300");

    const imadAvatar = screen.getByRole("img", {
      name: "Imad, responsable des comptes opticiens chez WordOptique",
    });
    expect(imadAvatar.parentElement?.className).toContain("rounded-full");
    expect(imadAvatar.parentElement?.className).toContain("border-[#00A99D]");
    expect(imadAvatar.className).toContain("group-hover:scale-[1.03]");

    expect(container.querySelector(".whatsapp-pulse-icon")).not.toBeNull();
    expect(container.querySelectorAll("[data-reveal-step]").length).toBe(3);
    expect(container.querySelector(".border-dashed")).not.toBeNull();
    expect(container.querySelectorAll("[data-reveal]").length).toBeGreaterThanOrEqual(5);
  });

  it("styles WhatsAppButton with official #25D366 green, hover scale, and Lucide MessageCircle icon", () => {
    render(<WhatsAppButton href={WHATSAPP_LINKS.hero}>Commander sur WhatsApp</WhatsAppButton>);
    const link = screen.getByRole("link", { name: "Commander sur WhatsApp" });
    expect(link.className).toContain("bg-[#25D366]");
    expect(link.className).toContain("hover:scale-[1.02]");
    expect(link.className).toContain("hover:shadow-md");
    expect(link.className).not.toContain("bg-accent-strong");
    expect(link.querySelector("svg")).not.toBeNull();
  });
});

describe("Casablanca localized SEO landing page", () => {
  it("renders updated Casablanca copy, 3 cards, local phones, WhatsApp CTA, SEO text, and FAQ", async () => {
    renderWithRouter(<CasablancaLandingPage />);

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Grossiste en lentilles de contact à Casablanca pour opticiens et pharmacies",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "WordOptique approvisionne les professionnels de la santé visuelle de Casablanca (Maârif, Gauthier, Centre-ville, Derb Ghallef, Hay Hassani) en marques officielles (Alcon, CooperVision, Bausch + Lomb).",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Pourquoi nous faire confiance" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Réassort fiable et rapide")).toBeInTheDocument();
    expect(screen.getByText("Confort et hygiène (Climat côtier)")).toBeInTheDocument();
    expect(screen.getByText("Aidez vos patients à rester fidèles")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Votre contact local à Casablanca" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Pour toute demande de catalogue (lentilles pour opticiens, solutions d'entretien pour pharmacies), contactez directement notre représentant local.",
      ),
    ).toBeInTheDocument();

    const phone1Links = screen.getAllByRole("link", { name: "06 79 61 36 53" });
    expect(phone1Links.length).toBeGreaterThanOrEqual(1);
    phone1Links.forEach((link) => expect(link).toHaveAttribute("href", "tel:+212679613653"));

    expect(screen.getByRole("link", { name: "07 72 46 00 08" })).toHaveAttribute(
      "href",
      "tel:+212772460008",
    );

    const whatsappCtas = screen.getAllByRole("link", { name: "Recevoir le catalogue pro" });
    expect(whatsappCtas.length).toBeGreaterThanOrEqual(1);
    whatsappCtas.forEach((link) => {
      expect(link).toHaveAttribute(
        "href",
        "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20professionnel%20%C3%A0%20Casablanca%20(opticien%20ou%20pharmacien)%20et%20je%20souhaite%20recevoir%20le%20catalogue.",
      );
      expect(link).toHaveAttribute("href", CASABLANCA_WHATSAPP_HREF);
      expect(link.className).toContain("bg-[#25D366]");
      expect(link.querySelector("svg")).not.toBeNull();
    });

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Votre partenaire d'approvisionnement à Casablanca",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Questions fréquentes à Casablanca" }),
    ).toBeInTheDocument();
    const faqQ1 = screen.getByRole("button", { name: "Livrez-vous le jour même à Casablanca ?" });
    const faqQ2 = screen.getByRole("button", {
      name: "Vendez-vous directement aux particuliers ?",
    });
    expect(faqQ1).toHaveAttribute("aria-expanded", "true");
    expect(faqQ2).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(faqQ2);
    expect(faqQ2).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(
        "Non. Nous sommes un distributeur exclusivement B2B. En travaillant avec nous, vous protégez votre chiffre d'affaires face aux sites de vente en ligne aux particuliers.",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "Vous n'êtes pas à Casablanca ? Voir toutes nos villes desservies.",
      }),
    ).toHaveAttribute("href", "/");
    expect(
      screen.getByRole("link", { name: "Une question ? Appelez notre siège." }),
    ).toHaveAttribute("href", "/contact");
  });
});

describe("Rabat localized SEO landing page", () => {
  it("renders exact Rabat copy, 3 cards, local phones, WhatsApp CTA, SEO text, FAQ, and footer CTA", async () => {
    renderWithRouter(<RabatLandingPage />);

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Grossiste en lentilles de contact à Rabat pour opticiens et pharmacies",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "WordOptique approvisionne les professionnels de la santé visuelle de Rabat, Salé et Témara (Agdal, Hay Riad, Hassan-Océan, Souissi) en marques officielles (Alcon, CooperVision, Bausch + Lomb).",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Pourquoi les professionnels de Rabat nous font confiance",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Réassort fiable et rapide")).toBeInTheDocument();
    expect(screen.getByText("Confort et hygiène (Climat océanique)")).toBeInTheDocument();
    expect(screen.getByText("Tournées locales régulières")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Votre contact local à Rabat" }),
    ).toBeInTheDocument();

    const phone1Links = screen.getAllByRole("link", { name: "06 79 61 36 53" });
    expect(phone1Links.length).toBeGreaterThanOrEqual(1);
    phone1Links.forEach((link) => expect(link).toHaveAttribute("href", "tel:+212679613653"));

    expect(screen.getByRole("link", { name: "06 60 85 89 83" })).toHaveAttribute(
      "href",
      "tel:+212660858983",
    );

    const whatsappCtas = screen.getAllByRole("link", {
      name: "Recevoir le catalogue pro à Rabat",
    });
    expect(whatsappCtas.length).toBeGreaterThanOrEqual(1);
    whatsappCtas.forEach((link) => {
      expect(link).toHaveAttribute(
        "href",
        "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20professionnel%20%C3%A0%20Rabat%20et%20je%20souhaite%20recevoir%20le%20catalogue.",
      );
      expect(link).toHaveAttribute("href", RABAT_WHATSAPP_HREF);
      expect(link.className).toContain("bg-[#25D366]");
      expect(link.querySelector("svg")).not.toBeNull();
    });

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Votre partenaire d'approvisionnement à Rabat, Salé et Témara",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Questions fréquentes à Rabat" }),
    ).toBeInTheDocument();
    const faqQ1 = screen.getByRole("button", { name: "Livrez-vous à Salé et Témara ?" });
    const faqQ2 = screen.getByRole("button", { name: "Livrez-vous le jour même à Rabat ?" });
    expect(faqQ1).toHaveAttribute("aria-expanded", "true");
    expect(faqQ2).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(faqQ2);
    expect(faqQ2).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(
        "Pour les commandes passées le matin, nous faisons le maximum pour livrer le jour même à Rabat et Salé. Les autres commandes sont livrées sous 24h à 48h.",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "Vous n'êtes pas à Rabat ? Voir toutes nos villes desservies.",
      }),
    ).toHaveAttribute("href", "/");
  });
});

describe("Agadir localized SEO landing page", () => {
  it("renders exact Agadir copy, 3 cards, local phones, WhatsApp CTA, SEO text, FAQ, and footer CTA", async () => {
    renderWithRouter(<AgadirLandingPage />);

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Grossiste en lentilles de contact à Agadir pour opticiens et pharmacies",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "WordOptique approvisionne les professionnels de la santé visuelle d'Agadir et du Souss-Massa (Talborjt, Centre-ville, Hay Salam, Inezgane, Aït Melloul) en marques officielles (Alcon, CooperVision, Bausch + Lomb).",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Pourquoi les professionnels d'Agadir nous font confiance",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Réassort prévisible et planifié")).toBeInTheDocument();
    expect(screen.getByText("Adapté au climat du Souss")).toBeInTheDocument();
    expect(screen.getByText("Prêt pour la saison touristique")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Votre contact local à Agadir" }),
    ).toBeInTheDocument();

    const phone1Links = screen.getAllByRole("link", { name: "06 79 61 36 53" });
    expect(phone1Links.length).toBeGreaterThanOrEqual(1);
    phone1Links.forEach((link) => expect(link).toHaveAttribute("href", "tel:+212679613653"));

    expect(screen.getByRole("link", { name: "06 58 53 63 61" })).toHaveAttribute(
      "href",
      "tel:+212658536361",
    );

    const whatsappCtas = screen.getAllByRole("link", {
      name: "Recevoir le catalogue pro à Agadir",
    });
    expect(whatsappCtas.length).toBeGreaterThanOrEqual(1);
    whatsappCtas.forEach((link) => {
      expect(link).toHaveAttribute(
        "href",
        "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20professionnel%20%C3%A0%20Agadir%20et%20je%20souhaite%20recevoir%20le%20catalogue.",
      );
      expect(link).toHaveAttribute("href", AGADIR_WHATSAPP_HREF);
      expect(link.className).toContain("bg-[#25D366]");
      expect(link.querySelector("svg")).not.toBeNull();
    });

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Votre partenaire d'approvisionnement à Agadir et dans le Souss-Massa",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Questions fréquentes à Agadir" }),
    ).toBeInTheDocument();
    const faqQ1 = screen.getByRole("button", {
      name: "Quels sont vos délais de livraison à Agadir ?",
    });
    const faqQ2 = screen.getByRole("button", {
      name: "Proposez-vous des packs pour la haute saison ?",
    });
    expect(faqQ1).toHaveAttribute("aria-expanded", "true");
    expect(faqQ2).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(faqQ2);
    expect(faqQ2).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(
        "Oui. Nous préparons des packs dédiés (lentilles journalières et solutions d'entretien) avant l'été et les vacances européennes. Contactez-nous pour anticiper votre stock.",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "Vous n'êtes pas à Agadir ? Voir toutes nos villes desservies.",
      }),
    ).toHaveAttribute("href", "/");
  });
});

describe("Marrakech localized SEO landing page", () => {
  it("renders exact Marrakech copy, 3 cards, 3 local phones, WhatsApp CTA, SEO text, FAQ, and footer CTA", async () => {
    renderWithRouter(<MarrakechLandingPage />);

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Grossiste en lentilles de contact à Marrakech pour opticiens et pharmacies",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "WordOptique approvisionne les professionnels de la santé visuelle de Marrakech (Guéliz, Hivernage, Médina, Daoudiate, M'Hamid) en marques officielles (Alcon, CooperVision, Bausch + Lomb).",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Pourquoi les professionnels de Marrakech nous font confiance",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Confort contre la sécheresse oculaire")).toBeInTheDocument();
    expect(screen.getByText("Protection et dépannage touristique")).toBeInTheDocument();
    expect(screen.getByText("Réassort fréquent et réactif")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Votre contact local à Marrakech" }),
    ).toBeInTheDocument();

    const phone1Links = screen.getAllByRole("link", { name: "06 79 61 36 53" });
    expect(phone1Links.length).toBeGreaterThanOrEqual(1);
    phone1Links.forEach((link) => expect(link).toHaveAttribute("href", "tel:+212679613653"));

    expect(screen.getByRole("link", { name: "06 50 29 07 83" })).toHaveAttribute(
      "href",
      "tel:+212650290783",
    );
    expect(screen.getByRole("link", { name: "06 99 54 71 25" })).toHaveAttribute(
      "href",
      "tel:+212699547125",
    );

    const whatsappCtas = screen.getAllByRole("link", {
      name: "Recevoir le catalogue pro à Marrakech",
    });
    expect(whatsappCtas.length).toBeGreaterThanOrEqual(1);
    whatsappCtas.forEach((link) => {
      expect(link).toHaveAttribute(
        "href",
        "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20professionnel%20%C3%A0%20Marrakech%20et%20je%20souhaite%20recevoir%20le%20catalogue.",
      );
      expect(link).toHaveAttribute("href", MARRAKECH_WHATSAPP_HREF);
      expect(link.className).toContain("bg-[#25D366]");
      expect(link.querySelector("svg")).not.toBeNull();
    });

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Votre partenaire d'approvisionnement à Marrakech et dans la région",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Questions fréquentes à Marrakech" }),
    ).toBeInTheDocument();
    const faqQ1 = screen.getByRole("button", {
      name: "Avez-vous des solutions pour les clients souffrant de sécheresse oculaire ?",
    });
    const faqQ2 = screen.getByRole("button", {
      name: "Livrez-vous rapidement pendant la haute saison touristique ?",
    });
    expect(faqQ1).toHaveAttribute("aria-expanded", "true");
    expect(faqQ2).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(faqQ2);
    expect(faqQ2).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(
        "Nous expédions les références urgentes chaque jour et proposons des jours d'expédition fixes. Nous vous conseillons d'anticiper vos commandes avant les pics de fréquentation.",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "Vous n'êtes pas à Marrakech ? Voir toutes nos villes desservies.",
      }),
    ).toHaveAttribute("href", "/");
  });
});

describe("Localized SEO city landing pages", () => {
  it("renders required structure, city-specific WhatsApp CTA, and unique copy for Settat, Khouribga, and Safi", async () => {
    const heroContexts = new Set<string>();
    const localParagraphs = new Set<string>();
    const benefitDescriptions = new Set<string>();

    for (const cityData of CITY_PAGE_LIST) {
      const { unmount } = renderWithRouter(<CityLandingPage data={cityData} />);

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: `Fournisseur B2B de lentilles de contact pour opticiens à ${cityData.city}`,
        }),
      ).toBeInTheDocument();

      expect(
        screen.getByText(
          `WordOptique approvisionne les opticiens et pharmacies de ${cityData.city} en marques officielles (Alcon, CooperVision, Bausch + Lomb).`,
        ),
      ).toBeInTheDocument();

      expect(
        screen.getByRole("heading", {
          level: 2,
          name: `Pourquoi commander depuis ${cityData.city} ?`,
        }),
      ).toBeInTheDocument();

      expect(screen.getByText("Livraison sous 48h")).toBeInTheDocument();
      expect(screen.getByText("Stock réel et traçabilité")).toBeInTheDocument();
      expect(screen.getByText("Prix dédiés aux professionnels")).toBeInTheDocument();

      const expectedHref = `https://wa.me/212679613653?text=${encodeURIComponent(
        `Bonjour, je suis opticien à ${cityData.city} et je souhaite recevoir le catalogue.`,
      )}`;
      const ctaLinks = screen.getAllByRole("link", {
        name: `Recevoir le catalogue pro à ${cityData.city}`,
      });
      expect(ctaLinks.length).toBeGreaterThanOrEqual(1);
      ctaLinks.forEach((link) => {
        expect(link).toHaveAttribute("href", expectedHref);
        expect(link.className).toContain("bg-[#25D366]");
        expect(link.querySelector("svg")).not.toBeNull();
      });

      heroContexts.add(cityData.heroContext);
      cityData.localParagraphs.forEach((p) => localParagraphs.add(p));
      cityData.benefits.forEach((b) => benefitDescriptions.add(b.description));

      unmount();
    }

    expect(heroContexts.size).toBe(3);
    expect(localParagraphs.size).toBe(6);
    expect(benefitDescriptions.size).toBe(9);
  });
});

describe("StickyMobileActionBar (CHANGE 1)", () => {
  it("renders mobile-only sticky bar with call and WhatsApp buttons and aria labels", () => {
    render(<StickyMobileActionBar />);
    const region = screen.getByRole("region", { name: "Actions rapides" });
    expect(region.className).toContain("md:hidden");
    expect(region.className).toContain("fixed");

    const callLink = screen.getByRole("link", { name: "Appeler WordOptique" });
    expect(callLink).toHaveAttribute("href", "tel:+212679613653");
    expect(callLink).toHaveTextContent("📞 Appeler");

    const whatsappLink = screen.getByRole("link", { name: "Contacter WordOptique sur WhatsApp" });
    expect(whatsappLink).toHaveAttribute("href", WHATSAPP_LINKS.stickyBar);
    expect(whatsappLink).toHaveAttribute("target", "_blank");
    expect(whatsappLink.className).toContain("bg-[#25D366]");
    expect(whatsappLink.querySelector("svg")).not.toBeNull();
    expect(whatsappLink).toHaveTextContent("WhatsApp");
  });
});

describe("FaqAccordion (CHANGE 2 & FINAL CHECK #5)", () => {
  it("opens first question by default, allows one open at a time, and closes all on Escape", () => {
    render(<FaqAccordion />);

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(5);
    const firstButton = buttons[0];
    const secondButton = buttons[1];
    const firstFaq = FAQ_ITEMS[0];
    const secondFaq = FAQ_ITEMS[1];
    if (!firstButton || !secondButton || !firstFaq || !secondFaq) {
      throw new Error("Expected FAQ buttons and items to exist");
    }

    expect(firstButton).toHaveAttribute("aria-expanded", "true");
    expect(secondButton).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText(firstFaq.answer)).toBeInTheDocument();

    fireEvent.click(secondButton);
    expect(firstButton).toHaveAttribute("aria-expanded", "false");
    expect(secondButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(secondFaq.answer)).toBeInTheDocument();

    fireEvent.keyDown(secondButton, { key: "Escape" });
    buttons.forEach((button) => {
      expect(button).toHaveAttribute("aria-expanded", "false");
    });
  });
});

describe("BrandCard (CHANGE 5)", () => {
  it("renders all 3 exclusive brands and 5 partner brands without duplicating brand name", () => {
    expect(EXCLUSIVE_BRANDS).toHaveLength(3);
    expect(PARTNER_BRANDS).toHaveLength(5);
    expect(BRANDS).toHaveLength(8);
    for (const brand of EXCLUSIVE_BRANDS) {
      const { unmount } = render(<BrandCard brand={brand} variant="exclusive" />);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", `/marques/${brand.slug}`);
      expect(link.className).toContain("border-[#00A99D]");
      expect(screen.getAllByText(brand.name)).toHaveLength(1);
      expect(screen.getByText(brand.detail)).toBeInTheDocument();
      expect(link.textContent).not.toContain("###");
      unmount();
    }
    for (const brand of PARTNER_BRANDS) {
      const { unmount } = render(<BrandCard brand={brand} variant="partner" />);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", `/marques/${brand.slug}`);
      expect(link.className).toContain("border-[#E4E7EC]");
      expect(screen.getAllByText(brand.name)).toHaveLength(1);
      expect(screen.getByText(brand.detail)).toBeInTheDocument();
      expect(link.textContent).not.toContain("###");
      unmount();
    }
  });
});

describe("ContactPage (CHANGE 6)", () => {
  it("renders all contact blocks, validates schema, shows toast and resets form on submit", () => {
    const toastSpy = vi.spyOn(toast, "success");
    render(<ContactPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Contactez WordOptique" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "06 79 61 36 53" })).toHaveAttribute(
      "href",
      "tel:+212679613653",
    );
    expect(screen.getByRole("link", { name: "05 35 65 74 98" })).toHaveAttribute(
      "href",
      "tel:+212535657498",
    );
    expect(screen.getByRole("link", { name: "05 35 65 79 14" })).toHaveAttribute(
      "href",
      "tel:+212535657914",
    );
    expect(screen.getByText("Fès, Maroc")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Horaires d'ouverture" })).toBeInTheDocument();
    expect(screen.getByTitle("Localisation du dépôt WordOptique")).toBeInTheDocument();

    const whatsappLink = screen.getByRole("link", { name: "Ouvrir WhatsApp" });
    expect(whatsappLink).toHaveAttribute("href", WHATSAPP_LINKS.contact);
    expect(whatsappLink.className).toContain("bg-[#25D366]");
    expect(whatsappLink.querySelector("svg")).not.toBeNull();

    const nameInput = screen.getByLabelText("Nom et prénom") as HTMLInputElement;
    const practiceInput = screen.getByLabelText(
      "Nom de l'officine ou de la pharmacie",
    ) as HTMLInputElement;
    const cityInput = screen.getByLabelText("Ville") as HTMLInputElement;
    const phoneInput = screen.getByLabelText("Téléphone") as HTMLInputElement;
    const bestTimeSelect = screen.getByLabelText(
      "Meilleur moment pour vous rappeler",
    ) as HTMLSelectElement;

    fireEvent.change(nameInput, { target: { value: "Karim Benali" } });
    fireEvent.change(practiceInput, { target: { value: "Optique Atlas" } });
    fireEvent.change(cityInput, { target: { value: "Casablanca" } });
    fireEvent.change(phoneInput, { target: { value: "+212 665 312 140" } });
    fireEvent.change(bestTimeSelect, { target: { value: "Après-midi" } });

    fireEvent.click(screen.getByRole("button", { name: "Demander un rappel" }));

    expect(toastSpy).toHaveBeenCalledWith("Merci. Nous vous rappelons sous 24h ouvrées.");
    expect(nameInput.value).toBe("");
    expect(practiceInput.value).toBe("");
    expect(cityInput.value).toBe("");
    expect(phoneInput.value).toBe("");

    toastSpy.mockRestore();
  });

  it("validates all 5 required callback fields", () => {
    const valid = callbackRequestSchema.safeParse({
      name: "Karim Benali",
      practiceName: "Optique Atlas",
      city: "Casablanca",
      phone: "+212 665 312 140",
      bestTime: "Matin",
    });
    expect(valid.success).toBe(true);

    const invalid = callbackRequestSchema.safeParse({
      name: "",
      practiceName: "",
      city: "",
      phone: "123",
      bestTime: "Soir",
    });
    expect(invalid.success).toBe(false);
  });
});

describe("Client-side navigation scroll reveal", () => {
  it("reveals all [data-reveal] sections after clicking navigation links without refreshing", async () => {
    const observedElements = new Set<Element>();
    class MockIntersectionObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "";
      readonly thresholds = [0.01];
      private callback: IntersectionObserverCallback;

      constructor(callback: IntersectionObserverCallback) {
        this.callback = callback;
      }

      observe(target: Element) {
        observedElements.add(target);
        this.callback(
          [
            {
              target,
              isIntersecting: true,
              intersectionRatio: 1,
              boundingClientRect: target.getBoundingClientRect(),
              intersectionRect: target.getBoundingClientRect(),
              rootBounds: null,
              time: Date.now(),
            },
          ],
          this,
        );
      }

      unobserve(target: Element) {
        observedElements.delete(target);
      }

      disconnect() {
        observedElements.clear();
      }

      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
    }

    const originalObserver = window.IntersectionObserver;
    const originalMatchMedia = window.matchMedia;
    window.IntersectionObserver = MockIntersectionObserver;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      const testRoot = createRootRouteWithContext<{ queryClient: QueryClient }>()({
        component: RootComponent,
      });
      const indexRoute = createRoute({
        getParentRoute: () => testRoot,
        path: "/",
        component: WordOptiqueHome,
      });
      const rabatRoute = createRoute({
        getParentRoute: () => testRoot,
        path: "/fournisseur-lentilles-rabat",
        component: RabatLandingPage,
      });
      const contactRoute = createRoute({
        getParentRoute: () => testRoot,
        path: "/contact",
        component: ContactPage,
      });
      const router = createRouter({
        routeTree: testRoot.addChildren([indexRoute, rabatRoute, contactRoute]),
        context: { queryClient: new QueryClient() },
        history: createMemoryHistory({ initialEntries: ["/"] }),
      });

      const { container } = render(<RouterProvider router={router} />);

      await screen.findByRole("heading", {
        level: 1,
        name: "Distributeur B2B de lentilles de contact au Maroc",
      });

      // Navigate via header Villes -> Rabat
      fireEvent.click(screen.getByRole("button", { name: "Villes" }));
      fireEvent.click(screen.getByRole("menuitem", { name: "Rabat, Salé & Témara" }));

      await screen.findByRole("heading", {
        level: 1,
        name: "Grossiste en lentilles de contact à Rabat pour opticiens et pharmacies",
      });

      await waitFor(() => {
        const revealSections = Array.from(container.querySelectorAll("[data-reveal]"));
        expect(revealSections.length).toBeGreaterThanOrEqual(4);
        revealSections.forEach((section) => {
          expect(section.classList.contains("is-visible")).toBe(true);
        });
      });

      // Navigate via header Contact link
      const headerNav = screen.getByRole("navigation", { name: "Navigation principale" });
      const contactLink = Array.from(headerNav.querySelectorAll("a")).find(
        (link) => link.textContent === "Contact",
      );
      expect(contactLink).toBeDefined();
      fireEvent.click(contactLink!);

      await screen.findByRole("heading", { level: 1, name: "Contactez WordOptique" });

      await waitFor(() => {
        const revealSections = Array.from(container.querySelectorAll("[data-reveal]"));
        expect(revealSections.length).toBeGreaterThanOrEqual(3);
        revealSections.forEach((section) => {
          expect(section.classList.contains("is-visible")).toBe(true);
        });
      });
    } finally {
      window.IntersectionObserver = originalObserver;
      window.matchMedia = originalMatchMedia;
    }
  });
});

describe("Founder & CEO page (/a-propos)", () => {
  it("renders exact founder bio, portrait, career timeline, education, skills, languages, and CTAs", async () => {
    renderWithRouter(<FounderAboutPage />);

    expect(await screen.findByText("LE DIRIGEANT")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Imad Chenouni, un expert de l'optique au service de votre officine",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Plus de 20 ans d'expérience dans le secteur de l'optique-lunetterie, de la vente à la direction générale.",
      ),
    ).toBeInTheDocument();

    const portrait = screen.getByAltText("Imad Chenouni, Gérant de WordOptique");
    expect(portrait).toHaveAttribute("src", "/imad.jpg");
    expect(portrait).toHaveAttribute("loading", "lazy");
    expect(portrait.className).toContain("h-[380px]");
    expect(portrait.className).toContain("object-cover");
    expect(portrait.className).toContain("object-top");
    expect(portrait.className).not.toContain("aspect-[3/4]");
    const caption = screen.getByText("Imad Chenouni, Gérant de WordOptique");
    expect(caption).toBeInTheDocument();
    expect(caption.className).toContain("text-[13px]");
    expect(caption.className).toContain("text-center");
    expect(caption.className).toContain("mt-3");

    expect(
      screen.getByRole("heading", { level: 2, name: "Un parcours dédié à l'optique marocaine" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Parcours professionnel" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Gérant, WordOptique")).toBeInTheDocument();
    expect(screen.getByText("Directeur Commercial, ABoptique")).toBeInTheDocument();
    expect(
      screen.getByText("Chef d'Agence, Multi Service Optic Professionnel"),
    ).toBeInTheDocument();
    expect(screen.getByText("Responsable Commercial, ABoptique")).toBeInTheDocument();

    expect(screen.getByRole("heading", { level: 2, name: "Formation" })).toBeInTheDocument();
    expect(screen.getByText("Opticien-Optométriste — IPIAB")).toBeInTheDocument();
    expect(screen.getByText("Formations professionnelles — INDO et ABlens")).toBeInTheDocument();

    expect(screen.getByRole("heading", { level: 2, name: "Compétences clés" })).toBeInTheDocument();
    expect(screen.getByText("Direction d'entreprise")).toBeInTheDocument();
    expect(screen.getByText("Optique-lunetterie et lentilles de contact")).toBeInTheDocument();

    expect(screen.getByText("Arabe (langue maternelle)")).toBeInTheDocument();
    expect(screen.getByText("Français (courant)")).toBeInTheDocument();
    expect(screen.getByText("Anglais (courant)")).toBeInTheDocument();
    expect(screen.getByText("Espagnol (courant)")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Discutons de vos besoins" }),
    ).toBeInTheDocument();
    const whatsappBtn = screen.getByRole("link", { name: "Contacter Imad sur WhatsApp" });
    expect(whatsappBtn).toHaveAttribute(
      "href",
      "https://wa.me/212679613653?text=Bonjour%20Imad%2C%20je%20suis%20opticien%20et%20je%20souhaite%20recevoir%20le%20catalogue%20WordOptique.",
    );
    expect(whatsappBtn).toHaveAttribute("href", WHATSAPP_LINKS.founder);

    const callBtn = screen.getByRole("link", { name: "Appeler le 06 79 61 36 53" });
    expect(callBtn).toHaveAttribute("href", CONTACT_PHONE_HREF);
  });
});

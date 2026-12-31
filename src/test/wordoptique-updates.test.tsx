import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { toast } from "sonner";

let mockPathname = "/";
vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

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
import { CATALOG_PRODUCTS } from "@/lib/catalog-data";
import { ENERGY_COLOR_SHADES } from "@/lib/energy-color-data";
import { buildSanityImageUrl, fetchCatalogProducts, mapSanityProduct } from "@/lib/sanity";
import { BRANDS, EXCLUSIVE_BRANDS, FAQ_ITEMS, PARTNER_BRANDS } from "@/lib/wordoptique-content";
import { callbackRequestSchema } from "@/lib/callback-schema";
import { CatalogueProPage } from "@/components/catalogue-pro-client";
import { CityLandingPage } from "@/components/city-landing-page";
import { ContactPage } from "@/components/contact-page-client";
import { EnergyColorClient } from "@/components/energy-color-client";
import { FaqAccordion } from "@/components/faq-accordion";
import { ScrollRevealObserver } from "@/components/scroll-reveal-observer";
import {
  BrandCard,
  SiteFooter,
  SiteHeader,
  StickyMobileActionBar,
  WhatsAppButton,
} from "@/components/site-shell";
import AgadirLandingPage from "@/app/fournisseur-lentilles-agadir/page";
import CasablancaLandingPage from "@/app/fournisseur-lentilles-casablanca/page";
import MarrakechLandingPage from "@/app/fournisseur-lentilles-marrakech/page";
import RabatLandingPage from "@/app/fournisseur-lentilles-rabat/page";
import WordOptiqueHome from "@/app/page";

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
    render(
      <>
        <SiteHeader />
        <SiteFooter />
      </>,
    );

    const headerNav = await screen.findByRole("navigation", { name: "Navigation principale" });
    const headerLinks = Array.from(headerNav.querySelectorAll("a"));
    expect(headerLinks.map((link) => link.textContent)).toEqual([
      "Nos marques",
      "Catalogue",
      "Energy Color",
      "Qualité & Réglementation",
      "Contact",
    ]);
    expect(headerLinks[1]).toHaveAttribute("href", "/catalogue-pro");
    expect(headerLinks[2]).toHaveAttribute("href", "/energy-color");
    expect(headerLinks[4]).toHaveAttribute("href", "/contact");
    expect(screen.queryByText("Le Dirigeant")).not.toBeInTheDocument();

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
      "Catalogue",
      "Energy Color",
      "Qualité & Réglementation",
      "Contact",
    ]);
    expect(footerLinks[1]).toHaveAttribute("href", "/catalogue-pro");
    expect(footerLinks[2]).toHaveAttribute("href", "/energy-color");
    expect(footerLinks[4]).toHaveAttribute("href", "/contact");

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

    expect(
      screen.getByText(
        "Les lentilles de contact sont des dispositifs médicaux. Vente réservée aux professionnels de l'optique.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText("Catalogue pro")).not.toBeInTheDocument();
  });

  it("renders split-tone editorial Hero with floating glass quotes, 3-stat card, balanced Bento Grid, grayscale brand showcase, and mobile sticky CTA", async () => {
    const { container } = render(<WordOptiqueHome />);

    const heroImg = await screen.findByAltText(
      "Rayonnages de stock réel WordOptique à Fès : Aqua Light HM, Energy Lens et Energy Lens Color",
    );
    expect(heroImg).toHaveAttribute("src", "/hero-wordoptique-stock.jpg");
    expect(container.querySelector("#hero-section")).not.toBeNull();
    expect(container.querySelectorAll("[data-hero-line]").length).toBe(3);

    const heroHeading = container.querySelector("h1");
    expect(heroHeading?.textContent?.replace(/\s+/g, " ").trim()).toBe(
      "Distributeur B2B de lentilles de contact au Maroc",
    );
    expect(heroHeading?.className).toContain("font-display");
    expect(heroHeading?.className).toContain("text-[#264065]");
    expect(
      screen.getByText("Marques officielles, stock réel à Fès, traçabilité réglementaire."),
    ).toBeInTheDocument();
    const heroCtaLink = screen.getByText("Recevoir le catalogue et les tarifs").closest("a");
    expect(heroCtaLink).toHaveAttribute(
      "href",
      "https://wa.me/212679613653?text=Bonjour,%20je%20suis%20professionnel%20de%20l'optique.%20Je%20souhaite%20recevoir%20le%20catalogue%20et%20les%20tarifs.",
    );
    expect(heroCtaLink?.className).toContain("rounded-full");

    // Floating 3-stat card with GSAP counters
    expect(container.querySelector('[data-counter="20"]')).not.toBeNull();
    expect(container.querySelector('[data-counter="31"]')).not.toBeNull();
    expect(container.querySelector('[data-counter="100"]')).not.toBeNull();
    expect(container.querySelector('[data-bento-counter="20"]')).not.toBeNull();

    // Floating translucent glass testimonial cards on right side of hero
    const heroQuotes = Array.from(container.querySelectorAll("[data-hero-quote]"));
    expect(heroQuotes).toHaveLength(2);
    heroQuotes.forEach((card) => {
      expect(card.className).toContain("backdrop-blur-md");
    });
    expect(screen.getByText(/Karim B\./)).toBeInTheDocument();
    expect(screen.getByText(/stock dormant de 30%/)).toBeInTheDocument();
    expect(screen.getByText(/Nadia M\./)).toBeInTheDocument();

    // Asymmetrical Bento Grid (md:grid-cols-3 md:grid-rows-2 + hover:scale-[1.01] hover:border-[#10B981])
    const bentoItems = Array.from(container.querySelectorAll("[data-bento-item]"));
    expect(bentoItems).toHaveLength(4);
    expect(bentoItems.filter((el) => el.className.includes("md:col-span-2"))).toHaveLength(2);
    expect(bentoItems.filter((el) => el.className.includes("md:col-span-1"))).toHaveLength(2);
    bentoItems.forEach((el) => {
      expect(el.className).toContain("hover:scale-[1.01]");
      expect(el.className).toContain("hover:border-[#10B981]");
      expect(el.className).toContain("duration-300");
    });
    const bentoHeadings = bentoItems.map((el) => el.querySelector("h3")?.textContent?.trim());
    expect(bentoHeadings[0]).toBe("Stock Réel à Fès");
    expect(bentoHeadings[1]).toBe("Traçabilité 100%");
    expect(bentoHeadings[2]).toMatch(/^\d+\+ Ans d'Expertise$/);
    expect(bentoHeadings[3]).toBe("Prix Dégressifs Transparents");

    // Brand showcase (grayscale -> color hover links)
    const marquesSection = container.querySelector("#marques");
    expect(marquesSection?.querySelector("h2")?.textContent).toBe(
      "Nos marques exclusives & partenaires",
    );
    expect(screen.getByText("Energy Lens")).toBeInTheDocument();
    expect(screen.getByText("Energy Lens Color")).toBeInTheDocument();
    expect(screen.getAllByText("Aqua Light HM & GP").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Celestine")).toBeInTheDocument();
    expect(screen.getByText("Oté")).toBeInTheDocument();
    expect(screen.getByText("Aveo")).toBeInTheDocument();
    expect(screen.getByText("Mark'ennovy")).toBeInTheDocument();
    expect(screen.getByText("Hera")).toBeInTheDocument();
    expect(screen.getByText("Speciality")).toBeInTheDocument();
    expect(screen.getByText("Lenticon")).toBeInTheDocument();
    expect(screen.getByText("Dreamcon")).toBeInTheDocument();
    expect(screen.queryByText("Claria")).not.toBeInTheDocument();
    expect(marquesSection?.querySelectorAll("[data-brand-cell]").length).toBe(12);
    expect(marquesSection?.textContent).not.toContain("Alcon");
    expect(marquesSection?.textContent).not.toContain("CooperVision");
    expect(marquesSection?.textContent).not.toContain("Bausch + Lomb");

    expect(screen.getByText("Délais d'expédition par ville")).toBeInTheDocument();
    expect(
      screen.getByText("Commande validée avant 15h → départ le jour même"),
    ).toBeInTheDocument();

    const qualityImg = screen.getByAltText(
      "Boîte Aqua Light HM avec numéro de lot, date de péremption et marquage CE vérifiés",
    );
    expect(qualityImg).toHaveAttribute("src", "/produit.png");
    expect(qualityImg).toHaveAttribute("loading", "lazy");
    expect(qualityImg.className).toContain("object-contain");

    // GSAP Order Pipeline Flow
    expect(container.querySelectorAll("[data-step-item]").length).toBe(3);
    expect(container.querySelectorAll("[data-flow-node]").length).toBe(3);
    expect(container.querySelector('[data-flow-seg="1"]')).not.toBeNull();
    expect(container.querySelector('[data-flow-seg="2"]')).not.toBeNull();
    expect(container.querySelector("[data-flow-pulse]")).not.toBeNull();

    // GSAP Mobile Sticky Bottom CTA bar with glassmorphism & emerald CTA
    const stickyRegion = container.querySelector('[role="region"][aria-label="Actions rapides"]');
    expect(stickyRegion?.className).toContain("backdrop-blur-md");
    expect(stickyRegion?.className).toContain("md:hidden");
    const stickyWaLink = stickyRegion?.querySelector(
      'a[aria-label="Contacter WordOptique sur WhatsApp"]',
    );
    expect(stickyWaLink).toHaveAttribute("href", WHATSAPP_LINKS.stickyBar);
    expect(stickyWaLink?.className).toContain("bg-[#10B981]");
  }, 10_000);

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
    render(<CasablancaLandingPage />);

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Grossiste en lentilles de contact à Casablanca pour opticiens et optométristes",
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
        "Pour toute demande de catalogue professionnel (lentilles et solutions d'entretien), contactez directement notre représentant local.",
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
        "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20opticien%20%C3%A0%20Casablanca%20et%20je%20souhaite%20recevoir%20le%20catalogue.",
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
      screen.getByText(
        "En plus de nos marques exclusives (Energy Lens, Aqua Light, Celestine), nous distribuons les plus grandes marques partenaires (Oté, Mark'ennovy, Aveo).",
      ),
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
    render(<RabatLandingPage />);

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Grossiste en lentilles de contact à Rabat pour opticiens et optométristes",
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
    render(<AgadirLandingPage />);

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Grossiste en lentilles de contact à Agadir pour opticiens et optométristes",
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
    render(<MarrakechLandingPage />);

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Grossiste en lentilles de contact à Marrakech pour opticiens et optométristes",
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
      const { unmount } = render(<CityLandingPage data={cityData} />);

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: `Fournisseur B2B de lentilles de contact pour opticiens à ${cityData.city}`,
        }),
      ).toBeInTheDocument();

      expect(
        screen.getByText(
          `WordOptique approvisionne les opticiens et optométristes de ${cityData.city} en marques officielles (Alcon, CooperVision, Bausch + Lomb).`,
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
  it("renders mobile-only sticky bar on secondary routes and defers to GSAP sticky bar on homepage", () => {
    mockPathname = "/contact";
    try {
      render(<StickyMobileActionBar />);
      const region = screen.getByRole("region", { name: "Actions rapides" });
      expect(region.className).toContain("md:hidden");
      expect(region.className).toContain("fixed");
      expect(region.className).toContain("backdrop-blur-md");

      const callLink = screen.getByRole("link", { name: "Appeler WordOptique" });
      expect(callLink).toHaveAttribute("href", "tel:+212679613653");
      expect(callLink).toHaveTextContent("📞 Appeler");

      const whatsappLink = screen.getByRole("link", { name: "Contacter WordOptique sur WhatsApp" });
      expect(whatsappLink).toHaveAttribute("href", WHATSAPP_LINKS.stickyBar);
      expect(whatsappLink).toHaveAttribute("target", "_blank");
      expect(whatsappLink.className).toContain("bg-[#25D366]");
      expect(whatsappLink.querySelector("svg")).not.toBeNull();
      expect(whatsappLink).toHaveTextContent("WhatsApp");
    } finally {
      mockPathname = "/";
    }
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
  it("renders all 4 exclusive brands and 7 partner brands linking to /catalogue-pro without duplicating brand name", async () => {
    expect(EXCLUSIVE_BRANDS).toHaveLength(4);
    expect(PARTNER_BRANDS).toHaveLength(7);
    expect(BRANDS).toHaveLength(11);
    for (const brand of EXCLUSIVE_BRANDS) {
      const { unmount } = render(<BrandCard brand={brand} variant="exclusive" />);
      const link = await screen.findByRole("link");
      expect(link).toHaveAttribute("href", `/catalogue-pro?marque=${brand.slug}`);
      expect(link.className).toContain("border-[#00A99D]");
      expect(screen.getAllByText(brand.name)).toHaveLength(1);
      expect(screen.getByText(brand.detail)).toBeInTheDocument();
      expect(link.textContent).not.toContain("###");
      unmount();
    }
    for (const brand of PARTNER_BRANDS) {
      const { unmount } = render(<BrandCard brand={brand} variant="partner" />);
      const link = await screen.findByRole("link");
      expect(link).toHaveAttribute("href", `/catalogue-pro?marque=${brand.slug}`);
      expect(link.className).toContain("border-[#E4E7EC]");
      expect(screen.getAllByText(brand.name)).toHaveLength(1);
      expect(screen.getByText(brand.detail)).toBeInTheDocument();
      expect(link.textContent).not.toContain("###");
      unmount();
    }
  });
});

describe("B2B CatalogueProPage (/catalogue-pro)", () => {
  it("renders all 32 catalog references without public prices, supports category/search/brand filtering and WhatsApp quotes", async () => {
    expect(CATALOG_PRODUCTS).toHaveLength(32);
    const { container } = render(<CatalogueProPage />);

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Catalogue professionnel de lentilles, entretien et diagnostic",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("32 références affichées")).toBeInTheDocument();
    expect(container.textContent).not.toContain("Prix unitaire");
    expect(container.textContent).not.toContain("Prix Pack");
    expect(container.textContent).not.toContain("Prix 100 ml");

    const catalogImages = Array.from(container.querySelectorAll("article img"));
    expect(catalogImages).toHaveLength(32);
    catalogImages.forEach((img) => {
      expect(img).toHaveAttribute("src", expect.stringMatching(/^\/catalog\/.+\.jpg$/));
      expect(img).toHaveAttribute("loading", "lazy");
    });

    // Verify key products across all 3 brochure pages + exclusive collections
    const getCardHeadings = () =>
      Array.from(container.querySelectorAll("article h3")).map((el) => el.textContent);
    const allHeadings = getCardHeadings();
    expect(allHeadings).toEqual(
      expect.arrayContaining([
        "AVEO 1-DAY",
        "Energy Lens Color",
        "Oté One Step",
        "Mylo (Mark'ennovy)",
        "Smartlens",
        "Test de Schirmer",
        "Celestine",
        "Lenticon",
        "Dreamcon",
      ]),
    );

    // Category filter: Marques exclusives
    fireEvent.click(screen.getByRole("tab", { name: "Marques exclusives" }));
    expect(screen.getByText("7 références affichées")).toBeInTheDocument();
    const exclusiveHeadings = getCardHeadings();
    expect(exclusiveHeadings).toEqual(
      expect.arrayContaining(["Energy Lens", "Aqua Light HM", "Celestine"]),
    );
    expect(exclusiveHeadings).not.toContain("AVEO 1-DAY");

    // Category filter: All + search query
    fireEvent.click(screen.getByRole("tab", { name: "Tout le catalogue" }));
    const searchInput = screen.getByLabelText("Rechercher une référence du catalogue");
    fireEvent.change(searchInput, { target: { value: "Mylo" } });
    expect(screen.getByText("1 référence affichée")).toBeInTheDocument();
    expect(screen.getByText("Mylo (Mark'ennovy)")).toBeInTheDocument();
    expect(screen.getByText("Sur commande · 30 jours")).toBeInTheDocument();

    const quoteLink = screen.getByRole("link", { name: "Demander le tarif pro" });
    expect(quoteLink).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/212679613653?text="),
    );
    expect(quoteLink).toHaveAttribute("href", expect.stringContaining("Mylo"));
  });

  it("supports initialBrandSlug pre-filtering from homepage brand cards", async () => {
    render(<CatalogueProPage initialBrandSlug="markennovy" />);

    expect(await screen.findByText("3 références affichées")).toBeInTheDocument();
    expect(screen.getByText("Mylo (Mark'ennovy)")).toBeInTheDocument();
    expect(screen.getByText("Quattro (Mark'ennovy)")).toBeInTheDocument();
    expect(screen.getByText("Saphir RX (Mark'ennovy)")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Effacer" }));
    expect(screen.getByText("32 références affichées")).toBeInTheDocument();
  });
});

describe("Sanity CMS dynamic catalog client", () => {
  it("optimizes Sanity CDN image URLs with width, auto=format, fit=max, and quality", () => {
    const raw = "https://cdn.sanity.io/images/abc123/production/energy-lens-2000x1500.png";
    const optimized = buildSanityImageUrl(raw);
    expect(optimized).toContain("w=960");
    expect(optimized).toContain("auto=format");
    expect(optimized).toContain("fit=max");
    expect(optimized).toContain("q=85");

    // Non-Sanity URLs pass through unchanged
    expect(buildSanityImageUrl("/catalog/energy-lens.jpg")).toBe("/catalog/energy-lens.jpg");
  });

  it("maps Sanity documents to CatalogProduct with HD CDN images and WhatsApp quote URLs", () => {
    const product = mapSanityProduct({
      _id: "catalog-energy-lens",
      slug: "energy-lens",
      name: "Energy Lens",
      brand: "Energy Lens",
      brandSlug: "energy-lens",
      category: "souples",
      isExclusive: true,
      type: "Lentilles souples sphériques",
      availability: "stock",
      imageUrl: "https://cdn.sanity.io/images/proj1/production/hd-energy.png",
      specs: [{ label: "Matériau / H₂O", value: "H₂O : 55%, 45% Methafilcon A" }],
    });

    expect(product).not.toBeNull();
    expect(product?.image).toContain("https://cdn.sanity.io/images/proj1/production/hd-energy.png");
    expect(product?.image).toContain("auto=format");
    expect(product?.isExclusive).toBe(true);
    expect(product?.whatsappHref).toContain("https://wa.me/212679613653?text=");
    expect(product?.whatsappHref).toContain("Energy%20Lens");
  });

  it("falls back to local 32-product catalog when Sanity is unconfigured and loads live items when configured", async () => {
    const fallbackResult = await fetchCatalogProducts(null);
    expect(fallbackResult.source).toBe("fallback");
    expect(fallbackResult.products).toHaveLength(32);

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        result: [
          {
            _id: "catalog-energy-lens",
            slug: "energy-lens",
            name: "Energy Lens HD",
            brand: "Energy Lens",
            brandSlug: "energy-lens",
            category: "souples",
            isExclusive: true,
            type: "Lentilles souples sphériques",
            availability: "stock",
            imageUrl: "https://cdn.sanity.io/images/proj1/production/energy-hd.png",
            specs: [{ label: "H₂O", value: "55%" }],
          },
        ],
      }),
    }) as unknown as typeof fetch;

    const liveResult = await fetchCatalogProducts(
      { projectId: "proj1", dataset: "production" },
      mockFetch,
    );
    expect(liveResult.source).toBe("sanity");
    expect(liveResult.products).toHaveLength(1);
    expect(liveResult.products[0]?.name).toBe("Energy Lens HD");
    expect(liveResult.products[0]?.image).toContain("auto=format");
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
      "Nom du magasin ou cabinet d'optique",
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
      // Simulate Next.js client navigation to /fournisseur-lentilles-rabat
      mockPathname = "/fournisseur-lentilles-rabat";
      const { container, rerender } = render(
        <>
          <ScrollRevealObserver />
          <RabatLandingPage />
        </>,
      );

      await screen.findByRole("heading", {
        level: 1,
        name: "Grossiste en lentilles de contact à Rabat pour opticiens et optométristes",
      });

      await waitFor(() => {
        const revealSections = Array.from(container.querySelectorAll("[data-reveal]"));
        expect(revealSections.length).toBeGreaterThanOrEqual(4);
        revealSections.forEach((section) => {
          expect(section.classList.contains("is-visible")).toBe(true);
        });
      });

      // Simulate Next.js client navigation to /contact
      mockPathname = "/contact";
      rerender(
        <>
          <ScrollRevealObserver />
          <ContactPage />
        </>,
      );

      await screen.findByRole("heading", { level: 1, name: "Contactez WordOptique" });

      await waitFor(() => {
        const revealSections = Array.from(container.querySelectorAll("[data-reveal]"));
        expect(revealSections.length).toBeGreaterThanOrEqual(3);
        revealSections.forEach((section) => {
          expect(section.classList.contains("is-visible")).toBe(true);
        });
      });
    } finally {
      mockPathname = "/";
      window.IntersectionObserver = originalObserver;
      window.matchMedia = originalMatchMedia;
    }
  });
});

describe("Homepage founder bento cell (20+ Ans d'Expertise)", () => {
  it("renders Imad Chenouni opticien leadership cell with 0 -> 20 GSAP counter inside the Bento Grid", () => {
    const { container } = render(<WordOptiqueHome />);

    const founderCard = container.querySelector("#dirigeant");
    expect(founderCard).not.toBeNull();
    expect(founderCard?.querySelector("h3")?.textContent?.trim()).toMatch(
      /^\d+\+ Ans d'Expertise$/,
    );

    const portrait = screen.getByAltText("Imad Chenouni, Gérant de WordOptique");
    expect(portrait).toHaveAttribute("src", "/imad.png");
    expect(portrait).toHaveAttribute("loading", "lazy");
    expect(portrait.className).toContain("h-[215px]");
    expect(founderCard?.querySelector('[data-bento-counter="20"]')).not.toBeNull();
    expect(screen.getByText("Imad Chenouni · Opticien-Optométriste")).toBeInTheDocument();
  });
});

describe("Energy Lens Color dedicated page (/energy-color)", () => {
  it("renders all 24 official brochure shades (11 avec correction, 13 sans correction), filters cleanly, and builds a multi-shade WhatsApp B2B order", () => {
    expect(ENERGY_COLOR_SHADES).toHaveLength(24);
    expect(ENERGY_COLOR_SHADES.filter((s) => s.correction === "avec")).toHaveLength(11);
    expect(ENERGY_COLOR_SHADES.filter((s) => s.correction === "sans")).toHaveLength(13);

    const { container } = render(<EnergyColorClient />);

    expect(container.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim()).toContain(
      "Energy Lens Color",
    );
    expect(screen.getByText("24 teintes affichées")).toBeInTheDocument();
    expect(container.querySelectorAll("[data-shade-card]").length).toBe(24);

    // Filter by collection: Dimensions (7 shades)
    fireEvent.click(screen.getByRole("tab", { name: "Dimensions (7)" }));
    expect(screen.getByText("7 teintes affichées")).toBeInTheDocument();
    expect(screen.getByText("Emerald")).toBeInTheDocument();
    expect(screen.getByText("Dark Cappuccino")).toBeInTheDocument();

    // Filter by correction: Avec correction inside Dimensions (Emerald + Dark Cappuccino = 2)
    fireEvent.click(screen.getByRole("button", { name: /Avec correction \(11\)/ }));
    expect(screen.getByText("2 teintes affichées")).toBeInTheDocument();

    // Reset to all shades and build a multi-shade B2B quick-order
    fireEvent.click(screen.getByRole("tab", { name: "Toutes les teintes (24)" }));
    fireEvent.click(screen.getByRole("button", { name: "Toutes" }));
    expect(screen.getByText("24 teintes affichées")).toBeInTheDocument();

    const addButtons = screen.getAllByRole("button", { name: "Ajouter" });
    expect(addButtons.length).toBe(24);
    fireEvent.click(addButtons[0]!); // Grey (Color Blends · Avec correction)
    fireEvent.click(addButtons[6]!); // Romance Blue (Color Blends · Sans correction)

    // Floating Quick-Order bar appears with exact pre-filled WhatsApp message
    const orderLink = screen.getByRole("link", {
      name: "Commander cette sélection sur WhatsApp",
    });
    const href = orderLink.getAttribute("href") ?? "";
    expect(href).toContain("https://wa.me/212679613653?text=");
    expect(decodeURIComponent(href)).toContain("Grey (Color Blends · Avec correction) x1");
    expect(decodeURIComponent(href)).toContain(
      "Romance Blue (Color Blends · Sans correction (Plan)) x1",
    );
  });
});

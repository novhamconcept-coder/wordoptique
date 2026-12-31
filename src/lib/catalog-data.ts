import { buildWhatsAppMessageUrl } from "@/lib/contact-links";

export type CatalogCategory =
  | "all"
  | "exclusive"
  | "souples"
  | "toriques-colorees"
  | "specialisees"
  | "entretien"
  | "diagnostic-lunettes";

export type CatalogAvailability = "stock" | "sur-commande";

export type CatalogSpec = {
  label: string;
  value: string;
};

export type CatalogProduct = {
  id: string;
  name: string;
  brand: string;
  brandSlug: string;
  category: Exclude<CatalogCategory, "all" | "exclusive">;
  isExclusive?: boolean;
  type: string;
  availability: CatalogAvailability;
  image: string;
  description?: string;
  specs: readonly CatalogSpec[];
  whatsappHref: string;
};

export const CATALOG_CATEGORIES: ReadonlyArray<{
  id: CatalogCategory;
  label: string;
}> = [
  { id: "all", label: "Tout le catalogue" },
  { id: "exclusive", label: "Marques exclusives" },
  { id: "souples", label: "Lentilles souples" },
  { id: "toriques-colorees", label: "Toriques & Colorées" },
  { id: "specialisees", label: "Spécialisées & Sur commande" },
  { id: "entretien", label: "Produits d'entretien" },
  { id: "diagnostic-lunettes", label: "Diagnostic & Lunettes" },
];

function createProduct(product: Omit<CatalogProduct, "whatsappHref" | "image">): CatalogProduct {
  return {
    ...product,
    image: `/catalog/${product.id}.jpg`,
    whatsappHref: buildWhatsAppMessageUrl(
      `Bonjour, je suis opticien et je souhaite recevoir le tarif professionnel et la disponibilité pour ${product.name}.`,
    ),
  };
}

export const CATALOG_PRODUCTS: readonly CatalogProduct[] = [
  // --- EXCLUSIVES ---
  createProduct({
    id: "energy-lens",
    name: "Energy Lens",
    brand: "Energy Lens",
    brandSlug: "energy-lens",
    category: "souples",
    isExclusive: true,
    type: "Lentilles souples sphériques",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 55%, 45% Methafilcon A" },
      { label: "Puissances", value: "+15,50 à -20,00 D (pas 0,25 D ; -6,00 par 0,50 D)" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
      { label: "Conditionnement", value: "Unitaire & Pack" },
    ],
  }),
  createProduct({
    id: "energy-silicone-hydrogel",
    name: "Energy Silicone Hydrogel",
    brand: "Energy Lens",
    brandSlug: "energy-lens",
    category: "souples",
    isExclusive: true,
    type: "Sphériques Silicone Hydrogel",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 58%, Silicone Hydrogel" },
      { label: "Puissances", value: "-0,50 à -12,00 D (pas 0,25 D ; -6,00 par 0,50 D)" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
      { label: "Conditionnement", value: "Flacon unitaire" },
    ],
  }),
  createProduct({
    id: "energy-lens-toric",
    name: "Energy Lens Toric",
    brand: "Energy Lens",
    brandSlug: "energy-lens",
    category: "toriques-colorees",
    isExclusive: true,
    type: "Lentilles souples toriques",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 55%, 45% Methafilcon A" },
      { label: "Puissances", value: "-0,50 à -15,00 D (pas 0,25 D ; -6,00 par 0,50 D)" },
      { label: "Cylindres / Axes", value: "-0.75 à -2.75 D · Axe 10° à 180°" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
    ],
  }),
  createProduct({
    id: "energy-lens-color",
    name: "Energy Lens Color",
    brand: "Energy Lens Color",
    brandSlug: "energy-lens-color",
    category: "toriques-colorees",
    isExclusive: true,
    type: "Collection de 24 teintes (Color Blends, Dimensions, Colors)",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 43%, 57% POLYHEMA" },
      {
        label: "Puissances",
        value: "11 teintes avec correction (-0,50 à -10,00 D) · 13 teintes sans correction (Plan)",
      },
      { label: "Palette", value: "24 teintes disponibles" },
    ],
  }),
  createProduct({
    id: "aqua-light-hm",
    name: "Aqua Light HM",
    brand: "Aqua Light HM & GP",
    brandSlug: "aqua-light-hm-gp",
    category: "entretien",
    isExclusive: true,
    type: "Solution multifonction pour lentilles souples",
    availability: "stock",
    description:
      "Solution d'entretien multifonction conçue pour nettoyer, rincer, décontaminer et conserver toutes les lentilles souples.",
    specs: [{ label: "Formats disponibles", value: "100 ml & 360 ml" }],
  }),
  createProduct({
    id: "aqua-light-gp",
    name: "Aqua Light GP",
    brand: "Aqua Light HM & GP",
    brandSlug: "aqua-light-hm-gp",
    category: "entretien",
    isExclusive: true,
    type: "Solution d'entretien pour lentilles rigides",
    availability: "stock",
    description:
      "Solution d'entretien spécialement formulée pour les lentilles rigides perméables aux gaz.",
    specs: [{ label: "Formats disponibles", value: "100 ml & 200 ml" }],
  }),
  createProduct({
    id: "celestine",
    name: "Celestine",
    brand: "Celestine",
    brandSlug: "celestine",
    category: "diagnostic-lunettes",
    isExclusive: true,
    type: "Collection de lunettes de vue",
    availability: "stock",
    description:
      "Collection exclusive WordOptique de montures optiques pour enrichir l'offre de votre magasin d'optique.",
    specs: [{ label: "Gamme", value: "Montures optiques exclusives WordOptique" }],
  }),

  // --- LENTILLES SOUPLES & TORIQUES PARTENAIRES ---
  createProduct({
    id: "aveo-1-day",
    name: "AVEO 1-DAY",
    brand: "Aveo",
    brandSlug: "aveo",
    category: "souples",
    type: "Sphériques journalières",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 58%, 42% Omafilcon A" },
      { label: "Puissances", value: "-0,50 à -10,00 D (pas 0,25 D ; -6,00 par 0,50 D)" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
      { label: "Conditionnement", value: "Pack journalier" },
    ],
  }),
  createProduct({
    id: "aveo-2-weeks",
    name: "AVEO 2-WEEKS",
    brand: "Aveo",
    brandSlug: "aveo",
    category: "souples",
    type: "Sphériques bimensuelles",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 55%, 45% Filcon II 2" },
      { label: "Puissances", value: "Plan" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
      { label: "Conditionnement", value: "Unitaire & Pack" },
    ],
  }),
  createProduct({
    id: "aveo-1-month",
    name: "AVEO 1-MONTH",
    brand: "Aveo",
    brandSlug: "aveo",
    category: "souples",
    type: "Sphériques mensuelles",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 50%, 55% Filcon II 2" },
      { label: "Puissances", value: "-0,50 à -10,00 D (pas 0,25 D ; -6,00 par 0,50 D)" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
      { label: "Conditionnement", value: "Unitaire & Pack" },
    ],
  }),
  createProduct({
    id: "aveo-toric",
    name: "Aveo Toric",
    brand: "Aveo",
    brandSlug: "aveo",
    category: "toriques-colorees",
    type: "Lentilles souples toriques",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 58%, 42% Methafilcon A" },
      { label: "Puissances", value: "-0,50 à -6,00 D (pas 0,25 D ; -6,00 par 0,50 D)" },
      { label: "Cylindres / Axes", value: "-0.75, -1.25, -1.75 D · Axe 10° à 180°" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
    ],
  }),
  createProduct({
    id: "lens-55-silicone-hydrogel",
    name: "Lens 55 Silicone Hydrogel",
    brand: "Lens 55",
    brandSlug: "lens-55",
    category: "souples",
    type: "Sphériques Silicone Hydrogel",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 58%, Silicone Hydrogel" },
      { label: "Puissances", value: "-0,50 à -10,00 D (pas 0,25 D ; -6,00 par 0,50 D)" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
      { label: "Conditionnement", value: "Unitaire & Pack" },
    ],
  }),
  createProduct({
    id: "lens-55-toric",
    name: "Lens 55 Toric",
    brand: "Lens 55",
    brandSlug: "lens-55",
    category: "toriques-colorees",
    type: "Lentilles souples toriques",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 58%, 42% Methafilcon A" },
      { label: "Puissances", value: "-0,50 à -8,00 D (pas 0,25 D ; -6,00 par 0,50 D)" },
      { label: "Cylindres / Axes", value: "-0.75 à -2.75 D · Axe 10° à 180°" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
    ],
  }),
  createProduct({
    id: "dreamcon",
    name: "Dreamcon",
    brand: "Dreamcon",
    brandSlug: "dreamcon",
    category: "toriques-colorees",
    type: "Lentilles souples colorées & esthétiques",
    availability: "stock",
    description:
      "Gamme partenaire de lentilles colorées haut confort conçues pour une hydratation durable et un rendu naturel.",
    specs: [{ label: "Usage", value: "Esthétique & correctif haut confort" }],
  }),

  // --- SPÉCIALISÉES, DURABLES, PROTHÉTIQUES & SUR COMMANDE ---
  createProduct({
    id: "speciality-38",
    name: "Speciality 38",
    brand: "Speciality",
    brandSlug: "speciality",
    category: "specialisees",
    type: "Sphériques durables",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 38%, 45% Methafilcon A" },
      { label: "Puissances", value: "+15,50 à -20,00 D (pas 0,25 D ; -6,00 par 0,50 D)" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
    ],
  }),
  createProduct({
    id: "speciality-56",
    name: "Speciality 56",
    brand: "Speciality",
    brandSlug: "speciality",
    category: "specialisees",
    type: "Sphériques durables",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 56%, 45% Methafilcon A" },
      { label: "Puissances", value: "+15,50 à -20,00 D (pas 0,25 D ; -6,00 par 0,50 D)" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
    ],
  }),
  createProduct({
    id: "speciality-prothetique",
    name: "Speciality Prothétique",
    brand: "Speciality",
    brandSlug: "speciality",
    category: "specialisees",
    type: "Lentilles prothétiques",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 56%, 45% Methafilcon A" },
      { label: "Teintes en stock", value: "Plan M. Clair / Moyen / Foncé / Chocolat" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
    ],
  }),
  createProduct({
    id: "hera",
    name: "Hera",
    brand: "Hera",
    brandSlug: "hera",
    category: "specialisees",
    type: "Lentilles spécialisées",
    availability: "stock",
    specs: [
      { label: "Matériau / H₂O", value: "H₂O : 55%, 45% Methafilcon A" },
      { label: "Puissances", value: "+15,50 à -20,00 D (pas 0,25 D ; +6,00 par 0,50 D)" },
      { label: "Géométrie", value: "Diam. 14.20 / RC. 8.60" },
    ],
  }),
  createProduct({
    id: "mylo-markennovy",
    name: "Mylo (Mark'ennovy)",
    brand: "Mark'ennovy",
    brandSlug: "markennovy",
    category: "specialisees",
    type: "Gestion et contrôle de la myopie (Sph & Toric)",
    availability: "sur-commande",
    specs: [
      { label: "Matériau / DK", value: "Filcon 5B (60) · DK 60 · H₂O : 75%" },
      { label: "RC / Diamètre", value: "RC 7.10 à 9.80 mm (0.30) · Diam. 13.50 à 15.50 mm" },
      { label: "Sphères", value: "-0.25 à -15.00 D (pas 0.25 D)" },
      { label: "Cylindres / Axes", value: "-0.75 à -8.00 D (0.25) · Axes tous les 1°" },
    ],
  }),
  createProduct({
    id: "quattro-markennovy",
    name: "Quattro (Mark'ennovy)",
    brand: "Mark'ennovy",
    brandSlug: "markennovy",
    category: "specialisees",
    type: "Sphérique, Torique & Multifocale",
    availability: "sur-commande",
    specs: [
      { label: "Matériau / DK", value: "Filcon 1 (15) · DK 15 · DK/t (-3.00D) : 17 · H₂O : 49%" },
      { label: "RC / Diamètre", value: "RC 7.10 à 9.80 mm · Diam. 13.00, 14.00 & 14.50 mm" },
      { label: "Sphères", value: "Jusqu'à -30.00 D (pas 0.25 D)" },
      { label: "Cylindres / Axes", value: "-0.75 à -8.00 D (0.25) · Axes tous les 5° · Additions" },
    ],
  }),
  createProduct({
    id: "saphir-rx-markennovy",
    name: "Saphir RX (Mark'ennovy)",
    brand: "Mark'ennovy",
    brandSlug: "markennovy",
    category: "specialisees",
    type: "Lentilles sur mesure (Sph, Toric & Multifocale)",
    availability: "sur-commande",
    specs: [
      { label: "Matériau / DK", value: "Filcon 5B (60) · DK 60 · H₂O : 75%" },
      { label: "RC / Diamètre", value: "RC 6.80 à 9.80 mm (0.30) · Diam. 13.00 à 16.00 mm" },
      { label: "Sphères", value: "Jusqu'à -30.00 D (pas 0.25 D)" },
      {
        label: "Cylindres / Additions",
        value: "Cyl. -0.75 à -8.00 D · Add. 0.50 à 4.00 D (CD/CN)",
      },
    ],
  }),
  createProduct({
    id: "smartlens",
    name: "Smartlens",
    brand: "Smartlens",
    brandSlug: "smartlens",
    category: "specialisees",
    type: "Lentilles sclérales (Smartlens Scleral Lens)",
    availability: "sur-commande",
    description:
      "Lentilles sclérales sur mesure dédiées aux cornées irrégulières, kératocônes et adaptations complexes.",
    specs: [{ label: "Type", value: "Lentille sclérale sur mesure" }],
  }),
  createProduct({
    id: "elipsys",
    name: "Elipsys",
    brand: "Elipsys",
    brandSlug: "elipsys",
    category: "specialisees",
    type: "Lentilles rigides spéciales perméables aux gaz",
    availability: "sur-commande",
    description:
      "Lentilles rigides perméables aux gaz (Special Gas Permeable Lenses) pour adaptations techniques.",
    specs: [{ label: "Type", value: "Rigide perméable aux gaz (LRPG)" }],
  }),
  createProduct({
    id: "lenticon",
    name: "Lenticon",
    brand: "Lenticon",
    brandSlug: "lenticon",
    category: "specialisees",
    type: "Lentilles sur mesure, rigides, sclérales et spécialisées",
    availability: "sur-commande",
    description:
      "Gamme partenaire de lentilles techniques sur mesure : rigides perméables aux gaz, sclérales et gestion de la myopie.",
    specs: [{ label: "Type", value: "Contactologie technique sur mesure" }],
  }),

  // --- PRODUITS D'ENTRETIEN PARTENAIRES ---
  createProduct({
    id: "ote-one-step",
    name: "Oté One Step",
    brand: "Oté",
    brandSlug: "ote",
    category: "entretien",
    type: "Système au peroxyde d'hydrogène",
    availability: "stock",
    description:
      "Système à base de peroxyde d'hydrogène destiné aux lentilles de contact souples et rigides, associé à des comprimés.",
    specs: [{ label: "Compatibilité", value: "Lentilles souples & rigides" }],
  }),
  createProduct({
    id: "ote-clean",
    name: "Oté Clean",
    brand: "Oté",
    brandSlug: "ote",
    category: "entretien",
    type: "Solution de nettoyage universelle",
    availability: "stock",
    description:
      "Solution de nettoyage qui convient à tous types de lentilles : hybrides, souples ou rigides.",
    specs: [{ label: "Compatibilité", value: "Hybrides, souples & rigides" }],
  }),
  createProduct({
    id: "ote-saline",
    name: "Oté Saline",
    brand: "Oté",
    brandSlug: "ote",
    category: "entretien",
    type: "Solution saline isotonique",
    availability: "stock",
    description:
      "Solution isotonique au chlorure de sodium créée pour éliminer les résidus sur les lentilles de contact.",
    specs: [{ label: "Usage", value: "Rinçage & élimination des résidus" }],
  }),
  createProduct({
    id: "menicare",
    name: "MeniCare",
    brand: "Menicon",
    brandSlug: "menicon",
    category: "entretien",
    type: "Solution multifonction pour lentilles rigides",
    availability: "stock",
    description:
      "Solution multifonction dédiée au nettoyage, à la décontamination et à la conservation des lentilles rigides.",
    specs: [{ label: "Compatibilité", value: "Lentilles rigides" }],
  }),
  createProduct({
    id: "progent",
    name: "Progent",
    brand: "Menicon",
    brandSlug: "menicon",
    category: "entretien",
    type: "Nettoyant intensif déprotéinisant",
    availability: "stock",
    description:
      "Nettoyant intensif déprotéinisant à usage hebdomadaire pour toutes les lentilles rigides perméables à l'oxygène.",
    specs: [{ label: "Usage", value: "Déprotéinisation hebdomadaire (LRPG)" }],
  }),

  // --- MATÉRIEL DE DIAGNOSTIC ---
  createProduct({
    id: "ventouse",
    name: "Ventouse",
    brand: "Matériel de diagnostic",
    brandSlug: "diagnostic",
    category: "diagnostic-lunettes",
    type: "Accessoire pour lentilles rigides",
    availability: "stock",
    description: "Ventouse professionnelle pour la pose et le retrait des lentilles rigides.",
    specs: [{ label: "Usage", value: "Cabinet d'optique & adaptation LRPG" }],
  }),
  createProduct({
    id: "test-fluoresceine",
    name: "Test Fluorescéine",
    brand: "Matériel de diagnostic",
    brandSlug: "diagnostic",
    category: "diagnostic-lunettes",
    type: "Bandelettes de diagnostic",
    availability: "stock",
    description:
      "Test à la fluorescéine pour le contrôle de l'adaptation des lentilles rigides et sclérales.",
    specs: [{ label: "Usage", value: "Contrôle d'adaptation en cabinet" }],
  }),
  createProduct({
    id: "test-de-schirmer",
    name: "Test de Schirmer",
    brand: "Matériel de diagnostic",
    brandSlug: "diagnostic",
    category: "diagnostic-lunettes",
    type: "Test du film lacrymal",
    availability: "stock",
    description:
      "Test de Schirmer pour mesurer la sécrétion lacrymale avant et pendant le port de lentilles.",
    specs: [{ label: "Usage", value: "Évaluation de la sécheresse oculaire" }],
  }),
];

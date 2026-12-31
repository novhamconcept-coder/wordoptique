import { buildWhatsAppMessageUrl } from "@/lib/contact-links";

export type EnergyColorCollectionId = "all" | "color-blends" | "dimensions" | "colors";
export type EnergyColorCorrection = "avec" | "sans";

export type EnergyColorShade = {
  slug: string;
  name: string;
  collection: Exclude<EnergyColorCollectionId, "all">;
  collectionLabel: string;
  correction: EnergyColorCorrection;
  image: string;
};

export const ENERGY_COLOR_COLLECTIONS: readonly {
  id: EnergyColorCollectionId;
  label: string;
  count: number;
}[] = [
  { id: "all", label: "Toutes les teintes", count: 24 },
  { id: "color-blends", label: "Color Blends", count: 7 },
  { id: "dimensions", label: "Dimensions", count: 7 },
  { id: "colors", label: "Colors", count: 10 },
];

export const ENERGY_COLOR_SPECS = [
  {
    label: "Matériau & Hydratation",
    value: "43% H₂O · 57% POLYHEMA",
    note: "Confort quotidien sur lentilles souples colorées",
  },
  {
    label: "Renouvellement",
    value: "Trimestriel (3 mois)",
    note: "3 Monthly Disposable · Boîte professionnelle",
  },
  {
    label: "Corrections (Cercle Or)",
    value: "-0,50 à -10,00 D.",
    note: "Pas de 0,25 D. (0,50 D. au-delà de -6,00 D.) · Correction uniquement",
  },
  {
    label: "Approvisionnement B2B",
    value: "Stock réel à Fès · 24–48h",
    note: "Réservé aux opticiens & optométristes au Maroc",
  },
] as const;

export const ENERGY_COLOR_SHADES: readonly EnergyColorShade[] = [
  // Color Blends (7)
  {
    slug: "grey",
    name: "Grey",
    collection: "color-blends",
    collectionLabel: "Color Blends",
    correction: "avec",
    image: "/energy-color/grey.png",
  },
  {
    slug: "green",
    name: "Green",
    collection: "color-blends",
    collectionLabel: "Color Blends",
    correction: "avec",
    image: "/energy-color/green.png",
  },
  {
    slug: "pure-hazel",
    name: "Pure Hazel",
    collection: "color-blends",
    collectionLabel: "Color Blends",
    correction: "avec",
    image: "/energy-color/pure-hazel.png",
  },
  {
    slug: "blue",
    name: "Blue",
    collection: "color-blends",
    collectionLabel: "Color Blends",
    correction: "avec",
    image: "/energy-color/blue.png",
  },
  {
    slug: "sterling-grey",
    name: "Sterling Grey",
    collection: "color-blends",
    collectionLabel: "Color Blends",
    correction: "avec",
    image: "/energy-color/sterling-grey.png",
  },
  {
    slug: "brown",
    name: "Brown",
    collection: "color-blends",
    collectionLabel: "Color Blends",
    correction: "avec",
    image: "/energy-color/brown.png",
  },
  {
    slug: "romance-blue",
    name: "Romance Blue",
    collection: "color-blends",
    collectionLabel: "Color Blends",
    correction: "sans",
    image: "/energy-color/romance-blue.png",
  },

  // Dimensions (7)
  {
    slug: "mint-grey",
    name: "Mint Grey",
    collection: "dimensions",
    collectionLabel: "Dimensions",
    correction: "sans",
    image: "/energy-color/mint-grey.png",
  },
  {
    slug: "emerald",
    name: "Emerald",
    collection: "dimensions",
    collectionLabel: "Dimensions",
    correction: "avec",
    image: "/energy-color/emerald.png",
  },
  {
    slug: "grey-caramel",
    name: "Grey Caramel",
    collection: "dimensions",
    collectionLabel: "Dimensions",
    correction: "sans",
    image: "/energy-color/grey-caramel.png",
  },
  {
    slug: "huskey",
    name: "Huskey",
    collection: "dimensions",
    collectionLabel: "Dimensions",
    correction: "sans",
    image: "/energy-color/huskey.png",
  },
  {
    slug: "romance",
    name: "Romance",
    collection: "dimensions",
    collectionLabel: "Dimensions",
    correction: "sans",
    image: "/energy-color/romance.png",
  },
  {
    slug: "sandy-miel",
    name: "Sandy Miel",
    collection: "dimensions",
    collectionLabel: "Dimensions",
    correction: "sans",
    image: "/energy-color/sandy-miel.png",
  },
  {
    slug: "dark-cappuccino",
    name: "Dark Cappuccino",
    collection: "dimensions",
    collectionLabel: "Dimensions",
    correction: "avec",
    image: "/energy-color/dark-cappuccino.png",
  },

  // Colors (10)
  {
    slug: "color-grey",
    name: "Color Grey",
    collection: "colors",
    collectionLabel: "Colors",
    correction: "avec",
    image: "/energy-color/color-grey.png",
  },
  {
    slug: "color-hazel",
    name: "Color Hazel",
    collection: "colors",
    collectionLabel: "Colors",
    correction: "sans",
    image: "/energy-color/color-hazel.png",
  },
  {
    slug: "color-green",
    name: "Color Green",
    collection: "colors",
    collectionLabel: "Colors",
    correction: "sans",
    image: "/energy-color/color-green.png",
  },
  {
    slug: "pure-diamond",
    name: "Pure Diamond",
    collection: "colors",
    collectionLabel: "Colors",
    correction: "avec",
    image: "/energy-color/pure-diamond.png",
  },
  {
    slug: "iced-pistachio",
    name: "Iced Pistachio",
    collection: "colors",
    collectionLabel: "Colors",
    correction: "avec",
    image: "/energy-color/iced-pistachio.png",
  },
  {
    slug: "crystal",
    name: "Crystal",
    collection: "colors",
    collectionLabel: "Colors",
    correction: "sans",
    image: "/energy-color/crystal.png",
  },
  {
    slug: "pure-gold",
    name: "Pure Gold",
    collection: "colors",
    collectionLabel: "Colors",
    correction: "sans",
    image: "/energy-color/pure-gold.png",
  },
  {
    slug: "light-hazel",
    name: "Light Hazel",
    collection: "colors",
    collectionLabel: "Colors",
    correction: "sans",
    image: "/energy-color/light-hazel.png",
  },
  {
    slug: "light-grey",
    name: "Light Grey",
    collection: "colors",
    collectionLabel: "Colors",
    correction: "sans",
    image: "/energy-color/light-grey.png",
  },
  {
    slug: "light-green",
    name: "Light Green",
    collection: "colors",
    collectionLabel: "Colors",
    correction: "sans",
    image: "/energy-color/light-green.png",
  },
];

export const ENERGY_COLOR_GENERAL_WHATSAPP_HREF = buildWhatsAppMessageUrl(
  "Bonjour, je suis opticien et je souhaite recevoir la grille tarifaire pro Energy Lens Color (24 teintes).",
);

export function buildEnergyColorOrderWhatsAppHref(
  selections: readonly { shade: EnergyColorShade; quantity: number }[],
): string {
  if (selections.length === 0) {
    return ENERGY_COLOR_GENERAL_WHATSAPP_HREF;
  }

  const lines = selections.map(({ shade, quantity }) => {
    const typeLabel = shade.correction === "avec" ? "Avec correction" : "Sans correction (Plan)";
    return `- ${shade.name} (${shade.collectionLabel} · ${typeLabel}) x${quantity}`;
  });

  const message = [
    "Bonjour, je suis opticien et je souhaite commander / recevoir les tarifs pro pour Energy Lens Color :",
    ...lines,
  ].join("\n");

  return buildWhatsAppMessageUrl(message);
}

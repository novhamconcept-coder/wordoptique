export type BrandItem = {
  name: string;
  slug: string;
  detail: string;
};

export const EXCLUSIVE_BRANDS: BrandItem[] = [
  {
    name: "Energy Lens",
    slug: "energy-lens",
    detail: "Lentilles souples sphériques et toriques.",
  },
  {
    name: "Energy Lens Color",
    slug: "energy-lens-color",
    detail: "Collection de 24 teintes (Color Blends, Dimensions, Colors).",
  },
  {
    name: "Aqua Light HM & GP",
    slug: "aqua-light-hm-gp",
    detail: "Solutions multifonctions pour lentilles souples et rigides.",
  },
  {
    name: "Celestine",
    slug: "celestine",
    detail: "Collection de lunettes de vue.",
  },
];

export const PARTNER_BRANDS: BrandItem[] = [
  {
    name: "Oté",
    slug: "ote",
    detail: "Gamme complète de solutions et nettoyants pour lentilles.",
  },
  {
    name: "Aveo",
    slug: "aveo",
    detail: "Lentilles souples journalières, 2 semaines et mensuelles.",
  },
  {
    name: "Mark'ennovy",
    slug: "markennovy",
    detail: "Lentilles rigides et lentilles pour la gestion de la myopie (Mylo).",
  },
  {
    name: "Hera",
    slug: "hera",
    detail: "Lentilles spécialisées.",
  },
  {
    name: "Speciality",
    slug: "speciality",
    detail: "Lentilles prothétiques et durables.",
  },
  {
    name: "Lenticon",
    slug: "lenticon",
    detail: "Lentilles sur mesure, rigides, sclérales et spécialisées.",
  },
  {
    name: "Dreamcon",
    slug: "dreamcon",
    detail: "Lentilles souples colorées et esthétiques haut confort.",
  },
];

export const BRANDS: BrandItem[] = [...EXCLUSIVE_BRANDS, ...PARTNER_BRANDS];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Comment obtenir le catalogue et les prix ?",
    answer:
      "Écrivez-nous sur WhatsApp en précisant votre numéro d'ordre ou votre autorisation d'exercice. Nous vérifions votre statut d'opticien ou d'optométriste sous 24h ouvrées, puis nous vous envoyons le catalogue complet et la grille tarifaire réservée aux professionnels.",
  },
  {
    question: "Quels sont les délais de livraison ?",
    answer:
      "24 à 48h pour Casablanca et Rabat, 48 à 72h pour les autres villes du Maroc. Les expéditions sont préparées le jour même pour toute commande confirmée avant 14h.",
  },
  {
    question: "Comment payer ?",
    answer:
      "Virement bancaire, paiement à la livraison, et conditions à 30 jours pour les comptes professionnels validés.",
  },
  {
    question: "Les produits sont-ils enregistrés ?",
    answer:
      "Oui. Chaque référence est un dispositif médical enregistré. Numéro de lot, date de péremption et circuit d'importation sont vérifiés à chaque réception.",
  },
  {
    question: "Puis-je commander une seule boîte pour tester une nouvelle référence ?",
    answer:
      "Oui. Il n'y a pas de minimum de commande pour les professionnels validés. Vous pouvez tester une référence avant de passer à un volume plus important.",
  },
];

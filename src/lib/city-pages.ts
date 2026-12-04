import { buildWhatsAppMessageUrl } from "@/lib/contact-links";

export type CityRoutePath =
  | "/fournisseur-lentilles-casablanca"
  | "/fournisseur-lentilles-rabat"
  | "/fournisseur-lentilles-agadir"
  | "/fournisseur-lentilles-marrakech"
  | "/fournisseur-lentilles-settat"
  | "/fournisseur-lentilles-khouribga"
  | "/fournisseur-lentilles-safi";

export type CityNavLink = {
  city: string;
  slug: string;
  path: CityRoutePath;
};

export const CASABLANCA_WHATSAPP_HREF =
  "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20opticien%20%C3%A0%20Casablanca%20et%20je%20souhaite%20recevoir%20le%20catalogue.";

export const RABAT_WHATSAPP_HREF =
  "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20professionnel%20%C3%A0%20Rabat%20et%20je%20souhaite%20recevoir%20le%20catalogue.";

export const AGADIR_WHATSAPP_HREF =
  "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20professionnel%20%C3%A0%20Agadir%20et%20je%20souhaite%20recevoir%20le%20catalogue.";

export const MARRAKECH_WHATSAPP_HREF =
  "https://wa.me/212679613653?text=Bonjour%2C%20je%20suis%20professionnel%20%C3%A0%20Marrakech%20et%20je%20souhaite%20recevoir%20le%20catalogue.";

export const CITY_NAV_LINKS: CityNavLink[] = [
  {
    city: "Casablanca",
    slug: "fournisseur-lentilles-casablanca",
    path: "/fournisseur-lentilles-casablanca",
  },
  {
    city: "Rabat, Salé & Témara",
    slug: "fournisseur-lentilles-rabat",
    path: "/fournisseur-lentilles-rabat",
  },
  {
    city: "Agadir & Souss-Massa",
    slug: "fournisseur-lentilles-agadir",
    path: "/fournisseur-lentilles-agadir",
  },
  {
    city: "Marrakech",
    slug: "fournisseur-lentilles-marrakech",
    path: "/fournisseur-lentilles-marrakech",
  },
  {
    city: "Settat",
    slug: "fournisseur-lentilles-settat",
    path: "/fournisseur-lentilles-settat",
  },
  {
    city: "Khouribga",
    slug: "fournisseur-lentilles-khouribga",
    path: "/fournisseur-lentilles-khouribga",
  },
  {
    city: "Safi",
    slug: "fournisseur-lentilles-safi",
    path: "/fournisseur-lentilles-safi",
  },
];

export type CityBenefit = {
  title: "Livraison sous 48h" | "Stock réel et traçabilité" | "Prix dédiés aux professionnels";
  description: string;
};

export type CityPageData = {
  city: string;
  slug: string;
  path: CityRoutePath;
  region: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  heroContext: string;
  benefitsHeading: string;
  benefits: [CityBenefit, CityBenefit, CityBenefit];
  localSectionTitle: string;
  localParagraphs: [string, string];
  deliveryNote: string;
  ctaLabel: string;
  whatsappMessage: string;
  whatsappHref: string | null;
};

function createCityPage(
  data: Omit<
    CityPageData,
    "h1" | "subtitle" | "benefitsHeading" | "ctaLabel" | "whatsappMessage" | "whatsappHref"
  >,
): CityPageData {
  const whatsappMessage = `Bonjour, je suis opticien à ${data.city} et je souhaite recevoir le catalogue.`;

  return {
    ...data,
    h1: `Fournisseur B2B de lentilles de contact pour opticiens à ${data.city}`,
    subtitle: `WordOptique approvisionne les opticiens et optométristes de ${data.city} en marques officielles (Alcon, CooperVision, Bausch + Lomb).`,
    benefitsHeading: `Pourquoi commander depuis ${data.city} ?`,
    ctaLabel: `Recevoir le catalogue pro à ${data.city}`,
    whatsappMessage,
    whatsappHref: buildWhatsAppMessageUrl(whatsappMessage),
  };
}

export const CITY_PAGES: Record<"settat" | "khouribga" | "safi", CityPageData> = {
  settat: createCityPage({
    city: "Settat",
    slug: "fournisseur-lentilles-settat",
    path: "/fournisseur-lentilles-settat",
    region: "Casablanca-Settat",
    navLabel: "Settat",
    metaTitle: "Fournisseur B2B de lentilles de contact à Settat | WordOptique (06 79 61 36 53)",
    metaDescription:
      "WordOptique approvisionne les opticiens et optométristes de Settat en lentilles Alcon, CooperVision et Bausch + Lomb. Stock réel à Casablanca, traçabilité et livraison sous 48h.",
    heroContext:
      "Grâce à la proximité directe de notre dépôt de Casablanca sur l'axe autoroutier A3, vos réassorts en lentilles journalières, mensuelles et toriques arrivent rapidement dans votre magasin à Settat.",
    benefits: [
      {
        title: "Livraison sous 48h",
        description:
          "À moins d'une heure de notre dépôt de Casablanca, les opticiens du centre-ville de Settat, du boulevard Mohammed V et de la zone universitaire reçoivent leurs colis sous 24 à 48h ouvrées.",
      },
      {
        title: "Stock réel et traçabilité",
        description:
          "Chaque boîte expédiée vers Settat est issue de notre stock physique et importée par circuit officiel, avec contrôle du numéro de lot et de la date de péremption avant départ.",
      },
      {
        title: "Prix dédiés aux professionnels",
        description:
          "Accédez à une grille tarifaire réservée aux opticiens et optométristes de Settat, avec remises dégressives par palier et commande possible dès la première boîte pour tester une gamme.",
      },
    ],
    localSectionTitle: "Un partenaire de proximité pour les opticiens de la province de Settat",
    localParagraphs: [
      "Entre une clientèle étudiante importante autour de l'Université Hassan 1er et des porteurs réguliers de la région Chaouia, les magasins d'optique de Settat doivent jongler entre fortes rotations en sphériques et demandes ponctuelles en lentilles toriques ou multifocales. WordOptique vous permet de commander en flux tendu sans immobiliser votre trésorerie.",
      "Notre équipe commerciale reste joignable sur WhatsApp et par téléphone pour vérifier immédiatement une puissance en stock, préparer une expédition le jour même avant 14h et accompagner l'ouverture de nouvelles gammes auprès des opticiens de Settat, Berrechid et Ben Ahmed.",
    ],
    deliveryNote:
      "Expédition le jour même depuis Casablanca pour toute commande confirmée avant 14h — livraison 24 à 48h à Settat.",
  }),

  khouribga: createCityPage({
    city: "Khouribga",
    slug: "fournisseur-lentilles-khouribga",
    path: "/fournisseur-lentilles-khouribga",
    region: "Béni Mellal-Khénifra",
    navLabel: "Khouribga",
    metaTitle: "Fournisseur B2B de lentilles de contact à Khouribga | WordOptique (06 79 61 36 53)",
    metaDescription:
      "Approvisionnement B2B en lentilles de contact pour opticiens et optométristes à Khouribga. Marques officielles Alcon, CooperVision, Bausch + Lomb, stock tracé et livraison 48h.",
    heroContext:
      "Nous accompagnons les magasins et cabinets d'optique de Khouribga avec un réapprovisionnement fiable depuis Casablanca, pensé pour sécuriser vos ventes quotidiennes sans délai imprévu.",
    benefits: [
      {
        title: "Livraison sous 48h",
        description:
          "Nos envois quotidiens vers l'axe Khouribga – Béni Mellal-Khénifra garantissent une réception sous 48h ouvrées directement dans votre magasin ou cabinet d'optique.",
      },
      {
        title: "Stock réel et traçabilité",
        description:
          "Toutes les références proposées aux professionnels de Khouribga sont des dispositifs médicaux enregistrés, stockés dans des conditions maîtrisées avec suivi complet des lots.",
      },
      {
        title: "Prix dédiés aux professionnels",
        description:
          "Bénéficiez de tarifs B2B transparents et dégressifs selon vos volumes, avec des conditions de règlement adaptées aux opticiens indépendants et optométristes de la province de Khouribga.",
      },
    ],
    localSectionTitle: "Approvisionnement continu des opticiens et optométristes à Khouribga",
    localParagraphs: [
      "Au cœur d'un bassin dynamique marqué par une forte activité professionnelle et familiale, les opticiens de Khouribga recherchent avant tout la régularité : disposer des bonnes puissances en silicone-hydrogel respirant et honorer chaque renouvellement de lentilles sans faire patienter leurs patients.",
      "Avec WordOptique, vous échangez directement avec un interlocuteur dédié sur WhatsApp pour confirmer la disponibilité réelle avant de valider votre bon de commande. Nous desservons les professionnels installés à Khouribga ainsi que dans les communes voisines comme Oued Zem, Bejaâd et Boujniba.",
    ],
    deliveryNote:
      "Commandes validées avant 14h préparées le jour même à Casablanca — réception sous 48h ouvrées à Khouribga.",
  }),

  safi: createCityPage({
    city: "Safi",
    slug: "fournisseur-lentilles-safi",
    path: "/fournisseur-lentilles-safi",
    region: "Marrakech-Safi",
    navLabel: "Safi",
    metaTitle: "Fournisseur B2B de lentilles de contact à Safi | WordOptique (06 79 61 36 53)",
    metaDescription:
      "Distributeur B2B de lentilles de contact pour opticiens et optométristes à Safi. Alcon, CooperVision, Bausch + Lomb en circuit officiel, stock réel et livraison sous 48h.",
    heroContext:
      "WordOptique sécurise l'approvisionnement en contactologie des professionnels de l'optique à Safi, avec des marques officielles disponibles rapidement et un suivi direct par WhatsApp.",
    benefits: [
      {
        title: "Livraison sous 48h",
        description:
          "Grâce à nos expéditions régulières vers la côte atlantique et la région Marrakech-Safi, vos commandes de lentilles arrivent dans votre magasin d'optique à Safi sous 48h ouvrées.",
      },
      {
        title: "Stock réel et traçabilité",
        description:
          "Vous remettez à vos porteurs de Safi des lentilles certifiées issues des circuits d'importation agréés, avec vérification systématique des numéros de lot et dates de validité.",
      },
      {
        title: "Prix dédiés aux professionnels",
        description:
          "Profitez d'une grille tarifaire B2B claire réservée aux opticiens et optométristes de Safi, sans minimum de commande sur vos essais de nouvelles références spécialisées.",
      },
    ],
    localSectionTitle: "La contactologie professionnelle livrée directement à Safi",
    localParagraphs: [
      "Sur la façade atlantique, les opticiens de Safi répondent à des besoins variés : confort journalier face au vent et à l'ensoleillement, lentilles mensuelles pour porteurs habituels et adaptations techniques pour astigmates ou presbytes. Commander auprès d'un distributeur disposant d'un stock réel évite les ruptures sur les paramètres les plus demandés.",
      "Plutôt que de multiplier les intermédiaires, les opticiens de Safi centralisent leurs commandes Alcon, CooperVision, Bausch + Lomb ou sur demande (Johnson & Johnson, Mark'ennovy) sur un seul canal WhatsApp réactif, avec réponse sous 24h ouvrées et accompagnement humain dédié.",
    ],
    deliveryNote:
      "Préparation le jour même depuis notre dépôt de Casablanca avant 14h — acheminement rapide sous 48h ouvrées vers Safi.",
  }),
};

export const CITY_PAGE_LIST: CityPageData[] = [
  CITY_PAGES.settat,
  CITY_PAGES.khouribga,
  CITY_PAGES.safi,
];

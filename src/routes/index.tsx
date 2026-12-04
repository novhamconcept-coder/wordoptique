import { useState, type KeyboardEvent, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Award,
  BadgeCheck,
  ChevronDown,
  Clock,
  Droplets,
  Eye,
  FileCheck2,
  MessageCircle,
  Package,
  ShieldCheck,
  TrendingDown,
  Warehouse,
} from "lucide-react";

import { BrandCard, CallButton, WhatsAppButton, WhatsAppMicroCopy } from "@/components/site-shell";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, WHATSAPP_LINKS } from "@/lib/contact-links";
import { EXCLUSIVE_BRANDS, FAQ_ITEMS, PARTNER_BRANDS } from "@/lib/wordoptique-content";

const HERO_MEDICAL_SUPPLIES_IMAGE = "/hero-distribution.jpg";
const QUALITY_TRACEABILITY_IMAGE = "/produit.png";
const WAREHOUSE_SHELVES_IMAGE =
  "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80";
const FOUNDER_PORTRAIT_IMAGE = "/imad.png";
const IMAD_PORTRAIT_IMAGE = "";

const pageTitle =
  "WordOptique — Distributeur B2B de lentilles de contact au Maroc | WhatsApp 06 79 61 36 53";
const pageDescription =
  "Distributeur B2B de lentilles de contact au Maroc et en Afrique. Marques officielles, stock réel à Fès, traçabilité réglementaire. Catalogue et prix par WhatsApp — réponse sous 24h.";

type ProCatalogCard = {
  icon: typeof Eye;
  title: string;
  badge?: string;
  description: ReactNode;
};

const proCatalogCards: readonly ProCatalogCard[] = [
  {
    icon: Eye,
    title: "Lentilles spécialisées",
    badge: "Marques exclusives",
    description: (
      <>
        Nos marques exclusives <strong className="font-semibold text-[#0B3B6F]">Energy Lens</strong>{" "}
        et <strong className="font-semibold text-[#0B3B6F]">Aqua Light HM</strong>, ainsi que nos
        gammes spécialisées : rigides perméables au gaz (Mark'ennovy, Saphir, Mylo), sclérales
        (Smartlens), prothétiques (Speciality) et gammes partenaires (Hera, Lenticon, Dreamcon).
      </>
    ),
  },
  {
    icon: Droplets,
    title: "Produits d'entretien",
    badge: "Gamme Oté",
    description: (
      <>
        Solutions multifonctions, nettoyants enzymatiques et sérum salin de notre marque exclusive{" "}
        <strong className="font-semibold text-[#0B3B6F]">Oté</strong> et{" "}
        <strong className="font-semibold text-[#0B3B6F]">Aqua Light HM</strong> pour l'entretien des
        lentilles souples et rigides.
      </>
    ),
  },
  {
    icon: Activity,
    title: "Matériel de diagnostic",
    description:
      "Test de Schirmer, fluorescéine et ventouses pour l'équipement complet de votre cabinet d'optique.",
  },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: "Traçabilité réglementaire",
    description:
      "Chaque produit est enregistré comme dispositif médical. Numéro de lot, date de péremption et circuit d'importation vérifiés à réception.",
  },
  {
    icon: Warehouse,
    title: "Stock réel au Maroc",
    description:
      "Pas de précommande à l'aveugle. Ce que vous commandez est disponible dans notre dépôt, avec un délai de livraison annoncé.",
  },
  {
    icon: TrendingDown,
    title: "Prix dégressifs transparents",
    description:
      "Grille tarifaire professionnelle disponible sur demande. Remises par palier dès 10 boîtes, conditions dédiées pour les grossistes.",
  },
];

const steps = [
  {
    title: "Écrivez-nous sur WhatsApp",
    description: "Indiquez les références recherchées et votre ville de livraison.",
  },
  {
    title: "Recevez le catalogue et les prix",
    description:
      "Découvrez les références disponibles, les conditionnements et les tarifs professionnels.",
  },
  {
    title: "Commandez et recevez sous 24–48h",
    description: "Livraison 24–48h à Casablanca et Rabat, 48–72h dans les autres villes du Maroc.",
  },
];

const heroMicroStats = [
  {
    icon: Clock,
    value: "24-48h",
    label: "Délai de livraison",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    label: "Traçabilité des lots",
  },
  {
    icon: Award,
    value: "20+ ans",
    label: "Expertise opticien",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WordOptiqueHome,
});

export function WordOptiqueHome() {
  return (
    <main id="top" className="bg-background text-foreground">
      <div className="overflow-x-clip">
        <section
          className="mx-auto grid w-full max-w-[75rem] items-center gap-10 px-6 py-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:py-24"
          aria-labelledby="hero-title"
        >
          <div className="hero-fade-in">
            <div className="mb-5 inline-flex items-center rounded-[999px] border border-[#E4E7EC] bg-white px-4 py-[6px] text-[13px] leading-snug font-medium text-[#0B3B6F] shadow-xs">
              ⚡ Stock réel à Fès · Expédition sous 24h
            </div>

            <h1
              id="hero-title"
              className="mb-6 max-w-[580px] text-[36px] leading-[1.1] font-bold tracking-[-0.025em] text-[#0B3B6F] md:text-[52px]"
            >
              Distributeur B2B de lentilles de contact au Maroc
            </h1>
            <p className="max-w-[33rem] text-lg leading-[1.7] text-muted-foreground">
              Marques officielles, stock réel, traçabilité réglementaire. WordOptique approvisionne
              les opticiens et les optométristes au Maroc et en Afrique.
            </p>

            <ul className="mt-7 flex flex-col items-start gap-3">
              <li className="flex items-center gap-3 text-[14px] leading-[1.4] font-medium text-[#475467]">
                <BadgeCheck className="size-5 shrink-0 text-accent-strong" aria-hidden="true" />
                <span>Marques distribuées officiellement</span>
              </li>
              <li className="flex items-center gap-3 text-[14px] leading-[1.4] font-medium text-[#475467]">
                <Package className="size-5 shrink-0 text-accent-strong" aria-hidden="true" />
                <span>Stock réel à Fès · Livraison 24-48h au Maroc</span>
              </li>
              <li className="flex items-center gap-3 text-[14px] leading-[1.4] font-medium text-[#475467]">
                <FileCheck2 className="size-5 shrink-0 text-accent-strong" aria-hidden="true" />
                <span>Dispositifs médicaux enregistrés</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-start gap-3">
              <div className="flex flex-col items-start">
                <WhatsAppButton href={WHATSAPP_LINKS.hero} />
                <WhatsAppMicroCopy className="mt-2 max-w-[20rem]" />
              </div>
              <CallButton />
            </div>

            <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
              {heroMicroStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="flex h-full items-center gap-3 rounded-[8px] bg-[#F2F4F7] px-4 py-3"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-white text-[#00A99D] shadow-xs">
                      <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs leading-tight font-medium text-[#475467]">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[13px] leading-tight font-bold text-[#0B3B6F]">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hero-image-reveal relative -mx-6 w-[calc(100%+3rem)] sm:mx-0 sm:w-full lg:mr-[-2rem] lg:w-auto xl:mr-[-3rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 hidden rounded-[20px] bg-gradient-to-tr from-[#0B3B6F]/10 via-[#00A99D]/8 to-transparent blur-2xl sm:block"
            />
            <div className="relative overflow-hidden bg-placeholder shadow-[0_20px_40px_rgba(0,0,0,0.08)] sm:rounded-[16px] sm:border sm:border-[#E4E7EC]">
              <img
                src={HERO_MEDICAL_SUPPLIES_IMAGE}
                alt="Stock de boîtes de lentilles de contact et blisters stériles WordOptique"
                loading="lazy"
                decoding="async"
                className="h-[320px] w-full object-cover object-center transition-transform duration-300 ease-out hover:scale-[1.03] sm:h-[420px] lg:h-[540px]"
              />
            </div>
          </div>
        </section>
      </div>

      <section
        id="marques"
        className="scroll-mt-20 border-y border-border bg-surface-muted py-24"
        aria-labelledby="brands-title"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[75rem] px-6">
          <SectionHeading id="brands-title" title="Nos marques et partenaires" />

          <div
            className="mt-12 rounded-2xl border border-[#00A99D]/25 bg-accent-soft/60 p-6 sm:p-8 lg:p-10"
            aria-labelledby="exclusive-brands-title"
          >
            <div className="mx-auto max-w-[42rem] text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
                EXCLUSIVITÉ WORDOPTIQUE
              </p>
              <h3
                id="exclusive-brands-title"
                className="mt-2 text-2xl leading-8 font-semibold tracking-tight text-[#0B3B6F]"
              >
                Nos marques exclusives
              </h3>
              <p className="mt-2 text-base leading-[1.65] text-[#475467]">
                Conçues et distribuées par WordOptique.
              </p>
            </div>

            <div id="exclusive-brands-grid" className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {EXCLUSIVE_BRANDS.map((brand) => (
                <BrandCard key={brand.slug} brand={brand} variant="exclusive" />
              ))}
            </div>
          </div>

          <div className="mt-14" aria-labelledby="partner-brands-title">
            <div className="mx-auto max-w-[42rem] text-center">
              <h3
                id="partner-brands-title"
                className="text-2xl leading-8 font-semibold tracking-tight text-foreground"
              >
                Nos marques partenaires
              </h3>
              <p className="mt-2 text-base leading-[1.65] text-[#475467]">
                Des gammes spécialisées pour toutes les prescriptions.
              </p>
            </div>

            <div
              id="brands-grid"
              className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {PARTNER_BRANDS.map((brand) => (
                <BrandCard key={brand.slug} brand={brand} variant="partner" />
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/catalogue-pro"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              Voir toutes nos marques <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="catalogue-professionnel"
        className="scroll-mt-20 border-b border-border bg-background py-24"
        aria-labelledby="pro-catalog-title"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[75rem] px-6">
          <div className="mx-auto max-w-[50rem] text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
              Notre catalogue professionnel
            </p>
            <h2
              id="pro-catalog-title"
              className="mt-2 text-[1.625rem] leading-[2.125rem] font-semibold tracking-tight text-foreground lg:text-[2rem] lg:leading-10"
            >
              Un catalogue complet pour tous les besoins de vos patients
            </h2>
            <p className="mx-auto mt-4 max-w-[45rem] text-base leading-[1.65] text-muted-foreground">
              WordOptique distribue ses marques exclusives (Energy Lens, Aqua Light HM, Oté) ainsi
              que des gammes spécialisées et des produits d'entretien pour répondre à toutes les
              prescriptions.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {proCatalogCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  data-reveal-item
                  className="flex flex-col items-start rounded-xl border border-[#E4E7EC] bg-white p-6 shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0B3B6F] hover:shadow-lg sm:p-7"
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-accent-soft text-[#00A99D]">
                      <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    {card.badge && (
                      <span className="rounded-full border border-[#00A99D]/25 bg-accent-soft px-3 py-1 text-[12px] font-semibold text-[#00A99D]">
                        {card.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-xl leading-7 font-semibold tracking-tight text-[#0B3B6F]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#475467]">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-24"
        aria-labelledby="reasons-title"
        data-reveal
      >
        <SectionHeading id="reasons-title" title="Pourquoi les opticiens choisissent WordOptique" />
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <article key={reason.title} data-reveal-item className="flex flex-col items-start">
                <div className="flex size-12 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl leading-7 font-semibold tracking-tight text-foreground">
                  {reason.title}
                </h3>
                <p className="mt-3 text-base leading-[1.65] text-muted-foreground">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="etapes"
        className="scroll-mt-20 border-y border-border bg-surface-muted py-24"
        aria-labelledby="steps-title"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[75rem] px-6">
          <SectionHeading id="steps-title" title="Comment commander chez WordOptique" />
          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[44px] right-[16.66%] left-[16.66%] z-0 hidden border-t-2 border-dashed border-[#00A99D]/55 md:block"
            />
            <ol className="relative z-10 grid gap-6 md:grid-cols-3 md:gap-10">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  data-reveal-item
                  data-reveal-step
                  className="relative flex flex-col items-center rounded-xl border border-[#E4E7EC] bg-white p-6 text-center shadow-xs transition-all duration-200 hover:-translate-y-[2px] hover:border-[#0B3B6F]/30 hover:shadow-md"
                >
                  <div className="relative z-10 flex items-center gap-2">
                    <div className="flex size-10 items-center justify-center rounded-full bg-accent-strong text-base font-semibold text-accent-strong-foreground">
                      {index + 1}
                    </div>
                    {index === 0 && (
                      <span
                        aria-hidden="true"
                        className="whatsapp-pulse-icon flex size-10 items-center justify-center rounded-full bg-[#25D366] text-white"
                      >
                        <MessageCircle className="size-5" />
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-lg leading-7 font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-[0.9375rem] leading-[1.65] text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-10 flex flex-wrap items-start justify-center gap-3">
            <div className="flex flex-col items-center">
              <WhatsAppButton href={WHATSAPP_LINKS.howToOrder} />
              <WhatsAppMicroCopy className="mt-2 max-w-[20rem] text-center" />
            </div>
            <CallButton />
          </div>
        </div>
      </section>

      <section
        id="qualite"
        className="scroll-mt-20 bg-primary text-primary-foreground"
        aria-labelledby="quality-title"
        data-reveal
      >
        <div className="mx-auto grid w-full max-w-[75rem] items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2
              id="quality-title"
              className="max-w-[36rem] text-[1.625rem] leading-[2.125rem] font-semibold tracking-tight lg:text-[2rem] lg:leading-10"
            >
              Des lentilles traçables, importées par circuit officiel
            </h2>
            <p className="mt-6 max-w-[35rem] text-base leading-[1.7] text-primary-foreground/90">
              Les lentilles de contact sont des dispositifs médicaux. WordOptique s'approvisionne
              exclusivement auprès des distributeurs agréés et vérifie, à chaque réception, le
              numéro de lot, la date de péremption et la conformité réglementaire. Vous vendez à vos
              patients des produits dont vous connaissez l'origine.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-on-primary transition-colors hover:text-accent-on-primary"
            >
              En savoir plus sur notre démarche qualité
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-xl border border-white/15 bg-primary-soft shadow-[0_20px_50px_-18px_rgba(0,0,0,0.35)]">
            <img
              src={QUALITY_TRACEABILITY_IMAGE}
              alt="Boîte Aqua Light HM avec numéro de lot, date de péremption et marquage CE vérifiés"
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      <section
        id="dirigeant"
        className="border-y border-[#E4E7EC] bg-white py-24"
        aria-labelledby="founder-word-title"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[75rem] px-6">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-12">
            <div
              data-reveal-item
              className="mx-auto w-full max-w-[280px] shrink-0 overflow-hidden rounded-[12px] shadow-[0_4px_6px_rgba(0,0,0,0.05)] lg:mx-0"
            >
              <img
                src={FOUNDER_PORTRAIT_IMAGE}
                alt="Imad Chenouni, Gérant de WordOptique"
                loading="lazy"
                decoding="async"
                className="h-[340px] w-full rounded-[12px] object-cover object-top transition-transform duration-300 ease-out hover:scale-[1.03]"
              />
            </div>

            <div data-reveal-item className="flex-1">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#00A99D]">
                L'EXPERTISE DU DIRIGEANT
              </p>
              <h2
                id="founder-word-title"
                className="mt-2 text-[28px] leading-[1.3] font-semibold tracking-tight text-[#0B3B6F]"
              >
                Un opticien à la tête de WordOptique
              </h2>
              <div className="mt-5 space-y-4 text-base leading-[1.7] text-[#475467]">
                <p>
                  Dirigé par Imad Chenouni, opticien-optométriste avec plus de 20 ans d'expérience
                  dans le secteur de l'optique-lunetterie, WordOptique est né d'une volonté simple :
                  mettre l'expertise du terrain au service des professionnels de la santé visuelle.
                </p>
                <p>
                  Cette connaissance approfondie des besoins des opticiens et des optométristes nous
                  permet de sélectionner rigoureusement nos gammes, de garantir la traçabilité de
                  chaque produit et d'assurer un approvisionnement fiable pour votre cabinet
                  d'optique.
                </p>
                <p className="font-semibold text-[#0B3B6F]">
                  Notre engagement : être votre partenaire de confiance, pas seulement un
                  fournisseur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-24" aria-labelledby="trust-title" data-reveal>
        <div className="mx-auto w-full max-w-[75rem] px-6">
          <SectionHeading id="trust-title" title="Ils nous font confiance" />

          <div
            data-reveal-item
            className="group mx-auto mt-12 grid max-w-4xl items-center gap-6 rounded-xl border border-[#E4E7EC] bg-white p-6 shadow-xs md:grid-cols-2 md:gap-8 md:p-8"
          >
            <div className="overflow-hidden rounded-[12px] bg-[#E4E7EC]">
              <div className="depot-image-reveal">
                <img
                  src={WAREHOUSE_SHELVES_IMAGE}
                  alt="Photo : dépôt WordOptique à Fès"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] hover:scale-[1.03]"
                />
              </div>
            </div>

            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
                NOTRE DÉPÔT
              </p>
              <h3 className="mt-2 text-[20px] leading-snug font-semibold tracking-tight text-[#0B3B6F]">
                Un stock réel, à Fès
              </h3>
              <p className="mt-3 max-w-[480px] text-[15px] leading-[1.65] text-[#475467]">
                Notre dépôt à Fès est approvisionné en continu par circuit officiel. Ce que vous
                commandez est disponible et expédié sous 24 à 48h dans tout le Maroc.
              </p>
            </div>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-3">
            <Stat number="31+" label="références disponibles en stock" />
            <Stat number="24–48h" label="livraison à Casablanca et Rabat" />
            <Stat number="48–72h" label="livraison dans les autres villes du Maroc" />
          </div>

          <div
            data-reveal-item
            className="group mx-auto mt-12 flex max-w-[45rem] flex-col gap-6 rounded-xl border border-[#E4E7EC] bg-white p-6 shadow-xs sm:flex-row sm:items-start sm:p-8"
          >
            <div className="size-20 shrink-0 overflow-hidden rounded-full border-2 border-[#00A99D] bg-[#F2F4F7] ring-4 ring-[#00A99D]/15">
              {IMAD_PORTRAIT_IMAGE ? (
                <img
                  src={IMAD_PORTRAIT_IMAGE}
                  alt="Imad, responsable des comptes opticiens chez WordOptique"
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] hover:scale-[1.03]"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Imad, responsable des comptes opticiens chez WordOptique"
                  className="flex size-full items-center justify-center bg-[#0B3B6F] text-xl font-semibold tracking-tight text-white transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                >
                  IM
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
                VOTRE INTERLOCUTEUR
              </p>
              <h3 className="mt-2 text-[20px] leading-snug font-semibold tracking-tight text-[#0B3B6F]">
                Parlez à un humain
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#475467]">
                Imad, responsable des comptes opticiens. Joignable du lundi au vendredi, 9h–18h.
              </p>
              <div className="mt-5 flex flex-wrap items-start gap-3">
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-[#0B3B6F] px-5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#092f59] hover:shadow-md"
                >
                  📞 {CONTACT_PHONE_DISPLAY}
                </a>
                <div className="flex flex-col items-start">
                  <a
                    href={WHATSAPP_LINKS.contact ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:scale-[1.02] hover:bg-[#1ebe5d] hover:shadow-md"
                  >
                    <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <WhatsAppMicroCopy className="mt-2 max-w-[18rem]" />
                </div>
              </div>
            </div>
          </div>

          <figure
            data-reveal-item
            className="mx-auto mt-12 max-w-[45rem] rounded-lg border border-border bg-card p-7 shadow-xs sm:p-8"
          >
            <blockquote className="text-lg leading-8 text-foreground italic">
              « J'ai réduit mon stock dormant de 30% en commandant en flux tendu. La livraison est
              fiable, c'est ce qui compte. »
            </blockquote>
            <figcaption className="mt-5 text-sm leading-[1.375rem] font-semibold text-foreground">
              — Karim B., opticien à Rabat
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-24"
        aria-labelledby="faq-title"
        data-reveal
      >
        <div className="mx-auto max-w-[800px]">
          <SectionHeading id="faq-title" title="Questions fréquentes" />
          <FaqAccordion />

          <div className="mt-10 flex flex-col items-center text-center">
            <p className="max-w-xl text-[15px] leading-6 text-[#475467]">
              Une autre question ? Écrivez-nous directement sur WhatsApp — nous répondons sous 24h
              ouvrées.
            </p>
            <div className="mt-5 flex flex-col items-center">
              <WhatsAppButton href={WHATSAPP_LINKS.faq} className="h-11 px-5 text-sm">
                Ouvrir WhatsApp
              </WhatsAppButton>
              <WhatsAppMicroCopy className="mt-2 text-center" />
            </div>
            <p className="mt-4 text-sm text-[#475467]">
              <a
                href={CONTACT_PHONE_HREF}
                className="font-medium text-[#0B3B6F] underline underline-offset-4 hover:text-primary-hover"
              >
                ou appelez le {CONTACT_PHONE_DISPLAY}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section
        className="bg-primary px-6 py-24 text-center text-primary-foreground"
        aria-labelledby="final-cta-title"
        data-reveal
      >
        <div className="mx-auto max-w-[50rem]">
          <h2
            id="final-cta-title"
            className="text-[1.625rem] leading-[2.125rem] font-semibold tracking-tight lg:text-[2rem] lg:leading-10"
          >
            Prêt à sécuriser votre stock de lentilles ?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.65] text-primary-foreground/90">
            Recevez le catalogue professionnel et les prix, puis commandez simplement sur WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap items-start justify-center gap-3">
            <div className="flex flex-col items-center">
              <WhatsAppButton href={WHATSAPP_LINKS.finalCta} />
              <WhatsAppMicroCopy variant="dark" className="mt-2 max-w-[20rem] text-center" />
            </div>
            <CallButton />
          </div>
        </div>
      </section>
    </main>
  );
}

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setOpenIndex(null);
    }
  };

  return (
    <div className="mt-10 w-full" onKeyDown={handleKeyDown}>
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `faq-trigger-${index + 1}`;
        const panelId = `faq-panel-${index + 1}`;

        return (
          <div
            key={item.question}
            className={`mb-2 rounded-[8px] border bg-white transition-colors ${
              isOpen ? "border-[#0B3B6F]" : "border-[#E4E7EC]"
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={`flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-[16px] leading-6 font-semibold text-[#101828] ${
                  isOpen ? "pb-0" : ""
                }`}
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`size-5 shrink-0 text-[#475467] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-6 pt-4 pb-5 text-[15px] leading-[1.6] text-[#475467]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SectionHeading({
  id,
  title,
  description,
}: {
  id: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-[50rem] text-center">
      <h2
        id={id}
        className="text-[1.625rem] leading-[2.125rem] font-semibold tracking-tight text-foreground lg:text-[2rem] lg:leading-10"
      >
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-[45rem] text-base leading-[1.65] text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div data-reveal-item className="text-center">
      <p className="text-4xl leading-[2.75rem] font-semibold text-primary">{number}</p>
      <p className="mx-auto mt-2 max-w-52 text-sm leading-[1.375rem] text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

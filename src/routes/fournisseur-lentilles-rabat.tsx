import { useState, type KeyboardEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Box, ChevronDown, MapPin, Phone, ShieldCheck } from "lucide-react";

import { WhatsAppButton, WhatsAppMicroCopy } from "@/components/site-shell";
import { RABAT_WHATSAPP_HREF } from "@/lib/city-pages";

const pageTitle =
  "Grossiste en lentilles de contact à Rabat pour opticiens et pharmacies | WordOptique";
const pageDescription =
  "WordOptique approvisionne les professionnels de la santé visuelle de Rabat, Salé et Témara (Agdal, Hay Riad, Hassan-Océan, Souissi) en marques officielles (Alcon, CooperVision, Bausch + Lomb).";

const rabatCards = [
  {
    icon: Box,
    title: "Réassort fiable et rapide",
    text: "Un seul interlocuteur pour vos 3 marques majeures. Commandez à l'unité sur les paramètres rares (toriques, multifocales) sans immobiliser votre trésorerie.",
  },
  {
    icon: ShieldCheck,
    title: "Confort et hygiène (Climat océanique)",
    text: "Des solutions d'entretien adaptées au climat sub-humide de Rabat (555 mm de pluie/an) et au travail sur écran des employés administratifs.",
  },
  {
    icon: MapPin,
    title: "Tournées locales régulières",
    text: "Nous couvrons régulièrement Rabat, Salé et Témara. Bénéficiez d'une politique d'échange claire et de la commande par WhatsApp.",
  },
] as const;

const rabatFaqItems = [
  {
    question: "Livrez-vous à Salé et Témara ?",
    answer:
      "Oui, nos tournées logistiques couvrent l'ensemble de l'agglomération de Rabat, incluant Salé et Témara, avec des jours de passage fixes.",
  },
  {
    question: "Livrez-vous le jour même à Rabat ?",
    answer:
      "Pour les commandes passées le matin, nous faisons le maximum pour livrer le jour même à Rabat et Salé. Les autres commandes sont livrées sous 24h à 48h.",
  },
] as const;

export const Route = createFileRoute("/fournisseur-lentilles-rabat")({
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
  component: RabatLandingPage,
});

export function RabatLandingPage() {
  return (
    <main className="bg-background text-foreground">
      <section
        className="border-b border-border bg-surface-muted"
        aria-labelledby="rabat-hero-title"
      >
        <div className="mx-auto w-full max-w-[75rem] px-6 pt-20 pb-16 lg:py-24">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            <span>WordOptique · Rabat, Salé &amp; Témara</span>
          </p>

          <h1
            id="rabat-hero-title"
            className="mt-4 max-w-[800px] text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#0B3B6F] md:text-[42px]"
          >
            Grossiste en lentilles de contact à Rabat pour opticiens et pharmacies
          </h1>

          <p className="mt-6 max-w-[46rem] text-lg leading-[1.875rem] text-[#475467]">
            WordOptique approvisionne les professionnels de la santé visuelle de Rabat, Salé et
            Témara (Agdal, Hay Riad, Hassan-Océan, Souissi) en marques officielles (Alcon,
            CooperVision, Bausch + Lomb).
          </p>

          <div className="mt-9 flex flex-wrap items-start gap-3">
            <div className="flex flex-col items-start">
              <WhatsAppButton href={RABAT_WHATSAPP_HREF}>
                Recevoir le catalogue pro à Rabat
              </WhatsAppButton>
              <WhatsAppMicroCopy className="mt-2 max-w-[22rem]" />
            </div>
            <a
              href="tel:+212679613653"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#0B3B6F] px-6 text-base font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#092f59] hover:shadow-md"
            >
              <Phone className="size-4 shrink-0" aria-hidden="true" />
              06 79 61 36 53
            </a>
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-16 lg:py-24"
        aria-labelledby="rabat-trust-title"
        data-reveal
      >
        <div className="mx-auto max-w-[50rem] text-center">
          <h2
            id="rabat-trust-title"
            className="text-[1.625rem] leading-[2.125rem] font-semibold text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
          >
            Pourquoi les professionnels de Rabat nous font confiance
          </h2>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {rabatCards.map((card) => {
            const Icon = card.icon;
            return (
              <li
                key={card.title}
                className="flex flex-col items-start rounded-xl border border-[#E4E7EC] bg-white p-6 sm:p-7"
              >
                <div className="flex size-12 items-center justify-center rounded-lg bg-accent-soft text-[#00A99D]">
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl leading-7 font-semibold text-[#0B3B6F]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-[#475467]">{card.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        className="border-y border-border bg-surface-muted py-16 lg:py-24"
        aria-labelledby="rabat-contact-title"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[75rem] px-6">
          <div className="mx-auto max-w-[44rem] rounded-xl border border-[#E4E7EC] bg-white p-8 text-center sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
              REPRÉSENTANT LOCAL · RABAT
            </p>
            <h2
              id="rabat-contact-title"
              className="mt-2 text-[1.625rem] leading-[2.125rem] font-semibold text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
            >
              Votre contact local à Rabat
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-[1.625rem] text-[#475467]">
              Pour toute demande de catalogue (lentilles pour opticiens, solutions d'entretien pour
              pharmacies), contactez directement notre représentant local.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3">
              <a
                href="tel:+212679613653"
                className="inline-flex items-center gap-3 text-[32px] leading-tight font-bold text-[#0B3B6F] transition-opacity hover:opacity-85 md:text-[44px]"
              >
                <Phone className="size-7 shrink-0 text-[#00A99D] md:size-9" aria-hidden="true" />
                <span>06 79 61 36 53</span>
              </a>

              <a
                href="tel:+212660858983"
                className="inline-flex items-center gap-2 text-lg font-semibold text-[#0B3B6F] underline underline-offset-4 transition-colors hover:text-[#00A99D]"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span>06 60 85 89 83</span>
              </a>
            </div>

            <div className="mt-8 flex flex-col items-center">
              <WhatsAppButton href={RABAT_WHATSAPP_HREF} className="h-14 px-7 text-base">
                Recevoir le catalogue pro à Rabat
              </WhatsAppButton>
              <WhatsAppMicroCopy className="mt-2.5 max-w-[24rem] text-center" />
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-16 lg:py-24"
        aria-labelledby="rabat-seo-title"
        data-reveal
      >
        <div className="mx-auto max-w-[50rem]">
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
            APPROVISIONNEMENT B2B · RABAT, SALÉ &amp; TÉMARA
          </p>
          <h2
            id="rabat-seo-title"
            className="mt-2 text-[1.625rem] leading-[2.125rem] font-semibold text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
          >
            Votre partenaire d'approvisionnement à Rabat, Salé et Témara
          </h2>
          <div className="mt-6 space-y-4 text-base leading-[1.75] text-[#475467]">
            <p>
              Que vous soyez situé à Agdal, au centre-ville ou à Hay Riad, la gestion de votre stock
              de lentilles est un enjeu quotidien. WordOptique accompagne les opticiens de la
              capitale dans leur réassort de lentilles journalières et mensuelles, avec une
              attention particulière pour les patients travaillant sur écran. Nous proposons
              également des gammes premium (toriques et multifocales) adaptées au pouvoir d'achat de
              certains quartiers comme Souissi ou Hay Riad.
            </p>
            <p>
              Nous fournissons par ailleurs les pharmacies de Rabat, Salé et Témara en produits
              d'entretien et solutions pour lentilles, conformément à la réglementation. En tant que
              distributeur officiel, nous vous garantissons un approvisionnement traçable et sans
              rupture, à contre-courant des circuits non officiels.
            </p>
          </div>
        </div>
      </section>

      <section
        className="border-t border-border bg-surface-muted px-6 py-16 lg:py-24"
        aria-labelledby="rabat-faq-title"
        data-reveal
      >
        <div className="mx-auto max-w-[800px]">
          <h2
            id="rabat-faq-title"
            className="text-center text-[1.625rem] leading-[2.125rem] font-semibold text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
          >
            Questions fréquentes à Rabat
          </h2>
          <RabatFaqAccordion />
        </div>
      </section>

      <section
        className="border-t border-border bg-background px-6 py-12"
        aria-label="Autres villes desservies"
      >
        <div className="mx-auto flex w-full max-w-[50rem] items-center justify-center rounded-xl border border-[#E4E7EC] bg-white p-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3B6F] transition-colors hover:text-[#00A99D]"
          >
            <span>Vous n'êtes pas à Rabat ? Voir toutes nos villes desservies.</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

function RabatFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setOpenIndex(null);
    }
  };

  return (
    <div className="mt-10 w-full" onKeyDown={handleKeyDown}>
      {rabatFaqItems.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `rabat-faq-trigger-${index + 1}`;
        const panelId = `rabat-faq-panel-${index + 1}`;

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

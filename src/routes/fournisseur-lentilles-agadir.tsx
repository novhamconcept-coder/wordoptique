import { useState, type KeyboardEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, MapPin, Phone, Sun, TreePalm, Truck } from "lucide-react";

import { WhatsAppButton, WhatsAppMicroCopy } from "@/components/site-shell";
import { AGADIR_WHATSAPP_HREF } from "@/lib/city-pages";

const pageTitle =
  "Grossiste en lentilles de contact à Agadir pour opticiens et pharmacies | WordOptique";
const pageDescription =
  "WordOptique approvisionne les professionnels de la santé visuelle d'Agadir et du Souss-Massa (Talborjt, Centre-ville, Hay Salam, Inezgane, Aït Melloul) en marques officielles (Alcon, CooperVision, Bausch + Lomb).";

const agadirCards = [
  {
    icon: Truck,
    title: "Réassort prévisible et planifié",
    text: "À 460 km de Casablanca, nous privilégions la fiabilité : jours d'expédition fixes et heure limite de commande claire pour éviter toute rupture pendant la haute saison.",
  },
  {
    icon: Sun,
    title: "Adapté au climat du Souss",
    text: "Lentilles avec filtre UV (sans remplacer les lunettes de soleil) et solutions d'entretien adaptées au vent chergui, au sable et à la chaleur.",
  },
  {
    icon: TreePalm,
    title: "Prêt pour la saison touristique",
    text: "Packs haute saison (journalières et entretien) pour répondre à la demande des 6,7 millions de nuitées annuelles et des surfeurs de Taghazout.",
  },
] as const;

const agadirFaqItems = [
  {
    question: "Quels sont vos délais de livraison à Agadir ?",
    answer:
      "Nous fonctionnons avec des jours d'expédition fixes depuis Casablanca. La livraison est assurée sous 24 à 48h après validation de votre commande. Nous vous communiquons le calendrier exact lors de votre premier contact.",
  },
  {
    question: "Proposez-vous des packs pour la haute saison ?",
    answer:
      "Oui. Nous préparons des packs dédiés (lentilles journalières et solutions d'entretien) avant l'été et les vacances européennes. Contactez-nous pour anticiper votre stock.",
  },
] as const;

export const Route = createFileRoute("/fournisseur-lentilles-agadir")({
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
  component: AgadirLandingPage,
});

export function AgadirLandingPage() {
  return (
    <main className="bg-background text-foreground">
      <section
        className="border-b border-border bg-surface-muted"
        aria-labelledby="agadir-hero-title"
      >
        <div className="mx-auto w-full max-w-[75rem] px-6 pt-20 pb-16 lg:py-24">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            <span>WordOptique · Agadir &amp; Souss-Massa</span>
          </p>

          <h1
            id="agadir-hero-title"
            className="mt-4 max-w-[800px] text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#0B3B6F] md:text-[42px]"
          >
            Grossiste en lentilles de contact à Agadir pour opticiens et pharmacies
          </h1>

          <p className="mt-6 max-w-[46rem] text-lg leading-[1.875rem] text-[#475467]">
            WordOptique approvisionne les professionnels de la santé visuelle d'Agadir et du
            Souss-Massa (Talborjt, Centre-ville, Hay Salam, Inezgane, Aït Melloul) en marques
            officielles (Alcon, CooperVision, Bausch + Lomb).
          </p>

          <div className="mt-9 flex flex-wrap items-start gap-3">
            <div className="flex flex-col items-start">
              <WhatsAppButton href={AGADIR_WHATSAPP_HREF}>
                Recevoir le catalogue pro à Agadir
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
        aria-labelledby="agadir-trust-title"
        data-reveal
      >
        <div className="mx-auto max-w-[50rem] text-center">
          <h2
            id="agadir-trust-title"
            className="text-[1.625rem] leading-[2.125rem] font-semibold text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
          >
            Pourquoi les professionnels d'Agadir nous font confiance
          </h2>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {agadirCards.map((card) => {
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
        aria-labelledby="agadir-contact-title"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[75rem] px-6">
          <div className="mx-auto max-w-[44rem] rounded-xl border border-[#E4E7EC] bg-white p-8 text-center sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
              REPRÉSENTANT LOCAL · AGADIR
            </p>
            <h2
              id="agadir-contact-title"
              className="mt-2 text-[1.625rem] leading-[2.125rem] font-semibold text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
            >
              Votre contact local à Agadir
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
                href="tel:+212658536361"
                className="inline-flex items-center gap-2 text-lg font-semibold text-[#0B3B6F] underline underline-offset-4 transition-colors hover:text-[#00A99D]"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span>06 58 53 63 61</span>
              </a>
            </div>

            <div className="mt-8 flex flex-col items-center">
              <WhatsAppButton href={AGADIR_WHATSAPP_HREF} className="h-14 px-7 text-base">
                Recevoir le catalogue pro à Agadir
              </WhatsAppButton>
              <WhatsAppMicroCopy className="mt-2.5 max-w-[24rem] text-center" />
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-16 lg:py-24"
        aria-labelledby="agadir-seo-title"
        data-reveal
      >
        <div className="mx-auto max-w-[50rem]">
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
            APPROVISIONNEMENT B2B · AGADIR &amp; SOUSS-MASSA
          </p>
          <h2
            id="agadir-seo-title"
            className="mt-2 text-[1.625rem] leading-[2.125rem] font-semibold text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
          >
            Votre partenaire d'approvisionnement à Agadir et dans le Souss-Massa
          </h2>
          <div className="mt-6 space-y-4 text-base leading-[1.75] text-[#475467]">
            <p>
              Que vous soyez situé à Talborjt, au centre-ville ou à Inezgane, la gestion de votre
              stock de lentilles doit s'adapter aux réalités locales. WordOptique accompagne les
              opticiens d'Agadir dans leur réassort de lentilles journalières et mensuelles, avec
              une attention particulière pour les visiteurs et les travailleurs exposés au soleil et
              au vent. Nous proposons des gammes adaptées au climat aride du Souss-Massa, incluant
              des lentilles avec filtre UV.
            </p>
            <p>
              Nous fournissons également les pharmacies de la région en produits d'entretien et
              solutions pour lentilles, conformément à la réglementation. En tant que distributeur
              officiel, nous vous garantissons un approvisionnement traçable, sans les ruptures de
              stock fréquentes en haute saison.
            </p>
          </div>
        </div>
      </section>

      <section
        className="border-t border-border bg-surface-muted px-6 py-16 lg:py-24"
        aria-labelledby="agadir-faq-title"
        data-reveal
      >
        <div className="mx-auto max-w-[800px]">
          <h2
            id="agadir-faq-title"
            className="text-center text-[1.625rem] leading-[2.125rem] font-semibold text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
          >
            Questions fréquentes à Agadir
          </h2>
          <AgadirFaqAccordion />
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
            <span>Vous n'êtes pas à Agadir ? Voir toutes nos villes desservies.</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

function AgadirFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setOpenIndex(null);
    }
  };

  return (
    <div className="mt-10 w-full" onKeyDown={handleKeyDown}>
      {agadirFaqItems.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `agadir-faq-trigger-${index + 1}`;
        const panelId = `agadir-faq-panel-${index + 1}`;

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

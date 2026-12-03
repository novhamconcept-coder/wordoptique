import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, ShieldCheck, TrendingDown, Truck } from "lucide-react";

import { BrandCard, CallButton, WhatsAppButton, WhatsAppMicroCopy } from "@/components/site-shell";
import { CITY_NAV_LINKS, type CityPageData } from "@/lib/city-pages";
import { BRANDS } from "@/lib/wordoptique-content";

const BENEFIT_ICONS = [Truck, ShieldCheck, TrendingDown] as const;

export function CityLandingPage({ data }: { data: CityPageData }) {
  const otherCities = CITY_NAV_LINKS.filter((item) => item.slug !== data.slug);

  return (
    <main className="bg-background text-foreground">
      <section
        className="border-b border-border bg-surface-muted"
        aria-labelledby="city-hero-title"
      >
        <div className="mx-auto w-full max-w-[75rem] px-6 pt-20 pb-16 lg:py-24">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            <span>
              WordOptique · Livraison B2B — {data.city} ({data.region})
            </span>
          </p>

          <h1
            id="city-hero-title"
            className="mt-4 max-w-[800px] text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#0B3B6F] md:text-[42px]"
          >
            {data.h1}
          </h1>

          <p className="mt-6 max-w-[44rem] text-lg leading-[1.875rem] font-medium text-foreground">
            {data.subtitle}
          </p>

          <p className="mt-4 max-w-[44rem] text-base leading-[1.625rem] text-[#475467]">
            {data.heroContext}
          </p>

          <div className="mt-9 flex flex-wrap items-start gap-3">
            <div className="flex flex-col items-start">
              <WhatsAppButton href={data.whatsappHref}>{data.ctaLabel}</WhatsAppButton>
              <WhatsAppMicroCopy className="mt-2 max-w-[22rem]" />
            </div>
            <CallButton />
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-16 lg:py-24"
        aria-labelledby="city-benefits-title"
        data-reveal
      >
        <div className="mx-auto max-w-[50rem] text-center">
          <h2
            id="city-benefits-title"
            className="text-[1.625rem] leading-[2.125rem] font-semibold text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
          >
            {data.benefitsHeading}
          </h2>
          <p className="mt-4 text-base leading-[1.625rem] text-[#475467]">{data.deliveryNote}</p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {data.benefits.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[index] ?? ShieldCheck;
            return (
              <li
                key={benefit.title}
                className="flex flex-col items-start rounded-xl border border-[#E4E7EC] bg-white p-6 sm:p-7"
              >
                <div className="flex size-12 items-center justify-center rounded-lg bg-accent-soft text-[#00A99D]">
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl leading-7 font-semibold text-[#0B3B6F]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-[#475467]">{benefit.description}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        className="border-y border-border bg-surface-muted py-16 lg:py-24"
        aria-labelledby="city-local-title"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[75rem] px-6">
          <div className="mx-auto max-w-[50rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
              APPROVISIONNEMENT LOCAL · {data.city.toUpperCase()}
            </p>
            <h2
              id="city-local-title"
              className="mt-2 text-[1.625rem] leading-[2.125rem] font-semibold text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
            >
              {data.localSectionTitle}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-[1.7] text-[#475467]">
              {data.localParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <h3 className="text-center text-lg font-semibold text-[#0B3B6F]">
              Marques officielles disponibles pour les opticiens à {data.city}
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {BRANDS.map((brand) => (
                <BrandCard key={brand.slug} brand={brand} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="bg-primary px-6 py-16 text-center text-primary-foreground lg:py-20"
        aria-labelledby="city-cta-title"
        data-reveal
      >
        <div className="mx-auto max-w-[50rem]">
          <h2
            id="city-cta-title"
            className="text-[1.625rem] leading-[2.125rem] font-semibold lg:text-[2rem] lg:leading-10"
          >
            Commandez vos lentilles professionnelles à {data.city}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.625rem] text-primary-foreground/90">
            Écrivez-nous directement sur WhatsApp pour recevoir le catalogue, vérifier une
            disponibilité en stock et profiter d'une livraison sous 48h à {data.city}.
          </p>

          <div className="mt-8 flex flex-wrap items-start justify-center gap-3">
            <div className="flex flex-col items-center">
              <WhatsAppButton href={data.whatsappHref}>{data.ctaLabel}</WhatsAppButton>
              <WhatsAppMicroCopy variant="dark" className="mt-2 max-w-[22rem] text-center" />
            </div>
            <CallButton />
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-12"
        aria-label="Autres zones de livraison"
      >
        <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-[#E4E7EC] bg-white p-6 sm:flex-row">
          <div>
            <p className="text-sm font-semibold text-[#0B3B6F]">
              Autres villes livrées par WordOptique
            </p>
            <p className="mt-1 text-sm text-[#475467]">
              Découvrez également nos pages dédiées aux professionnels de l'optique au Maroc.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {otherCities.map((cityPage) => (
              <Link
                key={cityPage.slug}
                to={cityPage.path}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3B6F] hover:underline"
              >
                <span>Opticiens à {cityPage.city}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ))}
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A99D] hover:underline"
            >
              <span>Contact</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

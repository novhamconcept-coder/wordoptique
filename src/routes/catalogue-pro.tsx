import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { BrandCard, CallButton, WhatsAppButton, WhatsAppMicroCopy } from "@/components/site-shell";
import { WHATSAPP_LINKS } from "@/lib/contact-links";
import { BRANDS } from "@/lib/wordoptique-content";

const pageTitle = "Catalogue professionnel de lentilles de contact | WordOptique";
const pageDescription =
  "Découvrez les marques de lentilles distribuées officiellement au Maroc. Demandez le catalogue professionnel et les prix réservés aux professionnels de santé visuelle.";

export const Route = createFileRoute("/catalogue-pro")({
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
  component: CatalogueProPage,
});

function CatalogueProPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="border-b border-border bg-surface-muted">
        <div className="mx-auto w-full max-w-[75rem] px-6 pt-20 pb-16 lg:py-24">
          <p className="text-sm leading-[1.375rem] font-semibold text-primary">
            WordOptique · Maroc
          </p>
          <h1 className="mt-3 max-w-[800px] text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] text-primary md:text-[42px]">
            Catalogue professionnel de lentilles de contact
          </h1>
          <p className="mt-6 max-w-[44rem] text-lg leading-[1.875rem] text-muted-foreground">
            Retrouvez les marques distribuées officiellement au Maroc. Le catalogue complet, les
            conditionnements et les prix sont communiqués aux professionnels sur WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap items-start gap-3">
            <div className="flex flex-col items-start">
              <WhatsAppButton href={WHATSAPP_LINKS.hero}>
                Recevoir le catalogue et les prix
              </WhatsAppButton>
              <WhatsAppMicroCopy className="mt-2 max-w-[20rem]" />
            </div>
            <CallButton />
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-16 lg:py-24"
        aria-labelledby="brands-title"
        data-reveal
      >
        <div className="mx-auto max-w-[50rem] text-center">
          <h2
            id="brands-title"
            className="text-[1.625rem] leading-[2.125rem] font-semibold lg:text-[2rem] lg:leading-10"
          >
            Marques distribuées officiellement
          </h2>
          <p className="mt-4 text-base leading-[1.625rem] text-muted-foreground">
            Disponibilités et références communiquées selon les stocks et les arrivages.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {BRANDS.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </section>

      <section
        className="border-y border-border bg-surface-muted"
        aria-labelledby="catalogue-info-title"
        data-reveal
      >
        <div className="mx-auto grid w-full max-w-[75rem] gap-8 px-6 py-16 md:grid-cols-[1fr_auto] md:items-center lg:py-20">
          <div>
            <h2 id="catalogue-info-title" className="text-2xl leading-8 font-semibold text-primary">
              Vous cherchez une référence précise ?
            </h2>
            <p className="mt-3 max-w-[42rem] text-base leading-[1.625rem] text-muted-foreground">
              Écrivez-nous pour connaître les disponibilités, les conditionnements et les prix
              professionnels. Les produits sont distribués avec une traçabilité de lot.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            Contacter WordOptique <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

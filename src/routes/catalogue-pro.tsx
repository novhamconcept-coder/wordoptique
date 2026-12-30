import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import { CallButton, WhatsAppButton, WhatsAppMicroCopy } from "@/components/site-shell";
import {
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
  type CatalogCategory,
  type CatalogProduct,
} from "@/lib/catalog-data";
import { WHATSAPP_LINKS } from "@/lib/contact-links";
import { fetchCatalogProducts, getSanityConfig } from "@/lib/sanity";
import { BRANDS } from "@/lib/wordoptique-content";

const pageTitle = "Catalogue professionnel B2B — Lentilles, entretien & diagnostic | WordOptique";
const pageDescription =
  "Consultez le catalogue B2B WordOptique réservé aux opticiens et optométristes : Energy Lens, Aqua Light HM & GP, Celestine, Aveo, Mark'ennovy, Oté, Speciality, Smartlens, Lenticon, Dreamcon. Tarifs sur WhatsApp.";

export type CatalogueSearch = {
  marque?: string;
};

export const Route = createFileRoute("/catalogue-pro")({
  validateSearch: (search: Record<string, unknown>): CatalogueSearch => {
    const raw = search["marque"];
    const marque = typeof raw === "string" && raw.trim() ? raw.trim() : undefined;
    return marque ? { marque } : {};
  },
  loader: async () => fetchCatalogProducts(),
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
  component: CatalogueProRoute,
});

function CatalogueProRoute() {
  const { marque } = Route.useSearch();
  const loaderData = Route.useLoaderData();
  const sanityConfig = getSanityConfig();

  const { data } = useQuery({
    queryKey: ["catalog-products", sanityConfig?.projectId ?? "local", sanityConfig?.dataset ?? ""],
    queryFn: () => fetchCatalogProducts(sanityConfig),
    placeholderData: loaderData,
    enabled: Boolean(sanityConfig),
    staleTime: 10_000,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  return (
    <CatalogueProPage initialBrandSlug={marque} products={data?.products ?? loaderData.products} />
  );
}

export function CatalogueProPage({
  initialBrandSlug,
  products = CATALOG_PRODUCTS,
}: {
  initialBrandSlug?: string | undefined;
  products?: readonly CatalogProduct[];
}) {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>("all");
  const [selectedBrandSlug, setSelectedBrandSlug] = useState<string | null>(
    initialBrandSlug ?? null,
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    setSelectedBrandSlug(initialBrandSlug ?? null);
  }, [initialBrandSlug]);

  const activeBrandLabel = useMemo(() => {
    if (!selectedBrandSlug) return null;
    const match = BRANDS.find((b) => b.slug === selectedBrandSlug);
    if (match) return match.name;
    const fromCatalog = products.find((p) => p.brandSlug === selectedBrandSlug);
    return fromCatalog?.brand ?? selectedBrandSlug;
  }, [selectedBrandSlug, products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      if (selectedBrandSlug && product.brandSlug !== selectedBrandSlug) {
        return false;
      }

      if (activeCategory === "exclusive" && !product.isExclusive) {
        return false;
      }

      if (
        activeCategory !== "all" &&
        activeCategory !== "exclusive" &&
        product.category !== activeCategory
      ) {
        return false;
      }

      if (!normalizedQuery) return true;

      const searchable = [
        product.name,
        product.brand,
        product.type,
        product.description ?? "",
        ...product.specs.map((spec) => `${spec.label} ${spec.value}`),
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(normalizedQuery);
    });
  }, [activeCategory, selectedBrandSlug, query, products]);

  const inStockCount = useMemo(
    () => products.filter((p) => p.availability === "stock").length,
    [products],
  );
  const customOrderCount = useMemo(
    () => products.filter((p) => p.availability === "sur-commande").length,
    [products],
  );

  const resetFilters = () => {
    setActiveCategory("all");
    setSelectedBrandSlug(null);
    setQuery("");
  };

  return (
    <main className="bg-background text-foreground">
      <section className="border-b border-border bg-surface-muted" aria-labelledby="catalog-title">
        <div className="mx-auto w-full max-w-[75rem] px-6 pt-20 pb-16 lg:py-24">
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#00A99D]">
            CATALOGUE PROFESSIONNEL · WORDOPTIQUE MAROC
          </p>
          <h1
            id="catalog-title"
            className="mt-3 max-w-[800px] text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#0B3B6F] md:text-[42px]"
          >
            Catalogue professionnel de lentilles, entretien et diagnostic
          </h1>
          <p className="mt-6 max-w-[46rem] text-lg leading-[1.7] text-[#475467]">
            Retrouvez l'ensemble de nos marques exclusives et partenaires réservées aux opticiens et
            optométristes. Les tarifs professionnels sont communiqués directement sur WhatsApp pour
            préserver vos marges en magasin.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00A99D]/25 bg-white px-4 py-1.5 font-medium text-[#0B3B6F]">
              <CheckCircle2 className="size-4 text-[#00A99D]" aria-hidden="true" />
              {inStockCount} références en stock (expédition 24–48h)
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E7EC] bg-white px-4 py-1.5 font-medium text-[#475467]">
              <CalendarClock className="size-4 text-[#0B3B6F]" aria-hidden="true" />
              {customOrderCount} gammes sur mesure (sur commande · délai 30 jours)
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-start gap-3">
            <div className="flex flex-col items-start">
              <WhatsAppButton href={WHATSAPP_LINKS.hero}>
                Recevoir la grille tarifaire pro
              </WhatsAppButton>
              <WhatsAppMicroCopy className="mt-2 max-w-[20rem]" />
            </div>
            <CallButton />
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[75rem] px-6 py-16 lg:py-20"
        aria-labelledby="catalog-products-title"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="catalog-products-title"
              className="text-[1.625rem] leading-[2.125rem] font-semibold tracking-tight text-[#0B3B6F] lg:text-[2rem] lg:leading-10"
            >
              Références et caractéristiques techniques
            </h2>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#475467]">
              Filtrez par catégorie ou recherchez une marque, un matériau ou un paramètre clinique.
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#475467]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher (ex : torique, Mylo, Oté)..."
              aria-label="Rechercher une référence du catalogue"
              className="h-11 w-full rounded-lg border border-[#E4E7EC] bg-white pr-4 pl-10 text-sm text-[#101828] placeholder:text-[#475467]/75 focus:border-[#0B3B6F] focus:outline-none"
            />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Catégories du catalogue"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category.id);
                  setSelectedBrandSlug(null);
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-[#0B3B6F] bg-[#0B3B6F] text-white"
                    : "border-[#E4E7EC] bg-white text-[#475467] hover:border-[#0B3B6F]/40 hover:text-[#0B3B6F]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {activeBrandLabel && (
          <div className="mt-5 flex items-center gap-2 text-sm text-[#475467]">
            <span>
              Filtre marque actif :{" "}
              <strong className="font-semibold text-[#0B3B6F]">{activeBrandLabel}</strong>
            </span>
            <button
              type="button"
              onClick={() => setSelectedBrandSlug(null)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#E4E7EC] bg-white px-2.5 py-0.5 text-xs font-medium text-[#475467] transition-colors hover:border-[#0B3B6F] hover:text-[#0B3B6F]"
            >
              <X className="size-3" aria-hidden="true" />
              Effacer
            </button>
          </div>
        )}

        <p className="mt-6 text-sm font-medium text-[#475467]" aria-live="polite">
          {filteredProducts.length} référence{filteredProducts.length > 1 ? "s" : ""} affichée
          {filteredProducts.length > 1 ? "s" : ""}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="mt-6 rounded-xl border border-[#E4E7EC] bg-white p-10 text-center">
            <p className="text-base font-semibold text-[#0B3B6F]">
              Aucune référence ne correspond à votre recherche.
            </p>
            <p className="mt-2 text-sm text-[#475467]">
              Réinitialisez les filtres ou contactez-nous directement sur WhatsApp pour une demande
              spécifique.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-[#0B3B6F] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#092f59]"
            >
              Afficher tout le catalogue
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section
        className="border-y border-border bg-surface-muted"
        aria-labelledby="catalogue-info-title"
        data-reveal
      >
        <div className="mx-auto grid w-full max-w-[75rem] gap-8 px-6 py-16 md:grid-cols-[1fr_auto] md:items-center lg:py-20">
          <div>
            <h2
              id="catalogue-info-title"
              className="text-2xl leading-8 font-semibold tracking-tight text-[#0B3B6F]"
            >
              Besoin d'une grille tarifaire complète ou d'un paramètre spécifique ?
            </h2>
            <p className="mt-3 max-w-[44rem] text-base leading-[1.65] text-[#475467]">
              Les gammes sur mesure (Mark'ennovy, Smartlens, Elipsys, Lenticon) sont livrées sur
              commande sous un délai de 30 jours. Toutes nos références en stock sont expédiées
              depuis notre dépôt de Fès sous 24 à 48h avec traçabilité complète des lots.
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

function CatalogProductCard({ product }: { product: CatalogProduct }) {
  const isCustomOrder = product.availability === "sur-commande";
  const isRemoteCdnImage = product.image.startsWith("http");

  return (
    <article
      className={`group flex h-full flex-col justify-between overflow-hidden rounded-xl border bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        product.isExclusive ? "border-[#00A99D] ring-1 ring-[#00A99D]/15" : "border-[#E4E7EC]"
      }`}
    >
      <div>
        <div
          className={`relative overflow-hidden border-b border-[#E4E7EC] ${
            isRemoteCdnImage ? "bg-white p-3" : "bg-[#F4F8FB]"
          }`}
        >
          <img
            src={product.image}
            alt={`${product.name} — ${product.type}`}
            loading="lazy"
            decoding="async"
            className={`aspect-[4/3] w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              isRemoteCdnImage ? "object-contain" : "object-cover"
            }`}
          />
          <div className="absolute top-3 right-3 flex flex-wrap justify-end gap-1.5">
            {product.isExclusive && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#00A99D]/30 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#00A99D] shadow-xs backdrop-blur-xs">
                <Sparkles className="size-3" aria-hidden="true" />
                Exclusif
              </span>
            )}
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-xs backdrop-blur-xs ${
                isCustomOrder
                  ? "border border-[#0B3B6F]/20 bg-white/95 text-[#0B3B6F]"
                  : "border border-[#00A99D]/25 bg-white/95 text-[#0B3B6F]"
              }`}
            >
              {isCustomOrder ? "Sur commande · 30 jours" : "En stock"}
            </span>
          </div>
        </div>

        <div className="p-6 pb-0">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#475467]">
            {product.brand !== product.name
              ? product.brand
              : product.isExclusive
                ? "WordOptique"
                : "Marque partenaire"}
          </span>

          <h3 className="mt-1.5 text-xl leading-7 font-semibold tracking-tight text-[#0B3B6F]">
            {product.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#00A99D]">{product.type}</p>

          {product.description && (
            <p className="mt-3 text-[14px] leading-[1.6] text-[#475467]">{product.description}</p>
          )}

          <dl className="mt-4 space-y-2 border-t border-[#E4E7EC] pt-4 text-[13px] leading-[1.5]">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-0.5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#475467]/80">
                  {spec.label}
                </dt>
                <dd className="font-medium text-[#101828]">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="p-6 pt-5">
        <div className="border-t border-[#E4E7EC] pt-4">
          <a
            href={product.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#1ebe5d] hover:shadow-md"
          >
            <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
            Demander le tarif pro
          </a>
        </div>
      </div>
    </article>
  );
}

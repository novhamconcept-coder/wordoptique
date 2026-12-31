"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  Check,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";

import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from "@/lib/contact-links";
import {
  ENERGY_COLOR_COLLECTIONS,
  ENERGY_COLOR_GENERAL_WHATSAPP_HREF,
  ENERGY_COLOR_SHADES,
  ENERGY_COLOR_SPECS,
  buildEnergyColorOrderWhatsAppHref,
  type EnergyColorCollectionId,
  type EnergyColorCorrection,
  type EnergyColorShade,
} from "@/lib/energy-color-data";

type CorrectionFilter = "all" | EnergyColorCorrection;

export function EnergyColorClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const [activeCollection, setActiveCollection] = useState<EnergyColorCollectionId>("all");
  const [correctionFilter, setCorrectionFilter] = useState<CorrectionFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuantities, setSelectedQuantities] = useState<Record<string, number>>({});

  const withCorrectionCount = useMemo(
    () => ENERGY_COLOR_SHADES.filter((s) => s.correction === "avec").length,
    [],
  );
  const withoutCorrectionCount = useMemo(
    () => ENERGY_COLOR_SHADES.filter((s) => s.correction === "sans").length,
    [],
  );

  const filteredShades = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ENERGY_COLOR_SHADES.filter((shade) => {
      if (activeCollection !== "all" && shade.collection !== activeCollection) {
        return false;
      }
      if (correctionFilter !== "all" && shade.correction !== correctionFilter) {
        return false;
      }
      if (!q) return true;
      return (
        shade.name.toLowerCase().includes(q) || shade.collectionLabel.toLowerCase().includes(q)
      );
    });
  }, [activeCollection, correctionFilter, searchQuery]);

  const selectedEntries = useMemo(() => {
    const entries: { shade: EnergyColorShade; quantity: number }[] = [];
    for (const shade of ENERGY_COLOR_SHADES) {
      const qty = selectedQuantities[shade.slug] ?? 0;
      if (qty > 0) {
        entries.push({ shade, quantity: qty });
      }
    }
    return entries;
  }, [selectedQuantities]);

  const totalBoxes = useMemo(
    () => selectedEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [selectedEntries],
  );

  const orderWhatsAppHref = useMemo(
    () => buildEnergyColorOrderWhatsAppHref(selectedEntries),
    [selectedEntries],
  );

  const toggleShade = (slug: string) => {
    setSelectedQuantities((prev) => {
      const current = prev[slug] ?? 0;
      if (current > 0) {
        const next = { ...prev };
        delete next[slug];
        return next;
      }
      return { ...prev, [slug]: 1 };
    });
  };

  const updateQuantity = (slug: string, delta: number) => {
    setSelectedQuantities((prev) => {
      const nextQty = (prev[slug] ?? 0) + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[slug];
        return next;
      }
      return { ...prev, [slug]: Math.min(99, nextQty) };
    });
  };

  const clearSelection = () => setSelectedQuantities({});

  // Hero & specs GSAP choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-ec-hero-line]");
      if (heroLines.length > 0) {
        gsap.from(heroLines, {
          yPercent: 100,
          opacity: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: "expo.out",
          clearProps: "transform",
        });
      }

      const heroFades = gsap.utils.toArray<HTMLElement>("[data-ec-hero-fade]");
      if (heroFades.length > 0) {
        gsap.from(heroFades, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      if (boxRef.current) {
        gsap.from(boxRef.current, {
          y: 36,
          scale: 0.95,
          opacity: 0,
          duration: 1.1,
          delay: 0.22,
          ease: "power3.out",
          clearProps: "transform",
        });

        if (heroRef.current) {
          gsap.to(boxRef.current, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }

      if (gridRef.current) {
        gsap.from(gridRef.current.querySelectorAll("[data-shade-card]"), {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.035,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const hasSelection = selectedEntries.length > 0;

  // Animate floating quick-order bar in when selection becomes non-empty
  useEffect(() => {
    if (!barRef.current || !hasSelection) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", clearProps: "transform" },
      );
    }, barRef);

    return () => ctx.revert();
  }, [hasSelection]);

  return (
    <div ref={rootRef} className="bg-[#FAF9F6] text-[#0F172A]">
      <main id="top" className="relative overflow-x-clip">
        {/* 1. LUXURY DARK BLACK & CHAMPAGNE-GOLD HERO */}
        <section
          ref={heroRef}
          aria-labelledby="energy-color-title"
          className="relative overflow-hidden bg-[#0B0C10] text-white"
        >
          {/* Atmospheric editorial eyes background + warm champagne gold radial glow */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <img
              src="/energy-color/hero-eyes.jpg"
              alt=""
              className="h-full w-full object-cover object-center opacity-[0.16] mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C10] via-[#0B0C10]/90 to-[#0B0C10]/70" />
            <div className="absolute -top-24 right-[8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(212,175,106,0.22)_0%,rgba(212,175,106,0.04)_48%,transparent_72%)]" />
          </div>

          <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 px-6 pt-16 pb-20 lg:grid-cols-[1.12fr_0.88fr] lg:pt-20 lg:pb-24">
            {/* Left Copy */}
            <div>
              <div
                data-ec-hero-fade
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/35 bg-[#D4AF6A]/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C988]"
              >
                <Sparkles className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>MARQUE EXCLUSIVE WORDOPTIQUE</span>
              </div>

              <h1
                id="energy-color-title"
                className="font-display mt-6 text-[38px] leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-[50px] lg:text-[58px]"
              >
                <span className="block overflow-hidden pb-1">
                  <span data-ec-hero-line className="block will-change-transform">
                    Energy Lens Color
                  </span>
                </span>{" "}
                <span className="block overflow-hidden pb-1">
                  <span data-ec-hero-line className="block text-[#E2C281] will-change-transform">
                    24 teintes d&apos;exception.
                  </span>
                </span>
              </h1>

              <p
                data-ec-hero-fade
                className="mt-6 max-w-[33rem] text-[16.5px] leading-[1.7] text-slate-300"
              >
                Lentilles souples colorées trimestrielles réparties en 3 collections —{" "}
                <strong className="font-semibold text-white">Color Blends</strong>,{" "}
                <strong className="font-semibold text-white">Dimensions</strong> et{" "}
                <strong className="font-semibold text-white">Colors</strong>. Sélectionnez vos
                teintes et envoyez directement votre pré-commande B2B sur WhatsApp.
              </p>

              {/* Spec badges */}
              <div data-ec-hero-fade className="mt-7 flex flex-wrap gap-2.5 text-xs">
                <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-slate-200">
                  24 teintes officielles
                </span>
                <span className="rounded-full border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 px-3.5 py-1.5 font-medium text-[#F0D395]">
                  {withCorrectionCount} avec correction (-0,50 à -10,00 D.)
                </span>
                <span className="rounded-full border border-[#E5A9B4]/40 bg-[#E5A9B4]/10 px-3.5 py-1.5 font-medium text-[#F6CBD3]">
                  {withoutCorrectionCount} sans correction (Plan)
                </span>
              </div>

              {/* Hero CTAs */}
              <div data-ec-hero-fade className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#nuancier"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#E2C281] px-7 text-[15px] font-semibold text-[#0B0C10] transition-colors duration-200 hover:bg-[#efd49b]"
                >
                  <span>Explorer les 24 teintes</span>
                  <ArrowDown className="size-4" strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href={ENERGY_COLOR_GENERAL_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#10B981] px-6 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#059669]"
                >
                  <MessageCircle
                    className="size-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Tarifs pro WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Editorial Model Wearing Energy Color Lenses + Legend Card */}
            <div className="relative flex flex-col items-center">
              <div ref={boxRef} className="relative w-full max-w-[430px] will-change-transform">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-[32px] bg-[#D4AF6A]/18 blur-3xl"
                />
                <div className="relative overflow-hidden rounded-[24px] border border-[#D4AF6A]/35 bg-[#14161D] shadow-[0_28px_65px_rgba(0,0,0,0.6)]">
                  <img
                    src="/energy-color/hero-model.jpg"
                    alt="Modèle portant les lentilles colorées Energy Lens Color par WordOptique"
                    loading="eager"
                    decoding="async"
                    className="aspect-square w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0C10]/80 via-[#0B0C10]/25 to-transparent"
                  />
                </div>
              </div>

              {/* Brochure Ring Legend Card cleanly overlapping bottom edge */}
              <div
                data-ec-hero-fade
                className="relative z-20 -mt-7 grid w-full max-w-[390px] grid-cols-1 gap-3 rounded-2xl border border-white/15 bg-[#12141B]/92 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-md sm:grid-cols-2"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="size-6 shrink-0 rounded-full bg-gradient-to-br from-[#F2D58C] via-[#D4AF6A] to-[#9E7226] ring-2 ring-[#D4AF6A]/30"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">Avec correction</p>
                    <p className="text-[11px] text-slate-300">-0,50 à -10,00 D. uniquement</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="size-6 shrink-0 rounded-full bg-gradient-to-br from-[#F3C5CE] via-[#DE97A6] to-[#B66A7A] ring-2 ring-[#E5A9B4]/30"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">Sans correction</p>
                    <p className="text-[11px] text-slate-300">Plan (0,00 D.) uniquement</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CLEAN LIGHT INTERACTIVE SHADE GALLERY & B2B QUICK-ORDER BUILDER */}
        <section
          id="nuancier"
          aria-labelledby="nuancier-title"
          className="scroll-mt-20 mx-auto w-full max-w-[1200px] px-6 py-16 lg:py-24"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[38rem]">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
                NUANCIER OFFICIEL · 24 TEINTES
              </p>
              <h2
                id="nuancier-title"
                className="font-display mt-2.5 text-[28px] leading-[1.15] font-bold tracking-[-0.025em] text-[#264065] lg:text-[38px]"
              >
                Composez votre sélection de teintes
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#64748B]">
                Cliquez sur les teintes souhaitées pour préparer votre demande de réassort et
                l&apos;envoyer en un clic sur WhatsApp.
              </p>
            </div>

            {/* Search input */}
            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher (ex : Emerald, Crystal)..."
                aria-label="Rechercher une teinte Energy Lens Color"
                className="h-11 w-full rounded-full border border-slate-200 bg-white pr-4 pl-10 text-sm text-[#0F172A] placeholder:text-[#64748B]/75 focus:border-[#264065] focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Controls Bar */}
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            {/* Collection Tabs */}
            <div
              role="tablist"
              aria-label="Collections Energy Lens Color"
              className="flex flex-wrap gap-2"
            >
              {ENERGY_COLOR_COLLECTIONS.map((col) => {
                const isActive = activeCollection === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCollection(col.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? "bg-[#264065] text-white"
                        : "bg-[#FAF9F6] text-[#64748B] hover:bg-slate-100 hover:text-[#264065]"
                    }`}
                  >
                    {col.label} ({col.count})
                  </button>
                );
              })}
            </div>

            {/* Correction Filter Pills */}
            <div
              role="group"
              aria-label="Filtrer par correction"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={correctionFilter === "all"}
                onClick={() => setCorrectionFilter("all")}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  correctionFilter === "all"
                    ? "border-[#264065] bg-[#264065]/10 text-[#264065]"
                    : "border-slate-200 bg-white text-[#64748B] hover:border-slate-300"
                }`}
              >
                Toutes
              </button>
              <button
                type="button"
                aria-pressed={correctionFilter === "avec"}
                onClick={() => setCorrectionFilter("avec")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  correctionFilter === "avec"
                    ? "border-[#C89B3C] bg-[#FBF6EA] text-[#8A6417]"
                    : "border-slate-200 bg-white text-[#64748B] hover:border-[#C89B3C]/60"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full bg-gradient-to-br from-[#F2D58C] to-[#B58228]"
                />
                Avec correction ({withCorrectionCount})
              </button>
              <button
                type="button"
                aria-pressed={correctionFilter === "sans"}
                onClick={() => setCorrectionFilter("sans")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  correctionFilter === "sans"
                    ? "border-[#D98C9B] bg-[#FDF2F4] text-[#9E4A5B]"
                    : "border-slate-200 bg-white text-[#64748B] hover:border-[#D98C9B]/60"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full bg-gradient-to-br from-[#F3C5CE] to-[#C87D8C]"
                />
                Sans correction ({withoutCorrectionCount})
              </button>
            </div>
          </div>

          <p className="mt-5 text-sm font-medium text-[#64748B]" aria-live="polite">
            {filteredShades.length} teinte{filteredShades.length > 1 ? "s" : ""} affichée
            {filteredShades.length > 1 ? "s" : ""}
            {selectedEntries.length > 0 && (
              <span className="ml-2 font-semibold text-[#10B981]">
                · {selectedEntries.length} teinte{selectedEntries.length > 1 ? "s" : ""} dans votre
                sélection ({totalBoxes} boîte{totalBoxes > 1 ? "s" : ""})
              </span>
            )}
          </p>

          {/* Shade Cards Grid */}
          {filteredShades.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-semibold text-[#264065]">
                Aucune teinte ne correspond à votre filtre.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCollection("all");
                  setCorrectionFilter("all");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-[#264065] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#10B981]"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div
              ref={gridRef}
              className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            >
              {filteredShades.map((shade) => {
                const qty = selectedQuantities[shade.slug] ?? 0;
                const isSelected = qty > 0;
                const isWithCorrection = shade.correction === "avec";

                return (
                  <article
                    key={shade.slug}
                    data-shade-card
                    className={`group flex flex-col items-center justify-between rounded-2xl border bg-white p-4 text-center transition-all duration-300 ${
                      isSelected
                        ? "border-[#10B981] ring-2 ring-[#10B981]/20"
                        : "border-slate-200 hover:-translate-y-0.5 hover:border-[#264065]/40"
                    }`}
                  >
                    <div className="flex w-full flex-col items-center">
                      {/* Circular Eye Swatch wrapped in crisp Gold or Rose metallic ring */}
                      <div
                        className={`relative rounded-full p-[3.5px] transition-transform duration-300 group-hover:scale-[1.04] ${
                          isWithCorrection
                            ? "bg-gradient-to-br from-[#F4D993] via-[#C89B3C] to-[#9A6F22]"
                            : "bg-gradient-to-br from-[#F5CBD3] via-[#DF9AA8] to-[#BE7282]"
                        }`}
                      >
                        <div className="overflow-hidden rounded-full bg-white p-[2px]">
                          <img
                            src={shade.image}
                            alt={`Teinte Energy Lens Color ${shade.name} (${shade.collectionLabel})`}
                            loading="lazy"
                            decoding="async"
                            className="size-24 rounded-full object-cover sm:size-28"
                          />
                        </div>
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute -right-0.5 -bottom-0.5 flex size-6 items-center justify-center rounded-full border-2 border-white bg-[#10B981] text-white"
                          >
                            <Check className="size-3.5" strokeWidth={2.5} />
                          </span>
                        )}
                      </div>

                      <p className="mt-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                        {shade.collectionLabel}
                      </p>
                      <h3 className="font-display mt-0.5 text-[16px] leading-snug font-bold text-[#264065]">
                        {shade.name}
                      </h3>

                      <span
                        className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isWithCorrection
                            ? "bg-[#FBF6EA] text-[#8A6417]"
                            : "bg-[#FDF2F4] text-[#9E4A5B]"
                        }`}
                      >
                        {isWithCorrection ? "Avec correction" : "Sans correction"}
                      </span>
                    </div>

                    {/* Quick-Order Toggle / Stepper */}
                    <div className="mt-4 w-full border-t border-slate-100 pt-3">
                      {isSelected ? (
                        <div className="flex items-center justify-between gap-1 rounded-full border border-[#10B981]/35 bg-[#ECFDF5] px-1.5 py-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(shade.slug, -1)}
                            aria-label={`Retirer une boîte de ${shade.name}`}
                            className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-white text-[#264065] transition-colors hover:bg-slate-100"
                          >
                            <Minus className="size-3.5" aria-hidden="true" />
                          </button>
                          <span className="font-mono text-xs font-bold text-[#059669]">
                            {qty} {qty > 1 ? "boîtes" : "boîte"}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(shade.slug, 1)}
                            aria-label={`Ajouter une boîte de ${shade.name}`}
                            className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-[#10B981] text-white transition-colors hover:bg-[#059669]"
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleShade(shade.slug)}
                          className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-[#FAF9F6] text-xs font-semibold text-[#264065] transition-colors hover:border-[#10B981] hover:bg-[#10B981] hover:text-white"
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                          <span>Ajouter</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. TECHNICAL SPECIFICATIONS & FULL CATALOG LINK */}
        <section
          aria-labelledby="energy-specs-title"
          className="border-t border-slate-200 bg-white py-16 lg:py-20"
        >
          <div className="mx-auto w-full max-w-[1200px] px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
                  FICHE TECHNIQUE · OPTICIENS
                </p>
                <h2
                  id="energy-specs-title"
                  className="font-display mt-2 text-[26px] leading-tight font-bold tracking-[-0.02em] text-[#264065] lg:text-[32px]"
                >
                  Paramètres cliniques Energy Lens Color
                </h2>
              </div>
              <Link
                href="/catalogue-pro"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#264065] transition-colors hover:text-[#10B981]"
              >
                <span>Voir tout le catalogue pro (32 références)</span>
                <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ENERGY_COLOR_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-6"
                >
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                    {spec.label}
                  </dt>
                  <dd className="font-display mt-2 text-lg font-bold text-[#264065]">
                    {spec.value}
                  </dd>
                  <p className="mt-1.5 text-xs leading-5 text-[#64748B]">{spec.note}</p>
                </div>
              ))}
            </dl>

            {/* Bottom Direct B2B Bar */}
            <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#264065] p-8 text-white sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Besoin d&apos;un assortiment découverte pour votre vitrine ?
                </h3>
                <p className="mt-1.5 text-sm text-slate-200">
                  Contactez Imad pour recevoir les conditions professionnelles et les remises par
                  palier.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={ENERGY_COLOR_GENERAL_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#10B981] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#059669]"
                >
                  <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Demander sur WhatsApp</span>
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>{CONTACT_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FLOATING MULTI-SHADE B2B QUICK-ORDER BAR (GSAP SLIDE-UP) */}
      {selectedEntries.length > 0 && (
        <div
          ref={barRef}
          role="region"
          aria-label="Sélection rapide Energy Lens Color"
          className="fixed right-0 bottom-0 left-0 z-50 border-t border-white/15 bg-[#0F172A]/95 px-4 py-3.5 text-white shadow-[0_-12px_36px_rgba(15,23,42,0.3)] backdrop-blur-md"
        >
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="size-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                <p className="text-sm font-semibold text-white">
                  {selectedEntries.length} teinte{selectedEntries.length > 1 ? "s" : ""}{" "}
                  sélectionnée
                  {selectedEntries.length > 1 ? "s" : ""} · {totalBoxes} boîte
                  {totalBoxes > 1 ? "s" : ""}
                </p>
                <button
                  type="button"
                  onClick={clearSelection}
                  className="ml-2 inline-flex cursor-pointer items-center gap-1 text-xs text-slate-400 transition-colors hover:text-white"
                >
                  <Trash2 className="size-3" aria-hidden="true" />
                  <span>Vider</span>
                </button>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedEntries.map(({ shade, quantity }) => (
                  <span
                    key={shade.slug}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-xs text-slate-100"
                  >
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${
                        shade.correction === "avec" ? "bg-[#E2C281]" : "bg-[#E5A9B4]"
                      }`}
                    />
                    <span>
                      {shade.name} ×{quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleShade(shade.slug)}
                      aria-label={`Retirer ${shade.name}`}
                      className="cursor-pointer text-slate-300 hover:text-white"
                    >
                      <X className="size-3" aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <a
              href={orderWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#10B981] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#059669]"
            >
              <MessageCircle className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Commander cette sélection sur WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

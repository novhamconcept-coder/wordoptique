"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Layers,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Truck,
  Warehouse,
} from "lucide-react";

import { FaqAccordion } from "@/components/faq-accordion";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  WHATSAPP_LINKS,
  WHATSAPP_MICRO_COPY,
} from "@/lib/contact-links";
import { EXCLUSIVE_BRANDS, PARTNER_BRANDS } from "@/lib/wordoptique-content";

const HERO_MEDICAL_SUPPLIES_IMAGE = "/hero-distribution.png";
const QUALITY_TRACEABILITY_IMAGE = "/produit.png";
const FOUNDER_PORTRAIT_IMAGE = "/imad.png";
const HERO_WHATSAPP_URL =
  "https://wa.me/212679613653?text=Bonjour,%20je%20suis%20professionnel%20de%20l'optique.%20Je%20souhaite%20recevoir%20le%20catalogue%20et%20les%20tarifs.";

const ORDER_STEPS = [
  {
    index: "01",
    icon: MessageCircle,
    title: "Écrivez-nous sur WhatsApp",
    description:
      "Indiquez les références recherchées, les paramètres et votre ville de livraison au Maroc.",
    meta: "Réponse sous 24h ouvrées",
  },
  {
    index: "02",
    icon: Layers,
    title: "Recevez le catalogue et les tarifs",
    description:
      "Accédez à la grille professionnelle complète, aux conditionnements disponibles et aux remises par palier.",
    meta: "Grille B2B réservée aux opticiens",
  },
  {
    index: "03",
    icon: Truck,
    title: "Commandez et recevez sous 24–48h",
    description:
      "Expédition directe depuis notre dépôt réel à Fès avec numéro de lot et conformité vérifiés.",
    meta: "24–48h Casa/Rabat · 48–72h national",
  },
] as const;

const DISPATCH_CORRIDORS = [
  { city: "Fès", role: "Dépôt central", delay: "Stock réel" },
  { city: "Casablanca & Rabat", role: "Axe prioritaire", delay: "24–48h" },
  { city: "Marrakech, Agadir & Nord", role: "Réseau national", delay: "48–72h" },
] as const;

const PRICING_TIERS = [
  {
    tier: "Palier 01",
    volume: "Dès 10 boîtes",
    detail: "Remises immédiates sur vos réassorts courants en magasin.",
  },
  {
    tier: "Palier 02",
    volume: "Réassort cabinet",
    detail: "Mixage libre des sphères, toriques et solutions d'entretien.",
  },
  {
    tier: "Palier 03",
    volume: "Conditions grossistes",
    detail: "Grille dédiée pour volumes récurrents et comptes multi-magasins.",
  },
] as const;

const BRAND_WORDMARK_STYLES: Record<string, string> = {
  "energy-lens": "tracking-[-0.03em] font-bold uppercase",
  "energy-lens-color": "tracking-[0.04em] font-semibold uppercase",
  "aqua-light": "tracking-[-0.02em] font-semibold",
  celestine: "tracking-[0.18em] font-medium uppercase",
  ote: "tracking-[0.12em] font-bold uppercase",
  aveo: "tracking-[0.22em] font-semibold uppercase",
  markennovy: "tracking-[-0.03em] font-semibold lowercase",
  hera: "tracking-[0.24em] font-semibold uppercase",
  speciality: "tracking-[-0.01em] font-semibold",
  lenticon: "tracking-[0.08em] font-bold uppercase",
  dreamcon: "tracking-[0.06em] font-semibold uppercase",
};

export function HomeLandingClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroParallaxRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const bentoRef = useRef<HTMLElement>(null);
  const brandsRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLElement>(null);
  const trustRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const stickyBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // Sticky bottom CTA bar (mobile): hidden while in Hero, slides in after scrolling past Hero
      if (stickyBarRef.current && heroRef.current) {
        if (prefersReducedMotion) {
          gsap.set(stickyBarRef.current, { yPercent: 0, autoAlpha: 1 });
        } else {
          gsap.set(stickyBarRef.current, { yPercent: 115, autoAlpha: 0 });
          ScrollTrigger.create({
            trigger: heroRef.current,
            start: "bottom top+=80",
            onEnter: () => {
              gsap.to(stickyBarRef.current, {
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.5,
                ease: "power3.out",
                overwrite: "auto",
              });
            },
            onLeaveBack: () => {
              gsap.to(stickyBarRef.current, {
                yPercent: 115,
                autoAlpha: 0,
                duration: 0.35,
                ease: "power3.out",
                overwrite: "auto",
              });
            },
          });
        }
      }

      if (prefersReducedMotion) {
        return;
      }

      // 1. Hero masked line-by-line heading reveal (translateY 100% -> 0%)
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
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

      const heroFades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]");
      if (heroFades.length > 0) {
        gsap.from(heroFades, {
          y: 28,
          opacity: 0,
          duration: 0.95,
          stagger: 0.1,
          delay: 0.22,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // 2. Hero subtle optical background parallax
      if (heroParallaxRef.current && heroRef.current) {
        gsap.to(heroParallaxRef.current, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 3. Animated Stats Counters on scroll
      if (statsRef.current) {
        const counterNodes = statsRef.current.querySelectorAll<HTMLElement>("[data-counter]");
        counterNodes.forEach((node) => {
          const target = Number(node.dataset["counter"] ?? "0");
          if (!Number.isFinite(target)) return;
          const counterState = { value: 0 };

          gsap.fromTo(
            counterState,
            { value: 0 },
            {
              value: target,
              duration: 1.8,
              ease: "expo.out",
              snap: { value: 1 },
              scrollTrigger: {
                trigger: statsRef.current,
                start: "top 88%",
                once: true,
              },
              onUpdate: () => {
                node.textContent = String(Math.round(counterState.value));
              },
            },
          );
        });

        gsap.from(statsRef.current.querySelectorAll("[data-stat-cell]"), {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 88%",
            once: true,
          },
        });
      }

      // 4. Bento Grid asymmetrical reveal + Box 3 animated 0 -> 20 counter
      if (bentoRef.current) {
        const bentoItems = bentoRef.current.querySelectorAll<HTMLElement>("[data-bento-item]");
        bentoItems.forEach((element, idx) => {
          gsap.from(element, {
            y: 40,
            opacity: 0,
            duration: 1,
            delay: idx * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              once: true,
            },
          });
        });

        const bentoCounter = bentoRef.current.querySelector<HTMLElement>("[data-bento-counter]");
        if (bentoCounter) {
          const target = Number(bentoCounter.dataset["bentoCounter"] ?? "20");
          const state = { value: 0 };
          gsap.fromTo(
            state,
            { value: 0 },
            {
              value: target,
              duration: 1.8,
              ease: "expo.out",
              snap: { value: 1 },
              scrollTrigger: {
                trigger: bentoCounter,
                start: "top 85%",
                once: true,
              },
              onUpdate: () => {
                bentoCounter.textContent = String(Math.round(state.value));
              },
            },
          );
        }
      }

      // 5. Brand Showcase staggered reveal
      if (brandsRef.current) {
        gsap.from(brandsRef.current.querySelectorAll("[data-brand-cell]"), {
          y: 32,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: brandsRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }

      // 6. How to Order staggered cascade
      if (stepsRef.current) {
        gsap.from(stepsRef.current.querySelectorAll("[data-step-item]"), {
          y: 50,
          opacity: 0,
          duration: 1.05,
          stagger: 0.15,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: stepsRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }

      // 7. Testimonial & FAQ reveals
      [trustRef.current, faqRef.current].forEach((section) => {
        if (!section) return;
        gsap.from(section.querySelectorAll("[data-section-reveal]"), {
          y: 48,
          opacity: 0,
          duration: 1.1,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="bg-[#FAFAFA] text-[#0F172A]">
      <main id="top" className="relative overflow-x-clip">
        {/* 1. HERO SECTION */}
        <section
          ref={heroRef}
          id="hero-section"
          aria-labelledby="hero-title"
          className="relative overflow-hidden bg-[#FAFAFA]"
        >
          {/* Parallax Optical Refraction Backdrop */}
          <div
            ref={heroParallaxRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-0 will-change-transform"
          >
            <div className="bg-optical-grid absolute inset-0 opacity-80" />
            <div className="absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.09)_0%,rgba(15,23,42,0.03)_42%,transparent_72%)]" />
            <svg
              viewBox="0 0 900 900"
              fill="none"
              className="absolute -top-24 right-[-140px] h-[760px] w-[760px] text-[#0F172A]/[0.06]"
            >
              <circle cx="450" cy="450" r="140" stroke="currentColor" strokeWidth="1" />
              <circle
                cx="450"
                cy="450"
                r="230"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle cx="450" cy="450" r="320" stroke="currentColor" strokeWidth="1" />
              <circle
                cx="450"
                cy="450"
                r="410"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="2 8"
              />
              <line x1="450" y1="20" x2="450" y2="880" stroke="currentColor" strokeWidth="1" />
              <line x1="20" y1="450" x2="880" y2="450" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>

          <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-12 px-6 pt-16 pb-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-24 lg:pb-28">
            <div className="max-w-[640px]">
              {/* Precision Medical Eyebrow */}
              <div
                data-hero-fade
                className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-[13px] font-medium tracking-[0.01em] text-[#0F172A]"
              >
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#10B981]" />
                </span>
                <span>Stock réel à Fès · Expédition sous 24h au Maroc</span>
              </div>

              {/* Masked Line-by-Line GSAP Heading */}
              <h1
                id="hero-title"
                className="font-display text-[38px] leading-[1.06] font-bold tracking-[-0.03em] text-[#0F172A] sm:text-[48px] lg:text-[58px]"
              >
                <span className="block overflow-hidden pb-1">
                  <span data-hero-line className="block will-change-transform">
                    Distributeur B2B
                  </span>
                </span>{" "}
                <span className="block overflow-hidden pb-1">
                  <span data-hero-line className="block will-change-transform">
                    de lentilles de contact
                  </span>
                </span>{" "}
                <span className="block overflow-hidden pb-1">
                  <span data-hero-line className="block text-[#64748B] will-change-transform">
                    au Maroc
                  </span>
                </span>
              </h1>

              <p
                data-hero-fade
                className="mt-7 max-w-[34rem] text-[18px] leading-[1.7] text-[#64748B]"
              >
                Marques officielles, stock réel à Fès, traçabilité réglementaire.
              </p>

              {/* Primary Emerald CTA + Secondary Call Action */}
              <div data-hero-fade className="mt-10 flex flex-wrap items-start gap-3.5">
                <div className="flex flex-col items-start">
                  <a
                    href={HERO_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-lg bg-[#10B981] px-7 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#059669]"
                  >
                    <MessageCircle
                      className="size-[18px] shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Recevoir le catalogue et les tarifs</span>
                  </a>
                  <p className="mt-2.5 max-w-[24rem] text-xs leading-5 text-[#64748B]">
                    {WHATSAPP_MICRO_COPY}
                  </p>
                </div>

                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 text-[15px] font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#0F172A]"
                >
                  <Phone
                    className="size-4 shrink-0 text-[#64748B]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{CONTACT_PHONE_DISPLAY}</span>
                </a>
              </div>

              {/* Technical Spec Strip */}
              <ul
                data-hero-fade
                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-slate-200 pt-6 text-[13px] font-medium text-[#64748B]"
              >
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-[#10B981]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Réservé aux opticiens &amp; optométristes</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-[#10B981]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Dispositifs médicaux CE tracés</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-[#10B981]" strokeWidth={1.75} aria-hidden="true" />
                  <span>11 marques en distribution officielle</span>
                </li>
              </ul>
            </div>

            {/* Right Architectural Visual Frame */}
            <div data-hero-fade className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2">
                <div className="relative overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={HERO_MEDICAL_SUPPLIES_IMAGE}
                    alt="Stock de boîtes de lentilles de contact et blisters stériles WordOptique"
                    loading="eager"
                    decoding="async"
                    className="h-[340px] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03] sm:h-[440px] lg:h-[520px]"
                  />

                  {/* Minimalist Precision Spec Bar inside frame */}
                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 rounded-lg border border-white/25 bg-[#0F172A]/85 px-4 py-3 text-white backdrop-blur-md">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#10B981]">
                        DÉPÔT CENTRAL · FÈS
                      </p>
                      <p className="mt-0.5 truncate text-xs font-medium text-slate-200">
                        Contrôle lot, péremption &amp; marquage CE à réception
                      </p>
                    </div>
                    <Link
                      href="/catalogue-pro"
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-md border border-white/15 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      <span>Catalogue</span>
                      <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ANIMATED STATS BAR */}
        <section
          ref={statsRef}
          aria-label="Chiffres clés WordOptique"
          className="border-y border-slate-200 bg-white"
        >
          <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 divide-x divide-y divide-slate-200 md:grid-cols-4 md:divide-y-0">
            <div data-stat-cell className="px-6 py-9 lg:px-8 lg:py-11">
              <p className="font-display text-[36px] leading-none font-bold tracking-[-0.03em] text-[#0F172A] lg:text-[44px]">
                <span data-counter="20">20</span>
                <span className="text-[#10B981]">+</span>
              </p>
              <p className="mt-2.5 text-sm font-semibold text-[#0F172A]">Ans d&apos;expertise</p>
              <p className="mt-1 text-xs leading-5 text-[#64748B]">
                Direction opticien-optométriste
              </p>
            </div>

            <div data-stat-cell className="px-6 py-9 lg:px-8 lg:py-11">
              <p className="font-display text-[36px] leading-none font-bold tracking-[-0.03em] text-[#0F172A] lg:text-[44px]">
                <span data-counter="31">31</span>
                <span className="text-[#10B981]">+</span>
              </p>
              <p className="mt-2.5 text-sm font-semibold text-[#0F172A]">Références en stock</p>
              <p className="mt-1 text-xs leading-5 text-[#64748B]">
                Lentilles, entretien &amp; diagnostic
              </p>
            </div>

            <div data-stat-cell className="px-6 py-9 lg:px-8 lg:py-11">
              <p className="font-display text-[36px] leading-none font-bold tracking-[-0.03em] text-[#0F172A] lg:text-[44px]">
                <span data-counter="24">24</span>–<span data-counter="48">48</span>
                <span className="text-[#10B981]">h</span>
              </p>
              <p className="mt-2.5 text-sm font-semibold text-[#0F172A]">Livraison 24–48h</p>
              <p className="mt-1 text-xs leading-5 text-[#64748B]">Expédition directe depuis Fès</p>
            </div>

            <div data-stat-cell className="px-6 py-9 lg:px-8 lg:py-11">
              <p className="font-display text-[36px] leading-none font-bold tracking-[-0.03em] text-[#0F172A] lg:text-[44px]">
                <span data-counter="100">100</span>
                <span className="text-[#10B981]">%</span>
              </p>
              <p className="mt-2.5 text-sm font-semibold text-[#0F172A]">Traçabilité des lots</p>
              <p className="mt-1 text-xs leading-5 text-[#64748B]">
                Circuit officiel &amp; conformité CE
              </p>
            </div>
          </div>
        </section>

        {/* 3. FEATURES SECTION — ASYMMETRICAL BENTO GRID */}
        <section
          ref={bentoRef}
          aria-labelledby="bento-title"
          className="mx-auto w-full max-w-[1200px] px-6 py-24 lg:py-32"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[38rem]">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
                INFRASTRUCTURE B2B
              </p>
              <h2
                id="bento-title"
                className="font-display mt-3 text-[30px] leading-[1.12] font-bold tracking-[-0.025em] text-[#0F172A] lg:text-[42px]"
              >
                Conçu pour la précision quotidienne de votre magasin d&apos;optique.
              </h2>
            </div>
            <p className="max-w-[24rem] text-[15px] leading-[1.65] text-[#64748B]">
              Pas de précommande à l&apos;aveugle ni de circuit opaque. Chaque étape de notre
              distribution est pensée pour sécuriser votre stock et vos marges.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
            {/* BENTO BOX 1 (col-span-2): Stock Réel à Fès */}
            <article
              data-bento-item
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:scale-[1.01] hover:border-[#10B981] md:col-span-2 lg:p-10"
            >
              <div
                aria-hidden="true"
                className="bg-optical-grid pointer-events-none absolute top-0 right-0 h-56 w-72 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex size-11 items-center justify-center rounded-xl border border-slate-200 bg-[#FAFAFA] text-[#0F172A]">
                    <Warehouse className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#FAFAFA] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#0F172A]">
                    <span className="relative flex size-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-70" />
                      <span className="relative inline-flex size-2 rounded-full bg-[#10B981]" />
                    </span>
                    <MapPin
                      className="size-3 text-[#64748B]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>LIVRAISON 24–48H</span>
                  </span>
                </div>

                <h3 className="font-display mt-7 text-[24px] leading-tight font-bold tracking-[-0.02em] text-[#0F172A] lg:text-[28px]">
                  Stock Réel à Fès
                </h3>
                <p className="mt-3 max-w-[36rem] text-[15px] leading-[1.7] text-[#64748B]">
                  Notre dépôt central à Fès est approvisionné en continu par circuit officiel. Ce
                  que vous commandez est disponible immédiatement sur étagère et livré en 24–48h
                  partout au Maroc.
                </p>
              </div>

              {/* Dispatch Corridor Strip */}
              <div className="relative z-10 mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
                {DISPATCH_CORRIDORS.map((corridor) => (
                  <div key={corridor.city} className="bg-[#FAFAFA] px-4 py-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                      {corridor.role}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0F172A]">{corridor.city}</p>
                    <p className="mt-0.5 text-xs font-semibold text-[#10B981]">{corridor.delay}</p>
                  </div>
                ))}
              </div>
            </article>

            {/* BENTO BOX 2 (col-span-1): Traçabilité 100% — High-contrast Deep Navy */}
            <article
              id="qualite"
              data-bento-item
              className="scroll-mt-24 flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] p-8 text-white transition-all duration-300 hover:scale-[1.01] hover:border-[#10B981] md:col-span-1 lg:p-9"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white">
                    <ShieldCheck className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                    LOT · CE · EXP
                  </span>
                </div>

                <h3 className="font-display mt-7 text-[22px] leading-tight font-bold tracking-[-0.02em] text-white lg:text-[24px]">
                  Traçabilité 100%
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-slate-300">
                  Dispositifs médicaux enregistrés et importés par circuit agréé. Chaque boîte est
                  vérifiée à réception : numéro de lot, date de péremption et marquage CE.
                </p>
              </div>

              <div className="mt-7 space-y-4">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                  <img
                    src={QUALITY_TRACEABILITY_IMAGE}
                    alt="Boîte Aqua Light HM avec numéro de lot, date de péremption et marquage CE vérifiés"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#10B981]"
                >
                  <span>Notre démarche qualité</span>
                  <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* BENTO BOX 3 (col-span-1): 20+ Ans d'Expertise (GSAP 0 -> 20 Counter) */}
            <article
              id="dirigeant"
              data-bento-item
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F1F5F9]/70 p-8 transition-all duration-300 hover:scale-[1.01] hover:border-[#10B981] md:col-span-1 lg:p-9"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="font-display text-[48px] leading-none font-bold tracking-[-0.04em] text-[#0F172A]">
                    <span data-bento-counter="20">20</span>+
                  </p>
                  <img
                    src={FOUNDER_PORTRAIT_IMAGE}
                    alt="Imad Chenouni, Gérant de WordOptique"
                    loading="lazy"
                    decoding="async"
                    className="size-14 shrink-0 rounded-full border border-slate-200 object-cover object-top"
                  />
                </div>

                <h3 className="font-display mt-5 text-[22px] leading-snug font-bold tracking-[-0.02em] text-[#0F172A]">
                  20+ Ans d&apos;Expertise
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#64748B]">
                  Dirigé par Imad Chenouni, opticien-optométriste : une connaissance directe du
                  terrain dédiée exclusivement aux opticiens et optométristes.
                </p>
              </div>

              <p className="mt-6 border-t border-slate-200 pt-4 text-[13px] font-semibold text-[#0F172A]">
                Imad Chenouni · Direction Opticien
              </p>
            </article>

            {/* BENTO BOX 4 (col-span-2): Prix Dégressifs Transparents */}
            <article
              data-bento-item
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:scale-[1.01] hover:border-[#10B981] md:col-span-2 lg:p-10"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex size-11 items-center justify-center rounded-xl border border-slate-200 bg-[#FAFAFA] text-[#0F172A]">
                    <TrendingDown className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <Link
                    href="/catalogue-pro"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-[#FAFAFA] px-4 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A]"
                  >
                    <span>Explorer les 32 références</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>

                <h3 className="font-display mt-7 text-[24px] leading-tight font-bold tracking-[-0.02em] text-[#0F172A] lg:text-[28px]">
                  Prix Dégressifs Transparents
                </h3>
                <p className="mt-3 max-w-[38rem] text-[15px] leading-[1.7] text-[#64748B]">
                  Grille tarifaire B2B confidentielle pour préserver vos marges en magasin, avec
                  remises par palier dès 10 boîtes et conditions dédiées aux volumes récurrents.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {PRICING_TIERS.map((item) => (
                  <div
                    key={item.tier}
                    className="rounded-xl border border-slate-200/90 bg-white/90 p-4"
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
                      {item.tier}
                    </p>
                    <p className="mt-1.5 text-sm font-bold text-[#0F172A]">{item.volume}</p>
                    <p className="mt-1 text-xs leading-5 text-[#64748B]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* 4. BRAND SHOWCASE — MINIMALIST GRAYSCALE ARCHITECTURAL GRID */}
        <section
          ref={brandsRef}
          id="marques"
          aria-labelledby="brands-title"
          className="scroll-mt-20 border-y border-slate-200 bg-white py-24 lg:py-32"
        >
          <div className="mx-auto w-full max-w-[1200px] px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[38rem]">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
                  CATALOGUE PROFESSIONNEL
                </p>
                <h2
                  id="brands-title"
                  className="font-display mt-3 text-[30px] leading-[1.12] font-bold tracking-[-0.025em] text-[#0F172A] lg:text-[40px]"
                >
                  Nos marques exclusives &amp; partenaires
                </h2>
              </div>
              <Link
                href="/catalogue-pro"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#10B981]"
              >
                <span>Consulter le catalogue complet (32 références)</span>
                <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            {/* Exclusive Brands Band */}
            <div className="mt-14">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F172A]">
                  <Sparkles
                    className="size-3.5 text-[#10B981]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Nos marques exclusives</span>
                </h3>
                <span className="text-xs text-[#64748B]">
                  Conçues et distribuées en exclusivité par WordOptique
                </span>
              </div>

              <div
                id="exclusive-brands-grid"
                className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4"
              >
                {EXCLUSIVE_BRANDS.map((brand) => (
                  <Link
                    key={brand.slug}
                    href={`/catalogue-pro?marque=${encodeURIComponent(brand.slug)}`}
                    data-brand-cell
                    className="group relative flex min-h-[176px] flex-col justify-between bg-[#FAFAFA] p-7 transition-colors duration-300 hover:bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400 transition-colors duration-300 group-hover:text-[#10B981]">
                        <span className="size-1.5 rounded-full bg-slate-300 transition-colors duration-300 group-hover:bg-[#10B981]" />
                        Exclusif
                      </span>
                      <ArrowUpRight
                        className="size-4 text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="my-5">
                      <span
                        className={`font-display block text-[22px] leading-tight text-slate-400 grayscale transition-all duration-300 group-hover:text-[#0F172A] group-hover:grayscale-0 ${
                          BRAND_WORDMARK_STYLES[brand.slug] ?? "font-bold"
                        }`}
                      >
                        {brand.name}
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-[#64748B] transition-colors duration-300 group-hover:text-[#0F172A]">
                      {brand.detail}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Partner Brands Band */}
            <div className="mt-12">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  Nos marques partenaires
                </h3>
                <span className="text-xs text-[#64748B]">
                  Gammes spécialisées, sclérales, myopie &amp; produits d&apos;entretien
                </span>
              </div>

              <div
                id="brands-grid"
                className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-4"
              >
                {PARTNER_BRANDS.map((brand) => (
                  <Link
                    key={brand.slug}
                    href={`/catalogue-pro?marque=${encodeURIComponent(brand.slug)}`}
                    data-brand-cell
                    className="group flex min-h-[144px] flex-col justify-between bg-white p-6 transition-colors duration-300 hover:bg-[#FAFAFA]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400 transition-colors duration-300 group-hover:text-[#0F172A]">
                        Partenaire
                      </span>
                      <ArrowUpRight
                        className="size-3.5 text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <span
                      className={`font-display my-3 block text-[20px] leading-tight text-slate-400 grayscale transition-all duration-300 group-hover:text-[#0F172A] group-hover:grayscale-0 ${
                        BRAND_WORDMARK_STYLES[brand.slug] ?? "font-semibold"
                      }`}
                    >
                      {brand.name}
                    </span>

                    <p className="text-xs leading-5 text-[#64748B]">{brand.detail}</p>
                  </Link>
                ))}

                {/* Architectural 8th cell linking to full catalogue */}
                <Link
                  href="/catalogue-pro"
                  data-brand-cell
                  className="group flex min-h-[144px] flex-col justify-between bg-[#0F172A] p-6 text-white transition-colors duration-300 hover:bg-slate-900"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#10B981]">
                    CATALOGUE PRO
                  </span>
                  <span className="font-display my-3 inline-flex items-center gap-2 text-[18px] font-semibold">
                    <span>Toutes les fiches</span>
                    <ArrowRight
                      className="size-4 text-[#10B981] transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <p className="text-xs leading-5 text-slate-400">
                    Paramètres techniques complets &amp; devis WhatsApp
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. HOW TO ORDER — STAGGERED CASCADE */}
        <section
          ref={stepsRef}
          id="etapes"
          aria-labelledby="steps-title"
          className="scroll-mt-20 mx-auto w-full max-w-[1200px] px-6 py-24 lg:py-32"
        >
          <div className="max-w-[38rem]">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
              PROCESSUS DE COMMANDE
            </p>
            <h2
              id="steps-title"
              className="font-display mt-3 text-[30px] leading-[1.12] font-bold tracking-[-0.025em] text-[#0F172A] lg:text-[40px]"
            >
              Comment commander chez WordOptique
            </h2>
          </div>

          <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {ORDER_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.index}
                  data-step-item
                  className="flex flex-col justify-between border-t border-slate-200 pt-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-[42px] leading-none font-bold tracking-[-0.04em] text-slate-200">
                        {step.index}
                      </span>
                      <div className="inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A]">
                        <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="font-display mt-7 text-[20px] leading-snug font-bold tracking-[-0.02em] text-[#0F172A]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#64748B]">
                      {step.description}
                    </p>
                  </div>

                  <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#10B981]">
                    {step.meta}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_LINKS.howToOrder}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#10B981] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#059669]"
            >
              <MessageCircle className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Passer une commande sur WhatsApp</span>
            </a>
            <span className="text-xs text-[#64748B]">{WHATSAPP_MICRO_COPY}</span>
          </div>
        </section>

        {/* 6. TRUST / TESTIMONIAL WITH SUBTLE WATERMARK */}
        <section
          ref={trustRef}
          aria-labelledby="trust-title"
          className="border-y border-slate-200 bg-white py-24 lg:py-32"
        >
          <div className="mx-auto w-full max-w-[1200px] px-6">
            <div
              data-section-reveal
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#FAFAFA] px-7 py-12 sm:px-12 lg:px-16 lg:py-16"
            >
              {/* Subtle large quotation mark watermark */}
              <span
                aria-hidden="true"
                className="font-display pointer-events-none absolute -top-10 left-6 select-none text-[220px] leading-none font-bold text-[#0F172A]/[0.04] lg:left-10 lg:text-[300px]"
              >
                &ldquo;
              </span>

              <div className="relative z-10 max-w-[48rem]">
                <p
                  id="trust-title"
                  className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]"
                >
                  RETOUR OPTICIEN PARTENAIRE
                </p>

                <blockquote className="font-display mt-6 text-[24px] leading-[1.35] font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[30px] lg:text-[34px]">
                  « J&apos;ai réduit mon stock dormant de 30% en commandant en flux tendu. La
                  livraison est fiable, c&apos;est ce qui compte. »
                </blockquote>

                <div className="mt-8 flex flex-col justify-between gap-6 border-t border-slate-200 pt-7 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-base font-bold text-[#0F172A]">Karim B.</p>
                    <p className="text-sm text-[#64748B]">Opticien indépendant · Rabat</p>
                  </div>

                  {/* Direct Human Interlocutor Strip */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#64748B]">
                      <Clock
                        className="size-3.5 text-[#10B981]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      Imad · Lun–Ven, 9h–18h
                    </span>
                    <a
                      href={CONTACT_PHONE_HREF}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A]"
                    >
                      <Phone
                        className="size-3.5 text-[#64748B]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{CONTACT_PHONE_DISPLAY}</span>
                    </a>
                    <a
                      href={WHATSAPP_LINKS.contact}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#10B981] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#059669]"
                    >
                      <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ SECTION */}
        <section
          ref={faqRef}
          aria-labelledby="faq-title"
          className="mx-auto w-full max-w-[1200px] px-6 py-24 lg:py-28"
        >
          <div data-section-reveal className="mx-auto max-w-[800px]">
            <p className="text-center font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
              QUESTIONS FRÉQUENTES
            </p>
            <h2
              id="faq-title"
              className="font-display mt-3 text-center text-[30px] leading-[1.15] font-bold tracking-[-0.025em] text-[#0F172A] lg:text-[38px]"
            >
              Tout savoir sur l&apos;approvisionnement B2B
            </h2>

            <FaqAccordion />

            <div className="mt-10 flex flex-col items-center text-center">
              <p className="max-w-lg text-sm leading-6 text-[#64748B]">
                Une question spécifique sur un paramètre torique, scléral ou vos conditions
                professionnelles ?
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={WHATSAPP_LINKS.faq}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#10B981] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#059669]"
                >
                  <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Ouvrir WhatsApp</span>
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A]"
                >
                  <span>Appeler le {CONTACT_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 8. FINAL CTA BAND */}
        <section aria-labelledby="final-cta-title" className="bg-[#0F172A] px-6 py-24 text-white">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-[38rem]">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
                <PackageCheck className="size-4" strokeWidth={1.75} aria-hidden="true" />
                <span>OUVERTURE DE COMPTE PROFESSIONNEL</span>
              </p>
              <h2
                id="final-cta-title"
                className="font-display mt-3 text-[30px] leading-[1.12] font-bold tracking-[-0.025em] text-white lg:text-[42px]"
              >
                Prêt à sécuriser votre stock de lentilles ?
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-slate-300">
                Recevez le catalogue professionnel complet et les tarifs dégressifs directement sur
                WhatsApp. Réponse sous 24h ouvrées.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <a
                href={WHATSAPP_LINKS.finalCta}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-lg bg-[#10B981] px-7 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#059669]"
              >
                <MessageCircle
                  className="size-[18px] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Recevoir le catalogue pro</span>
              </a>
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white/10"
              >
                <Phone className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 9. GSAP STICKY BOTTOM CTA BAR (MOBILE, APPEARS AFTER HERO) */}
      <div
        ref={stickyBarRef}
        role="region"
        aria-label="Actions rapides"
        className="fixed right-0 bottom-0 left-0 z-50 border-t border-slate-200/90 bg-white/85 px-3 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-md will-change-transform md:hidden"
      >
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={CONTACT_PHONE_HREF}
            aria-label="Appeler WordOptique"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-[14px] font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A]"
          >
            <Phone
              className="size-4 shrink-0 text-[#64748B]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Appeler</span>
          </a>
          <a
            href={WHATSAPP_LINKS.stickyBar}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contacter WordOptique sur WhatsApp"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#10B981] text-[14px] font-semibold text-white transition-colors hover:bg-[#059669]"
          >
            <MessageCircle className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>WhatsApp Pro</span>
          </a>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Eye,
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

const HERO_OPTICAL_PORTRAIT = "/hero-optical-portrait.png";
const QUALITY_TRACEABILITY_IMAGE = "/produit.png";
const FOUNDER_PORTRAIT_IMAGE = "/imad.png";
const HERO_WHATSAPP_URL =
  "https://wa.me/212679613653?text=Bonjour,%20je%20suis%20professionnel%20de%20l'optique.%20Je%20souhaite%20recevoir%20le%20catalogue%20et%20les%20tarifs.";

const HERO_STATS = [
  { icon: Eye, target: "20", suffix: "+", labelLine1: "Ans", labelLine2: "d'Expertise" },
  {
    icon: PackageCheck,
    target: "31",
    suffix: "+",
    labelLine1: "Références",
    labelLine2: "en Stock",
  },
  {
    icon: ShieldCheck,
    target: "100",
    suffix: "%",
    labelLine1: "Traçabilité",
    labelLine2: "Dispositifs CE",
  },
] as const;

const HERO_TESTIMONIALS = [
  {
    quote:
      "J'ai réduit mon stock dormant de 30% en commandant en flux tendu. La livraison depuis Fès est fiable, c'est ce qui compte.",
    author: "Karim B.",
    role: "Opticien · Rabat",
  },
  {
    quote:
      "Stock réel, numéros de lot vérifiés et réassort 24–48h sur nos gammes Energy Lens et Aqua Light. Un vrai partenaire B2B.",
    author: "Nadia M.",
    role: "Optométriste · Casablanca",
  },
] as const;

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
  const heroWatermarkRef = useRef<SVGSVGElement>(null);
  const bentoRef = useRef<HTMLElement>(null);
  const brandsRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const stickyBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // Mobile sticky bottom CTA: hidden while in Hero, slides up cleanly after scrolling past Hero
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

      // Hero supporting elements (subtitle, CTAs, stat card)
      const heroFades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]");
      if (heroFades.length > 0) {
        gsap.from(heroFades, {
          y: 26,
          opacity: 0,
          duration: 0.95,
          stagger: 0.1,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // Portrait gentle rise
      const portraitNode = rootRef.current?.querySelector<HTMLElement>("[data-hero-portrait]");
      if (portraitNode) {
        gsap.from(portraitNode, {
          y: 34,
          opacity: 0,
          duration: 1.2,
          delay: 0.18,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // Floating glass testimonial cards staggered reveal
      const quoteCards = gsap.utils.toArray<HTMLElement>("[data-hero-quote]");
      if (quoteCards.length > 0) {
        gsap.from(quoteCards, {
          y: 32,
          opacity: 0,
          duration: 1,
          stagger: 0.18,
          delay: 0.42,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // Subtle parallax on right mint-teal watermark SVG
      if (heroWatermarkRef.current && heroRef.current) {
        gsap.to(heroWatermarkRef.current, {
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Hero 3-stat card GSAP counters (0 -> 20, 31, 100)
      const heroCounters = heroRef.current?.querySelectorAll<HTMLElement>("[data-counter]");
      heroCounters?.forEach((node) => {
        const target = Number(node.dataset["counter"] ?? "0");
        if (!Number.isFinite(target)) return;
        const state = { value: 0 };
        gsap.fromTo(
          state,
          { value: 0 },
          {
            value: target,
            duration: 1.6,
            delay: 0.35,
            ease: "expo.out",
            snap: { value: 1 },
            onUpdate: () => {
              node.textContent = String(Math.round(state.value));
            },
          },
        );
      });

      // 2. Bento Grid asymmetrical reveal + Box 3 animated 0 -> 20 counter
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

      // 3. Brand Showcase staggered reveal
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

      // 4. How to Order staggered cascade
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

      // 5. FAQ reveal
      if (faqRef.current) {
        gsap.from(faqRef.current.querySelectorAll("[data-section-reveal]"), {
          y: 44,
          opacity: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: faqRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="bg-[#FAF9F6] text-[#0F172A]">
      <main id="top" className="relative overflow-x-clip">
        {/* 1. SPLIT-TONE EDITORIAL HERO (GLOWQUEEN-INSPIRED OPTICAL AESTHETIC) */}
        <section
          ref={heroRef}
          id="hero-section"
          aria-labelledby="hero-title"
          className="relative -mt-20 overflow-hidden bg-[#FAF9F6] pt-20"
        >
          {/* Right-side full-bleed soft Mint-Teal panel extending behind header */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 hidden h-[82%] w-[34%] overflow-hidden bg-[#A9D6CD] lg:block xl:w-[35%]"
          >
            {/* Subtle giant optical iris / petal watermark with GSAP parallax */}
            <svg
              ref={heroWatermarkRef}
              viewBox="0 0 420 420"
              fill="none"
              className="absolute top-12 -right-12 h-[380px] w-[380px] text-white/25 will-change-transform"
            >
              <path
                d="M210 38C252 104 282 164 282 224C282 284 250 326 210 356C170 326 138 284 138 224C138 164 168 104 210 38Z"
                fill="currentColor"
              />
              <path
                d="M90 120C148 144 192 186 210 248C152 254 102 226 76 174C66 154 72 134 90 120Z"
                fill="currentColor"
                fillOpacity="0.65"
              />
              <path
                d="M330 120C272 144 228 186 210 248C268 254 318 226 344 174C354 154 348 134 330 120Z"
                fill="currentColor"
                fillOpacity="0.65"
              />
              <circle cx="210" cy="218" r="54" stroke="white" strokeOpacity="0.4" strokeWidth="2" />
            </svg>
          </div>

          <div className="relative mx-auto w-full max-w-[1240px] px-6 pt-10 pb-14 lg:min-h-[700px] lg:pt-16 lg:pb-20 xl:min-h-[740px]">
            {/* LEFT EDITORIAL COLUMN */}
            <div className="relative z-20 max-w-[590px]">
              {/* Masked Line-by-Line GSAP Heading */}
              <h1
                id="hero-title"
                className="font-display text-[36px] leading-[1.1] font-bold tracking-[-0.025em] text-[#264065] sm:text-[46px] lg:text-[54px]"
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
                  <span data-hero-line className="block will-change-transform">
                    au Maroc
                  </span>
                </span>
              </h1>

              <p
                data-hero-fade
                className="mt-6 max-w-[30rem] text-[17px] leading-[1.7] text-[#64748B]"
              >
                Marques officielles, stock réel à Fès, traçabilité réglementaire.
              </p>

              {/* Pill Primary CTA + Circular Secondary Icon Link */}
              <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href={HERO_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#264065] px-8 text-[15px] font-semibold text-white transition-all duration-300 hover:bg-[#10B981]"
                >
                  <MessageCircle
                    className="size-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Recevoir le catalogue et les tarifs</span>
                </a>

                <Link
                  href="/catalogue-pro"
                  className="group inline-flex min-h-[52px] items-center gap-3.5 text-[15px] font-medium text-[#264065] transition-colors hover:text-[#10B981]"
                >
                  <span className="flex size-12 items-center justify-center rounded-full border border-slate-200/80 bg-white text-[#264065] shadow-[0_8px_24px_rgba(38,64,101,0.10)] transition-transform duration-300 group-hover:scale-105 group-hover:text-[#10B981]">
                    <ArrowUpRight className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>Voir le catalogue pro</span>
                </Link>
              </div>

              <p data-hero-fade className="mt-3 text-xs text-[#64748B]">
                {WHATSAPP_MICRO_COPY}
              </p>

              {/* Floating White 3-Stat Card (Matching Reference Bottom-Left Card) */}
              <div
                data-hero-fade
                className="mt-11 grid max-w-[530px] grid-cols-3 gap-3 rounded-[22px] border border-slate-200/70 bg-white px-4 py-6 shadow-[0_20px_50px_rgba(38,64,101,0.06)] sm:gap-6 sm:px-8 sm:py-7"
              >
                {HERO_STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.labelLine1} className="flex flex-col items-center text-center">
                      <div className="flex size-13 items-center justify-center rounded-full bg-[#BFE3DC]/65 text-[#264065] sm:size-14">
                        <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <p className="font-display mt-3.5 text-[26px] leading-none font-bold tracking-[-0.03em] text-[#264065] sm:text-[32px]">
                        <span data-counter={stat.target}>{stat.target}</span>
                        {stat.suffix}
                      </p>
                      <p className="mt-2 text-xs leading-[1.4] text-[#64748B] sm:text-[13px]">
                        {stat.labelLine1}
                        <br />
                        {stat.labelLine2}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CENTER-RIGHT STUDIO OPTICAL PORTRAIT (STRADDLING THE SEAM ON DESKTOP) */}
            <div
              data-hero-portrait
              className="pointer-events-none relative mx-auto mt-10 flex max-w-[380px] justify-center select-none lg:absolute lg:right-[15%] lg:bottom-0 lg:z-10 lg:mt-0 lg:max-w-none xl:right-[17%]"
            >
              {/* Mobile mint backdrop behind portrait */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-8 bottom-0 rounded-t-[28px] bg-[#A9D6CD]/80 lg:hidden"
              />
              <img
                src={HERO_OPTICAL_PORTRAIT}
                alt="Portrait éditorial optique WordOptique — confort visuel et lentilles de contact"
                loading="eager"
                decoding="async"
                className="relative z-10 h-auto w-[320px] object-contain object-bottom sm:w-[370px] lg:w-[445px] xl:w-[495px]"
              />
            </div>

            {/* FLOATING TRANSLUCENT GLASS TESTIMONIAL CARDS (STAGGERED ON RIGHT) */}
            <div className="relative z-20 mt-6 grid gap-4 sm:grid-cols-2 lg:pointer-events-none lg:static lg:mt-0 lg:block">
              {/* Upper-right card over Mint-Teal */}
              <article
                data-hero-quote
                className="pointer-events-auto rounded-2xl border border-white/70 bg-white/75 p-5 shadow-[0_14px_34px_rgba(38,64,101,0.08)] backdrop-blur-md lg:absolute lg:top-[31%] lg:right-6 lg:w-[265px] xl:w-[285px]"
              >
                <span
                  aria-hidden="true"
                  className="font-display block text-[26px] leading-none font-bold text-[#264065]"
                >
                  &ldquo;
                </span>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#334155]">
                  {HERO_TESTIMONIALS[0].quote}
                </p>
                <p className="mt-3 text-[13px] font-bold text-[#264065]">
                  {HERO_TESTIMONIALS[0].author}
                  <span className="font-normal text-[#64748B]"> · {HERO_TESTIMONIALS[0].role}</span>
                </p>
              </article>

              {/* Lower-right card overlapping portrait shoulder */}
              <article
                data-hero-quote
                className="pointer-events-auto rounded-2xl border border-white/75 bg-white/82 p-5 shadow-[0_14px_34px_rgba(38,64,101,0.08)] backdrop-blur-md lg:absolute lg:right-[11%] lg:bottom-8 lg:w-[270px] xl:right-[13%] xl:w-[295px]"
              >
                <span
                  aria-hidden="true"
                  className="font-display block text-[26px] leading-none font-bold text-[#264065]"
                >
                  &ldquo;
                </span>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#334155]">
                  {HERO_TESTIMONIALS[1].quote}
                </p>
                <p className="mt-3 text-[13px] font-bold text-[#264065]">
                  {HERO_TESTIMONIALS[1].author}
                  <span className="font-normal text-[#64748B]"> · {HERO_TESTIMONIALS[1].role}</span>
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 2. FEATURES SECTION — ASYMMETRICAL BENTO GRID */}
        <section
          ref={bentoRef}
          aria-labelledby="bento-title"
          className="border-t border-slate-200/80 bg-[#FAFAFA]"
        >
          <div className="mx-auto w-full max-w-[1200px] px-6 py-24 lg:py-32">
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
                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#264065]">
                      <Warehouse className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#FAF9F6] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#0F172A]">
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
                    <div key={corridor.city} className="bg-[#FAF9F6] px-4 py-3.5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                        {corridor.role}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0F172A]">{corridor.city}</p>
                      <p className="mt-0.5 text-xs font-semibold text-[#10B981]">
                        {corridor.delay}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              {/* BENTO BOX 2 (col-span-1): Traçabilité 100% — Deep Navy */}
              <article
                id="qualite"
                data-bento-item
                className="scroll-mt-24 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#264065] bg-[#264065] p-8 text-white transition-all duration-300 hover:scale-[1.01] hover:border-[#10B981] md:col-span-1 lg:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#A9D6CD]">
                      <ShieldCheck className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A9D6CD]">
                      LOT · CE · EXP
                    </span>
                  </div>

                  <h3 className="font-display mt-7 text-[22px] leading-tight font-bold tracking-[-0.02em] text-white lg:text-[24px]">
                    Traçabilité 100%
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-slate-200">
                    Dispositifs médicaux enregistrés et importés par circuit agréé. Chaque boîte est
                    vérifiée à réception : numéro de lot, date de péremption et marquage CE.
                  </p>
                </div>

                <div className="mt-7 space-y-4">
                  <div className="overflow-hidden rounded-xl border border-white/15 bg-slate-900">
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
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#A9D6CD] transition-colors hover:text-white"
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
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#EBF5F2]/80 p-8 transition-all duration-300 hover:scale-[1.01] hover:border-[#10B981] md:col-span-1 lg:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-display text-[48px] leading-none font-bold tracking-[-0.04em] text-[#264065]">
                      <span data-bento-counter="20">20</span>+
                    </p>
                    <img
                      src={FOUNDER_PORTRAIT_IMAGE}
                      alt="Imad Chenouni, Gérant de WordOptique"
                      loading="lazy"
                      decoding="async"
                      className="size-14 shrink-0 rounded-full border-2 border-white object-cover object-top"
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

                <p className="mt-6 border-t border-slate-200/90 pt-4 text-[13px] font-semibold text-[#264065]">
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
                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#264065]">
                      <TrendingDown className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <Link
                      href="/catalogue-pro"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-200 bg-[#FAF9F6] px-4 text-xs font-semibold text-[#264065] transition-colors hover:border-[#264065]"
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
                      className="rounded-xl border border-slate-200/90 bg-[#FAF9F6] p-4"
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
          </div>
        </section>

        {/* 3. BRAND SHOWCASE — MINIMALIST GRAYSCALE ARCHITECTURAL GRID */}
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
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#264065] transition-colors hover:text-[#10B981]"
              >
                <span>Consulter le catalogue complet (32 références)</span>
                <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            {/* Exclusive Brands Band */}
            <div className="mt-14">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#264065]">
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
                    className="group relative flex min-h-[176px] flex-col justify-between bg-[#FAF9F6] p-7 transition-colors duration-300 hover:bg-white"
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
                        className={`font-display block text-[22px] leading-tight text-slate-400 grayscale transition-all duration-300 group-hover:text-[#264065] group-hover:grayscale-0 ${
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
                    className="group flex min-h-[144px] flex-col justify-between bg-white p-6 transition-colors duration-300 hover:bg-[#FAF9F6]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400 transition-colors duration-300 group-hover:text-[#264065]">
                        Partenaire
                      </span>
                      <ArrowUpRight
                        className="size-3.5 text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <span
                      className={`font-display my-3 block text-[20px] leading-tight text-slate-400 grayscale transition-all duration-300 group-hover:text-[#264065] group-hover:grayscale-0 ${
                        BRAND_WORDMARK_STYLES[brand.slug] ?? "font-semibold"
                      }`}
                    >
                      {brand.name}
                    </span>

                    <p className="text-xs leading-5 text-[#64748B]">{brand.detail}</p>
                  </Link>
                ))}

                <Link
                  href="/catalogue-pro"
                  data-brand-cell
                  className="group flex min-h-[144px] flex-col justify-between bg-[#264065] p-6 text-white transition-colors duration-300 hover:bg-[#1E3454]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A9D6CD]">
                    CATALOGUE PRO
                  </span>
                  <span className="font-display my-3 inline-flex items-center gap-2 text-[18px] font-semibold">
                    <span>Toutes les fiches</span>
                    <ArrowRight
                      className="size-4 text-[#A9D6CD] transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <p className="text-xs leading-5 text-slate-300">
                    Paramètres techniques complets &amp; devis WhatsApp
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. HOW TO ORDER — STAGGERED CASCADE */}
        <section
          ref={stepsRef}
          id="etapes"
          aria-labelledby="steps-title"
          className="scroll-mt-20 mx-auto w-full max-w-[1200px] px-6 py-24 lg:py-32"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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

            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#64748B]">
              <Clock className="size-4 text-[#10B981]" strokeWidth={1.75} aria-hidden="true" />
              <span>Interlocuteur dédié : Imad · Lun–Ven, 9h–18h</span>
            </div>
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
                      <span className="font-display text-[42px] leading-none font-bold tracking-[-0.04em] text-[#A9D6CD]">
                        {step.index}
                      </span>
                      <div className="inline-flex size-10 items-center justify-center rounded-full bg-[#E6F4F1] text-[#264065]">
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
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#10B981] px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#059669]"
            >
              <MessageCircle className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Passer une commande sur WhatsApp</span>
            </a>
            <a
              href={CONTACT_PHONE_HREF}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-[#264065] transition-colors hover:border-[#264065]"
            >
              <Phone className="size-4 text-[#64748B]" strokeWidth={1.75} aria-hidden="true" />
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>
          </div>
        </section>

        {/* 5. FAQ SECTION */}
        <section
          ref={faqRef}
          aria-labelledby="faq-title"
          className="border-t border-slate-200 bg-white py-24 lg:py-28"
        >
          <div data-section-reveal className="mx-auto max-w-[800px] px-6">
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
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#10B981] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#059669]"
                >
                  <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Ouvrir WhatsApp</span>
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-[#264065] transition-colors hover:border-[#264065]"
                >
                  <span>Appeler le {CONTACT_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FINAL CTA BAND */}
        <section aria-labelledby="final-cta-title" className="bg-[#264065] px-6 py-24 text-white">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-[38rem]">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#A9D6CD]">
                <PackageCheck className="size-4" strokeWidth={1.75} aria-hidden="true" />
                <span>OUVERTURE DE COMPTE PROFESSIONNEL</span>
              </p>
              <h2
                id="final-cta-title"
                className="font-display mt-3 text-[30px] leading-[1.12] font-bold tracking-[-0.025em] text-white lg:text-[42px]"
              >
                Prêt à sécuriser votre stock de lentilles ?
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-slate-200">
                Recevez le catalogue professionnel complet et les tarifs dégressifs directement sur
                WhatsApp. Réponse sous 24h ouvrées.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <a
                href={WHATSAPP_LINKS.finalCta}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#10B981] px-8 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#059669]"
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
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white/20"
              >
                <Phone className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 7. GSAP STICKY BOTTOM CTA BAR (MOBILE, APPEARS AFTER HERO) */}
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
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white text-[14px] font-semibold text-[#264065] transition-colors hover:border-[#264065]"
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
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#10B981] text-[14px] font-semibold text-white transition-colors hover:bg-[#059669]"
          >
            <MessageCircle className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>WhatsApp Pro</span>
          </a>
        </div>
      </div>
    </div>
  );
}

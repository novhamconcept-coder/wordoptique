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

const HERO_STOCK_IMAGE = "/hero-wordoptique-stock.jpg";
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
  { city: "Casa & Rabat", role: "Axe prioritaire", delay: "24–48h" },
  { city: "National", role: "Tout le Maroc", delay: "48–72h" },
] as const;

const STOCK_GUARANTEES = [
  "Expédition quotidienne depuis Fès (Lun–Ven)",
  "Réassort en flux tendu sans immobiliser votre trésorerie",
  "Confirmation et suivi direct de votre colis sur WhatsApp",
] as const;

const CITY_DISPATCH_SCHEDULE = [
  { city: "Fès & Meknès", delay: "24h", href: "/contact" },
  { city: "Casablanca", delay: "24–48h", href: "/fournisseur-lentilles-casablanca" },
  { city: "Rabat, Salé & Témara", delay: "24–48h", href: "/fournisseur-lentilles-rabat" },
  { city: "Marrakech", delay: "48h", href: "/fournisseur-lentilles-marrakech" },
  { city: "Agadir & Souss-Massa", delay: "48h", href: "/fournisseur-lentilles-agadir" },
] as const;

const TRACEABILITY_CHECKS = ["N° de lot vérifié", "Péremption contrôlée", "Marquage CE"] as const;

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

const BRAND_CATEGORY_TAGS: Record<string, string> = {
  "energy-lens": "Souples",
  "energy-lens-color": "24 Teintes",
  "aqua-light": "Entretien",
  celestine: "Lunetterie",
  ote: "Solutions",
  aveo: "Journalières",
  markennovy: "Myopie & Sur-mesure",
  hera: "Spécialisées",
  speciality: "Prothétiques",
  lenticon: "Sclérales & RGP",
  dreamcon: "Couleur",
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

      // Hero visual frame subtle scale/fade entrance
      const heroVisual = rootRef.current?.querySelector<HTMLElement>("[data-hero-visual]");
      if (heroVisual) {
        gsap.from(heroVisual, {
          y: 28,
          scale: 0.97,
          opacity: 0,
          duration: 1.05,
          delay: 0.16,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // Floating glass testimonial cards staggered reveal
      const quoteCards = gsap.utils.toArray<HTMLElement>("[data-hero-quote]");
      if (quoteCards.length > 0) {
        gsap.from(quoteCards, {
          y: 26,
          opacity: 0,
          duration: 0.95,
          stagger: 0.14,
          delay: 0.34,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // Subtle parallax on right mint-teal optical watermark SVG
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
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: brandsRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }

      // 4. How to Order — GSAP Sequenced Pipeline Flow (Node 1 -> Line -> Node 2 -> Line -> Node 3)
      if (stepsRef.current) {
        const stepNodes = stepsRef.current.querySelectorAll<HTMLElement>("[data-flow-node]");
        const stepCards = stepsRef.current.querySelectorAll<HTMLElement>("[data-step-item]");
        const flowSeg1 = stepsRef.current.querySelector<HTMLElement>("[data-flow-seg='1']");
        const flowSeg2 = stepsRef.current.querySelector<HTMLElement>("[data-flow-seg='2']");
        const flowMobileRail = stepsRef.current.querySelector<HTMLElement>("[data-flow-mobile]");
        const flowPulse = stepsRef.current.querySelector<HTMLElement>("[data-flow-pulse]");

        const flowTl = gsap.timeline({
          scrollTrigger: {
            trigger: stepsRef.current,
            start: "top 80%",
            once: true,
          },
        });

        if (flowMobileRail) {
          flowTl.fromTo(
            flowMobileRail,
            { scaleY: 0 },
            { scaleY: 1, duration: 1.4, ease: "power3.inOut", transformOrigin: "top center" },
            0,
          );
        }

        if (stepNodes[0]) {
          flowTl.from(
            stepNodes[0],
            {
              scale: 0.65,
              opacity: 0,
              duration: 0.45,
              ease: "power3.out",
              clearProps: "transform",
            },
            0,
          );
        }
        if (stepCards[0]) {
          flowTl.from(
            stepCards[0],
            { y: 36, opacity: 0, duration: 0.7, ease: "power3.out", clearProps: "transform" },
            0.05,
          );
        }

        if (flowSeg1) {
          flowTl.fromTo(
            flowSeg1,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.55, ease: "power3.inOut", transformOrigin: "left center" },
            0.35,
          );
        }

        if (stepNodes[1]) {
          flowTl.from(
            stepNodes[1],
            {
              scale: 0.65,
              opacity: 0,
              duration: 0.45,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.7,
          );
        }
        if (stepCards[1]) {
          flowTl.from(
            stepCards[1],
            { y: 36, opacity: 0, duration: 0.7, ease: "power3.out", clearProps: "transform" },
            0.75,
          );
        }

        if (flowSeg2) {
          flowTl.fromTo(
            flowSeg2,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.55, ease: "power3.inOut", transformOrigin: "left center" },
            1.05,
          );
        }

        if (stepNodes[2]) {
          flowTl.from(
            stepNodes[2],
            {
              scale: 0.65,
              opacity: 0,
              duration: 0.45,
              ease: "power3.out",
              clearProps: "transform",
            },
            1.4,
          );
        }
        if (stepCards[2]) {
          flowTl.from(
            stepCards[2],
            { y: 36, opacity: 0, duration: 0.7, ease: "power3.out", clearProps: "transform" },
            1.45,
          );
        }

        if (flowPulse) {
          flowTl.fromTo(
            flowPulse,
            { left: "0%", opacity: 0 },
            {
              left: "100%",
              opacity: 1,
              duration: 2.2,
              ease: "power2.inOut",
              repeat: -1,
              repeatDelay: 1.1,
            },
            1.8,
          );
        }
      }

      // 5. FAQ reveal
      if (faqRef.current) {
        gsap.from(faqRef.current.querySelectorAll("[data-section-reveal]"), {
          y: 42,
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
        {/* 1. SPLIT-TONE EDITORIAL HERO */}
        <section
          ref={heroRef}
          id="hero-section"
          aria-labelledby="hero-title"
          className="relative -mt-20 overflow-hidden bg-[#FAF9F6] pt-20"
        >
          {/* Right-side full-bleed soft Mint-Teal panel extending behind header */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 hidden h-full w-[38%] overflow-hidden bg-[#A9D6CD] lg:block xl:w-[39%]"
          >
            {/* Subtle concentric optical refraction rings watermark with GSAP parallax */}
            <svg
              ref={heroWatermarkRef}
              viewBox="0 0 460 460"
              fill="none"
              className="absolute top-12 -right-14 h-[440px] w-[440px] text-white/30 will-change-transform"
            >
              <circle cx="230" cy="230" r="85" stroke="currentColor" strokeWidth="1.5" />
              <circle
                cx="230"
                cy="230"
                r="138"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeDasharray="6 8"
              />
              <circle cx="230" cy="230" r="192" stroke="currentColor" strokeWidth="1.5" />
              <line x1="230" y1="20" x2="230" y2="440" stroke="currentColor" strokeWidth="1" />
              <line x1="20" y1="230" x2="440" y2="230" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>

          <div className="relative z-10 mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-6 pt-12 pb-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:pt-20 lg:pb-24">
            {/* LEFT EDITORIAL COLUMN */}
            <div className="max-w-[580px]">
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

              {/* Floating White 3-Stat Card */}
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

            {/* RIGHT COLUMN — SEAMLESS FRAMED STOCK PHOTO + FROSTED-GLASS PROOF CARDS */}
            <div className="relative flex flex-col">
              <div
                data-hero-visual
                className="relative overflow-hidden rounded-[24px] border-[6px] border-white/95 bg-white shadow-[0_24px_60px_rgba(38,64,101,0.14)] will-change-transform"
              >
                <img
                  src={HERO_STOCK_IMAGE}
                  alt="Rayonnages de stock réel WordOptique à Fès : Aqua Light HM, Energy Lens et Energy Lens Color"
                  loading="eager"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.025]"
                />
                {/* Subtle glass live-stock badge inside top-left corner */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/88 px-3.5 py-1.5 text-xs font-semibold text-[#264065] shadow-xs backdrop-blur-md">
                  <span className="relative flex size-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-[#10B981]" />
                  </span>
                  <span>Stock réel à Fès · Expédition 24–48h</span>
                </div>
              </div>

              {/* Clean overlapping bottom frosted-glass optician cards — zero collision with products or navbar */}
              <div className="relative z-20 -mt-8 grid grid-cols-1 gap-3.5 px-3 sm:grid-cols-2 sm:px-5">
                <article
                  data-hero-quote
                  className="rounded-2xl border border-white/85 bg-white/90 p-4 shadow-[0_14px_34px_rgba(38,64,101,0.10)] backdrop-blur-md"
                >
                  <span
                    aria-hidden="true"
                    className="font-display block text-[22px] leading-none font-bold text-[#264065]"
                  >
                    &ldquo;
                  </span>
                  <p className="mt-1 text-[12.5px] leading-[1.55] text-[#334155]">
                    {HERO_TESTIMONIALS[0].quote}
                  </p>
                  <p className="mt-2.5 text-[12px] font-bold text-[#264065]">
                    {HERO_TESTIMONIALS[0].author}
                    <span className="font-normal text-[#64748B]">
                      {" "}
                      · {HERO_TESTIMONIALS[0].role}
                    </span>
                  </p>
                </article>

                <article
                  data-hero-quote
                  className="rounded-2xl border border-white/85 bg-white/90 p-4 shadow-[0_14px_34px_rgba(38,64,101,0.10)] backdrop-blur-md"
                >
                  <span
                    aria-hidden="true"
                    className="font-display block text-[22px] leading-none font-bold text-[#264065]"
                  >
                    &ldquo;
                  </span>
                  <p className="mt-1 text-[12.5px] leading-[1.55] text-[#334155]">
                    {HERO_TESTIMONIALS[1].quote}
                  </p>
                  <p className="mt-2.5 text-[12px] font-bold text-[#264065]">
                    {HERO_TESTIMONIALS[1].author}
                    <span className="font-normal text-[#64748B]">
                      {" "}
                      · {HERO_TESTIMONIALS[1].role}
                    </span>
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FEATURES SECTION — BALANCED ASYMMETRICAL BENTO GRID */}
        <section
          ref={bentoRef}
          aria-labelledby="bento-title"
          className="border-t border-slate-200/80 bg-[#FAFAFA]"
        >
          <div className="mx-auto w-full max-w-[1200px] px-6 py-20 lg:py-28">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[38rem]">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
                  INFRASTRUCTURE B2B
                </p>
                <h2
                  id="bento-title"
                  className="font-display mt-3 text-[30px] leading-[1.12] font-bold tracking-[-0.025em] text-[#264065] lg:text-[40px]"
                >
                  Conçu pour la précision quotidienne de votre magasin d&apos;optique.
                </h2>
              </div>
              <p className="max-w-[24rem] text-[15px] leading-[1.65] text-[#64748B]">
                Pas de précommande à l&apos;aveugle ni de circuit opaque. Chaque étape de notre
                distribution est pensée pour sécuriser votre stock et vos marges.
              </p>
            </div>

            {/* Natural auto-row Bento Grid — eliminates empty vertical voids */}
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {/* BENTO BOX 1 (col-span-2): Stock Réel à Fès — Dense 2-col layout with Morocco dispatch schedule */}
              <article
                data-bento-item
                className="relative grid grid-cols-1 gap-6 overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:scale-[1.01] hover:border-[#10B981] md:col-span-2 lg:grid-cols-[1.12fr_0.88fr] lg:p-8"
              >
                <div className="flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#264065]">
                        <Warehouse className="size-5" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#FAF9F6] px-3 py-1 font-mono text-[11px] font-medium text-[#264065]">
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

                    <h3 className="font-display mt-5 text-[24px] leading-tight font-bold tracking-[-0.02em] text-[#264065] lg:text-[26px]">
                      Stock Réel à Fès
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#64748B]">
                      Notre dépôt central à Fès est approvisionné en continu par circuit officiel.
                      Ce que vous commandez est disponible immédiatement sur étagère et expédié
                      partout au Maroc.
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                      {STOCK_GUARANTEES.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] leading-5 font-medium text-[#264065]"
                        >
                          <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#E6F4F1] text-[#10B981]">
                            <Check className="size-2.5" strokeWidth={2.5} aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Dispatch Corridor Strip */}
                  <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
                    {DISPATCH_CORRIDORS.map((corridor) => (
                      <div key={corridor.city} className="bg-[#FAF9F6] px-3 py-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#64748B]">
                          {corridor.role}
                        </p>
                        <p className="mt-1 text-[13px] font-semibold text-[#264065]">
                          {corridor.city}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-[#10B981]">
                          {corridor.delay}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Live Morocco Dispatch Timetable (Zero duplicate photo, zero dead space) */}
                <div className="flex flex-col justify-between rounded-xl border border-[#CBE7E0] bg-[#F4FAF8] p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#CBE7E0]/80 pb-3.5">
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#10B981]">
                          HUB LOGISTIQUE · FÈS
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#264065]">
                          Délais d&apos;expédition par ville
                        </p>
                      </div>
                      <Truck
                        className="size-4 shrink-0 text-[#264065]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>

                    <ul className="mt-3 divide-y divide-[#CBE7E0]/60">
                      {CITY_DISPATCH_SCHEDULE.map((row) => (
                        <li key={row.city}>
                          <Link
                            href={row.href}
                            className="group flex items-center justify-between gap-2 py-2.5 text-[13px] transition-colors hover:text-[#10B981]"
                          >
                            <span className="font-medium text-[#264065] group-hover:text-[#10B981]">
                              {row.city}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#10B981] ring-1 ring-[#CBE7E0]">
                              {row.delay}
                              <ArrowUpRight
                                className="size-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 rounded-lg bg-[#264065] px-3.5 py-2.5 text-white">
                    <p className="text-[11.5px] leading-4 font-medium text-[#A9D6CD]">
                      31+ références en stock réel
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-white">
                      Commande validée avant 15h → départ le jour même
                    </p>
                  </div>
                </div>
              </article>

              {/* BENTO BOX 2 (col-span-1): Traçabilité 100% — Unclipped razor-sharp product visual */}
              <article
                id="qualite"
                data-bento-item
                className="scroll-mt-24 flex flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-[#264065] bg-[#264065] p-7 text-white transition-all duration-300 hover:scale-[1.01] hover:border-[#10B981] md:col-span-1 lg:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#A9D6CD]">
                      <ShieldCheck className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A9D6CD]">
                      LOT · CE · EXP
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-[22px] leading-tight font-bold tracking-[-0.02em] text-white">
                    Traçabilité 100%
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-slate-200">
                    Dispositifs médicaux enregistrés et importés par circuit agréé. Contrôle
                    systématique à chaque réception.
                  </p>
                </div>

                {/* Unclipped crisp square-proportioned preview */}
                <div className="space-y-3.5">
                  <div className="overflow-hidden rounded-xl border border-white/15 bg-[#DCEEF8] p-1.5">
                    <img
                      src={QUALITY_TRACEABILITY_IMAGE}
                      alt="Boîte Aqua Light HM avec numéro de lot, date de péremption et marquage CE vérifiés"
                      loading="lazy"
                      decoding="async"
                      className="aspect-square max-h-[210px] w-full rounded-lg object-contain"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {TRACEABILITY_CHECKS.map((check) => (
                      <span
                        key={check}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white"
                      >
                        <Check
                          className="size-3 text-[#A9D6CD]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        {check}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#A9D6CD] transition-colors hover:text-white"
                  >
                    <span>Notre démarche qualité</span>
                    <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* BENTO BOX 3 (col-span-1): Prominent Editorial Owner Portrait + 20+ Ans d'Expertise */}
              <article
                id="dirigeant"
                data-bento-item
                className="flex flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-slate-200 bg-[#EBF5F2]/80 p-6 transition-all duration-300 hover:scale-[1.01] hover:border-[#10B981] md:col-span-1 lg:p-7"
              >
                {/* Prominent Editorial Portrait of Imad Chenouni */}
                <div className="relative overflow-hidden rounded-xl border border-white/80 bg-white">
                  <img
                    src={FOUNDER_PORTRAIT_IMAGE}
                    alt="Imad Chenouni, Gérant de WordOptique"
                    loading="lazy"
                    decoding="async"
                    className="h-[215px] w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/70 bg-white/88 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#264065] backdrop-blur-md">
                    DIRECTION OPTICIEN
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-[22px] leading-snug font-bold tracking-[-0.02em] text-[#264065]">
                    <span data-bento-counter="20">20</span>+ Ans d&apos;Expertise
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#64748B]">
                    Dirigé par{" "}
                    <strong className="font-semibold text-[#264065]">Imad Chenouni</strong>,
                    opticien-optométriste : une connaissance directe du terrain dédiée exclusivement
                    aux opticiens et optométristes.
                  </p>
                </div>

                <p className="border-t border-slate-200/90 pt-3.5 text-[12.5px] font-semibold text-[#264065]">
                  Imad Chenouni · Opticien-Optométriste
                </p>
              </article>

              {/* BENTO BOX 4 (col-span-2): Prix Dégressifs Transparents */}
              <article
                data-bento-item
                className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:scale-[1.01] hover:border-[#10B981] md:col-span-2 lg:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#264065]">
                      <TrendingDown className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <Link
                      href="/catalogue-pro"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-slate-200 bg-[#FAF9F6] px-4 text-xs font-semibold text-[#264065] transition-colors hover:border-[#264065]"
                    >
                      <span>Explorer les 32 références</span>
                      <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>

                  <h3 className="font-display mt-5 text-[24px] leading-tight font-bold tracking-[-0.02em] text-[#264065] lg:text-[26px]">
                    Prix Dégressifs Transparents
                  </h3>
                  <p className="mt-2.5 max-w-[38rem] text-[14.5px] leading-[1.68] text-[#64748B]">
                    Grille tarifaire B2B confidentielle pour préserver vos marges en magasin, avec
                    remises par palier dès 10 boîtes et conditions dédiées aux volumes récurrents.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      "Mixage libre des marques",
                      "Facturation pro conforme",
                      "Aucun tarif affiché au grand public",
                    ].map((perk) => (
                      <span
                        key={perk}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#264065]"
                      >
                        <Check
                          className="size-3 text-[#10B981]"
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                        {perk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {PRICING_TIERS.map((item) => (
                    <div
                      key={item.tier}
                      className="rounded-xl border border-slate-200/90 bg-[#FAF9F6] p-4"
                    >
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
                        {item.tier}
                      </p>
                      <p className="mt-1.5 text-sm font-bold text-[#264065]">{item.volume}</p>
                      <p className="mt-1 text-xs leading-5 text-[#64748B]">{item.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4">
                  <p className="text-xs text-[#64748B]">
                    Tarifs communiqués uniquement aux professionnels de l&apos;optique.
                  </p>
                  <a
                    href={HERO_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#10B981] transition-colors hover:text-[#059669]"
                  >
                    <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Recevoir la grille sur WhatsApp</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 3. BRAND SHOWCASE — TIGHT, SCANNABLE GRAYSCALE ARCHITECTURAL GRID */}
        <section
          ref={brandsRef}
          id="marques"
          aria-labelledby="brands-title"
          className="scroll-mt-20 border-y border-slate-200 bg-white py-20 lg:py-28"
        >
          <div className="mx-auto w-full max-w-[1200px] px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[38rem]">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
                  CATALOGUE PROFESSIONNEL
                </p>
                <h2
                  id="brands-title"
                  className="font-display mt-3 text-[30px] leading-[1.12] font-bold tracking-[-0.025em] text-[#264065] lg:text-[40px]"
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
            <div className="mt-12">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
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
                    href={
                      brand.slug === "energy-lens-color"
                        ? "/energy-color"
                        : `/catalogue-pro?marque=${encodeURIComponent(brand.slug)}`
                    }
                    data-brand-cell
                    className="group relative flex min-h-[148px] flex-col justify-between bg-[#FAF9F6] p-6 transition-colors duration-300 hover:bg-white"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#64748B] transition-colors duration-300 group-hover:border-[#10B981]/40 group-hover:text-[#10B981]">
                        <span className="size-1.5 rounded-full bg-[#10B981]" />
                        {BRAND_CATEGORY_TAGS[brand.slug] ?? "Exclusif"}
                      </span>
                      <ArrowUpRight
                        className="size-4 text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="my-3.5">
                      <span
                        className={`font-display block text-[21px] leading-tight text-slate-400 grayscale transition-all duration-300 group-hover:text-[#264065] group-hover:grayscale-0 ${
                          BRAND_WORDMARK_STYLES[brand.slug] ?? "font-bold"
                        }`}
                      >
                        {brand.name}
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-[#64748B] transition-colors duration-300 group-hover:text-[#264065]">
                      {brand.detail}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Partner Brands Band */}
            <div className="mt-10">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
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
                    className="group flex min-h-[126px] flex-col justify-between bg-white p-5 transition-colors duration-300 hover:bg-[#FAF9F6]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-slate-400 transition-colors duration-300 group-hover:text-[#264065]">
                        {BRAND_CATEGORY_TAGS[brand.slug] ?? "Partenaire"}
                      </span>
                      <ArrowUpRight
                        className="size-3.5 text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <span
                      className={`font-display my-2.5 block text-[19px] leading-tight text-slate-400 grayscale transition-all duration-300 group-hover:text-[#264065] group-hover:grayscale-0 ${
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
                  className="group flex min-h-[126px] flex-col justify-between bg-[#264065] p-5 text-white transition-colors duration-300 hover:bg-[#1E3454]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A9D6CD]">
                    CATALOGUE PRO
                  </span>
                  <span className="font-display my-2.5 inline-flex items-center gap-2 text-[17px] font-semibold">
                    <span>Toutes les fiches</span>
                    <ArrowRight
                      className="size-4 text-[#A9D6CD] transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <p className="text-xs leading-5 text-slate-300">
                    Paramètres techniques &amp; devis WhatsApp
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. HOW TO ORDER — GSAP SEQUENCED B2B ORDER FLOW */}
        <section
          ref={stepsRef}
          id="etapes"
          aria-labelledby="steps-title"
          className="scroll-mt-20 mx-auto w-full max-w-[1200px] px-6 py-20 lg:py-28"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[38rem]">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
                PARCOURS DE COMMANDE B2B
              </p>
              <h2
                id="steps-title"
                className="font-display mt-3 text-[30px] leading-[1.12] font-bold tracking-[-0.025em] text-[#264065] lg:text-[40px]"
              >
                Comment commander chez WordOptique
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-[#264065] lg:self-auto">
              <Clock className="size-3.5 text-[#10B981]" strokeWidth={1.75} aria-hidden="true" />
              <span>Interlocuteur dédié : Imad · Lun–Ven, 9h–18h</span>
            </div>
          </div>

          {/* Connected Visual Pipeline */}
          <div className="relative mt-14">
            {/* Desktop horizontal flow conduit rail (Node 1 -> Node 2 -> Node 3) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[22px] right-[16.66%] left-[16.66%] hidden h-[2px] md:block"
            >
              {/* Subtle base track */}
              <div className="absolute inset-0 bg-slate-200" />
              {/* Segment 1 -> 2 animated fill */}
              <div
                data-flow-seg="1"
                className="absolute top-0 bottom-0 left-0 w-1/2 origin-left bg-gradient-to-r from-[#264065] to-[#10B981] will-change-transform"
              />
              {/* Segment 2 -> 3 animated fill */}
              <div
                data-flow-seg="2"
                className="absolute top-0 right-0 bottom-0 w-1/2 origin-left bg-gradient-to-r from-[#10B981] to-[#10B981] will-change-transform"
              />
              {/* Continuous traveling flow packet glow */}
              <span
                data-flow-pulse
                className="absolute top-1/2 -ml-3 h-2 w-6 -translate-y-1/2 rounded-full bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.85)] will-change-transform"
              />
            </div>

            {/* Mobile vertical flow conduit rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 bottom-6 left-[21px] w-[2px] bg-slate-200 md:hidden"
            >
              <div
                data-flow-mobile
                className="h-full w-full origin-top bg-gradient-to-b from-[#264065] via-[#10B981] to-[#10B981] will-change-transform"
              />
            </div>

            <ol className="relative z-10 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
              {/* FLOW STAGE 1: WhatsApp Request */}
              <li
                data-step-item
                className="relative flex items-start gap-4 md:flex-col md:items-stretch md:gap-5"
              >
                <div className="flex shrink-0 items-center justify-center md:justify-center">
                  <div
                    data-flow-node
                    className="relative z-10 flex size-11 items-center justify-center rounded-full border-4 border-[#FAF9F6] bg-[#264065] text-white shadow-xs"
                  >
                    <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-[#10B981]">
                  {/* Tangible WhatsApp Message Preview */}
                  <div className="rounded-xl border border-[#CBE7E0] bg-[#F4FAF8] p-3.5">
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                      <span className="inline-flex items-center gap-1.5 text-[#10B981]">
                        <span className="size-1.5 rounded-full bg-[#10B981]" />
                        Message Pro
                      </span>
                      <span className="font-mono">01 / DÉPART</span>
                    </div>
                    <p className="mt-2 rounded-lg rounded-tl-xs bg-white px-3 py-2 text-xs leading-[1.5] text-[#264065] ring-1 ring-slate-200/80">
                      « Bonjour, opticien à Rabat. Je souhaite le catalogue Energy Lens &amp; Aqua
                      Light HM. »
                    </p>
                    <p className="mt-1.5 text-right font-mono text-[10px] text-[#10B981]">
                      ✓✓ Envoyé sur WhatsApp
                    </p>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-[19px] leading-snug font-bold tracking-[-0.02em] text-[#264065]">
                      {ORDER_STEPS[0].title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#64748B]">
                      {ORDER_STEPS[0].description}
                    </p>
                  </div>
                </div>
              </li>

              {/* FLOW STAGE 2: Pro Catalog & Tiered Pricing */}
              <li
                data-step-item
                className="relative flex items-start gap-4 md:flex-col md:items-stretch md:gap-5"
              >
                <div className="flex shrink-0 items-center justify-center md:justify-center">
                  <div
                    data-flow-node
                    className="relative z-10 flex size-11 items-center justify-center rounded-full border-4 border-[#FAF9F6] bg-[#264065] text-white shadow-xs"
                  >
                    <Layers className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-[#10B981]">
                  {/* Tangible Pro Catalog & Tariff Sheet Preview */}
                  <div className="rounded-xl border border-slate-200/90 bg-[#FAF9F6] p-3.5">
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                      <span className="text-[#264065]">Grille Tarifaire B2B</span>
                      <span className="font-mono text-[#10B981]">02 / DEVIS</span>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      <div className="flex items-center justify-between rounded-md bg-white px-2.5 py-1.5 text-xs ring-1 ring-slate-200/80">
                        <span className="font-semibold text-[#264065]">Energy Lens · 31+ réf.</span>
                        <span className="font-mono text-[10px] font-semibold text-[#10B981]">
                          Palier 10+
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-md bg-white px-2.5 py-1.5 text-xs ring-1 ring-slate-200/80">
                        <span className="font-semibold text-[#264065]">Aqua Light HM &amp; GP</span>
                        <span className="font-mono text-[10px] font-semibold text-[#264065]">
                          En stock
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-[19px] leading-snug font-bold tracking-[-0.02em] text-[#264065]">
                      {ORDER_STEPS[1].title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#64748B]">
                      {ORDER_STEPS[1].description}
                    </p>
                  </div>
                </div>
              </li>

              {/* FLOW STAGE 3: Packed & Dispatched from Fès */}
              <li
                data-step-item
                className="relative flex items-start gap-4 md:flex-col md:items-stretch md:gap-5"
              >
                <div className="flex shrink-0 items-center justify-center md:justify-center">
                  <div
                    data-flow-node
                    className="relative z-10 flex size-11 items-center justify-center rounded-full border-4 border-[#FAF9F6] bg-[#10B981] text-white shadow-xs"
                  >
                    <Truck className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#264065] bg-[#264065] p-5 text-white transition-all duration-300 hover:border-[#10B981]">
                  {/* Tangible Dispatch Route Ticket Preview */}
                  <div className="rounded-xl border border-white/15 bg-white/10 p-3.5">
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.08em] text-[#A9D6CD]">
                      <span>Expédition Directe</span>
                      <span className="font-mono">03 / LIVRAISON</span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2 text-xs font-bold text-white">
                      <span className="rounded-md bg-white/15 px-2 py-1 font-mono text-[11px]">
                        FÈS
                      </span>
                      <span className="flex-1 border-t border-dashed border-[#A9D6CD]/70" />
                      <ArrowRight
                        className="size-3.5 shrink-0 text-[#10B981]"
                        strokeWidth={2.25}
                        aria-hidden="true"
                      />
                      <span className="rounded-md bg-[#10B981] px-2 py-1 font-mono text-[11px] text-white">
                        MAGASIN
                      </span>
                    </div>
                    <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-[#A9D6CD]">
                      <Check
                        className="size-3 text-[#10B981]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      Lot &amp; marquage CE vérifiés · 24–48h
                    </p>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-[19px] leading-snug font-bold tracking-[-0.02em] text-white">
                      {ORDER_STEPS[2].title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-slate-200">
                      {ORDER_STEPS[2].description}
                    </p>
                  </div>
                </div>
              </li>
            </ol>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_LINKS.howToOrder}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#10B981] px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#059669]"
            >
              <MessageCircle className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Démarrer ma commande sur WhatsApp</span>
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
          className="border-t border-slate-200 bg-white py-20 lg:py-24"
        >
          <div data-section-reveal className="mx-auto max-w-[800px] px-6">
            <p className="text-center font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#10B981]">
              QUESTIONS FRÉQUENTES
            </p>
            <h2
              id="faq-title"
              className="font-display mt-3 text-center text-[30px] leading-[1.15] font-bold tracking-[-0.025em] text-[#264065] lg:text-[38px]"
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
        <section aria-labelledby="final-cta-title" className="bg-[#264065] px-6 py-20 text-white">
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

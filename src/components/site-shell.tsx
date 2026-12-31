"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Clock3, Mail, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CITY_NAV_LINKS } from "@/lib/city-pages";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  HEAD_OFFICE_ADDRESS,
  HEAD_OFFICE_PHONES,
  WHATSAPP_HREF,
  WHATSAPP_LINKS,
  WHATSAPP_MICRO_COPY,
} from "@/lib/contact-links";
import type { BrandItem } from "@/lib/wordoptique-content";

type SiteLink = {
  label: string;
  to: "/" | "/catalogue-pro" | "/energy-color" | "/contact";
  hash?: string;
};

const siteLinks: SiteLink[] = [
  { label: "Nos marques", to: "/", hash: "marques" },
  { label: "Catalogue", to: "/catalogue-pro" },
  { label: "Energy Color", to: "/energy-color" },
  { label: "Qualité & Réglementation", to: "/", hash: "qualite" },
  { label: "Contact", to: "/contact" },
];

function SiteNavigationLink({
  item,
  onClick,
  className,
}: {
  item: SiteLink;
  onClick?: () => void;
  className: string;
}) {
  const href = item.hash ? `${item.to}#${item.hash}` : item.to;

  return (
    <Link href={href} {...(onClick ? { onClick } : {})} className={className}>
      {item.label}
    </Link>
  );
}

export function WhatsAppButton({
  children = "Commander sur WhatsApp",
  className = "",
  href = WHATSAPP_HREF,
  ariaLabel,
  onClick,
}: {
  children?: ReactNode;
  className?: string;
  href?: string | null;
  ariaLabel?: string;
  onClick?: () => void;
}) {
  const classes = `h-12 rounded-lg bg-[#25D366] px-6 text-base font-semibold text-white shadow-xs transition-all duration-200 ease-out hover:scale-[1.02] hover:bg-[#1ebe5d] hover:shadow-md ${className}`;

  return (
    <Button asChild size="lg" className={classes}>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={onClick}
        >
          <MessageCircle aria-hidden="true" />
          {children}
        </a>
      ) : (
        <Link
          href="/contact"
          {...(ariaLabel ? { "aria-label": ariaLabel } : {})}
          {...(onClick ? { onClick } : {})}
        >
          <MessageCircle aria-hidden="true" />
          {children}
        </Link>
      )}
    </Button>
  );
}

export function WhatsAppMicroCopy({
  className = "",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const colorClass = variant === "dark" ? "text-primary-foreground/85" : "text-[#475467]";

  return (
    <p className={`text-[12px] leading-snug not-italic ${colorClass} ${className}`}>
      {WHATSAPP_MICRO_COPY}
    </p>
  );
}

export function CallButton({
  children = "Appeler",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  const classes = `h-12 rounded-lg bg-primary px-6 text-base font-semibold text-primary-foreground shadow-xs transition-all duration-200 ease-out hover:bg-primary-hover hover:shadow-md ${className}`;

  return (
    <Button asChild size="lg" className={classes}>
      {CONTACT_PHONE_HREF ? (
        <a href={CONTACT_PHONE_HREF}>
          <Phone aria-hidden="true" />
          {children}
        </a>
      ) : (
        <Link href="/contact">
          <Phone aria-hidden="true" />
          {children}
        </Link>
      )}
    </Button>
  );
}

export function PhoneNumber({ className = "" }: { className?: string }) {
  if (CONTACT_PHONE_HREF) {
    return (
      <a href={CONTACT_PHONE_HREF} className={className}>
        {CONTACT_PHONE_DISPLAY}
      </a>
    );
  }

  return <span className={className}>{CONTACT_PHONE_DISPLAY}</span>;
}

export function BrandCard({
  brand,
  variant = "partner",
}: {
  brand: BrandItem;
  variant?: "exclusive" | "partner";
}) {
  const isExclusive = variant === "exclusive";

  return (
    <Link
      href={`/catalogue-pro?marque=${encodeURIComponent(brand.slug)}`}
      data-reveal-item
      className={`group flex flex-col items-center justify-center rounded-[8px] border bg-white text-center shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
        isExclusive
          ? "border-[#00A99D] p-8 ring-1 ring-[#00A99D]/15"
          : "border-[#E4E7EC] p-6 hover:border-[#0B3B6F]"
      }`}
    >
      <div className="flex min-h-[48px] min-w-[120px] max-w-full items-center justify-center rounded-[6px] bg-[#F2F4F7] px-3 py-2 text-center text-[15px] leading-[1.2] font-bold text-[#101828] transition-colors duration-300 group-hover:text-[#0B3B6F]">
        {brand.name}
      </div>
      <p
        className={`mt-4 text-center text-[#475467] ${
          isExclusive ? "text-[15px] leading-[1.6]" : "text-[13px] leading-[1.6]"
        }`}
      >
        {brand.detail}
      </p>
    </Link>
  );
}

export function StickyMobileActionBar() {
  const pathname = usePathname();

  // Homepage and Energy Color page render their own GSAP sticky / quick-order bars
  if (pathname === "/" || pathname === "/energy-color") {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Actions rapides"
      className="fixed right-0 bottom-0 left-0 z-50 border-t border-slate-200/90 bg-white/85 px-3 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-2 gap-2">
        <a
          href={CONTACT_PHONE_HREF}
          aria-label="Appeler WordOptique"
          className="flex h-[52px] w-full items-center justify-center rounded-[8px] bg-[#0B3B6F] text-[14px] font-semibold text-white transition-colors hover:bg-[#092f59]"
        >
          📞 Appeler
        </a>
        <a
          href={WHATSAPP_LINKS.stickyBar ?? undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter WordOptique sur WhatsApp"
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#25D366] text-[14px] font-semibold text-white transition-colors hover:bg-[#1ebe5d]"
        >
          <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [zonesOpen, setZonesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const zonesRef = useRef<HTMLDivElement>(null);
  const isHomeAtTop = pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !zonesOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setZonesOpen(false);
      }
    };

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (zonesRef.current && !zonesRef.current.contains(event.target as Node)) {
        setZonesOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("mousedown", closeOnOutsideClick);
    };
  }, [menuOpen, zonesOpen]);

  const closeMenu = () => setMenuOpen(false);
  const closeZones = () => setZonesOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 w-full transition-all duration-300 ${
          isHomeAtTop
            ? "border-b border-transparent bg-transparent shadow-none"
            : "border-b border-slate-200/90 bg-white/88 shadow-xs backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-20 w-full max-w-[1200px] items-center justify-between px-6">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center opacity-100 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none"
            aria-label="WordOptique, accueil"
          >
            <img
              src="/wordoptique-logo.png"
              alt="Logo WordOptique"
              loading="lazy"
              decoding="async"
              className="h-[32px] w-auto object-contain"
            />
          </Link>

          <nav
            className="hidden items-center justify-center gap-6 lg:flex xl:gap-8"
            aria-label="Navigation principale"
          >
            {siteLinks.slice(0, 4).map((item) => (
              <SiteNavigationLink
                key={`${item.to}${item.hash ?? ""}`}
                item={item}
                className="whitespace-nowrap text-[15px] leading-none font-medium text-[#475467] transition-colors hover:text-[#0B3B6F]"
              />
            ))}

            <div ref={zonesRef} className="relative flex items-center">
              <button
                type="button"
                aria-expanded={zonesOpen}
                aria-haspopup="true"
                aria-controls="cities-menu"
                onClick={() => setZonesOpen((open) => !open)}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[15px] leading-none font-medium text-[#475467] transition-colors hover:text-[#0B3B6F]"
              >
                <span>Villes</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`size-4 transition-transform duration-200 ${zonesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {zonesOpen && (
                <div
                  id="cities-menu"
                  role="menu"
                  className="absolute top-full left-0 z-50 mt-3 w-60 rounded-[8px] border border-[#E4E7EC] bg-white p-3 shadow-lg"
                >
                  {CITY_NAV_LINKS.map((cityLink) => (
                    <Link
                      key={cityLink.slug}
                      href={cityLink.path}
                      role="menuitem"
                      onClick={closeZones}
                      className="flex items-center justify-between rounded-[6px] px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-[#F2F4F7] hover:text-[#0B3B6F]"
                    >
                      <span>{cityLink.city}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {siteLinks.slice(4).map((item) => (
              <SiteNavigationLink
                key={`${item.to}${item.hash ?? ""}`}
                item={item}
                className="whitespace-nowrap text-[15px] leading-none font-medium text-[#475467] transition-colors hover:text-[#0B3B6F]"
              />
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-8 md:flex">
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex items-center gap-2 whitespace-nowrap text-[15px] font-semibold text-[#264065] transition-opacity hover:opacity-80"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
              <WhatsAppButton
                href={WHATSAPP_LINKS.header}
                className="h-auto rounded-[8px] px-5 py-[10px] text-[14px] leading-none"
              >
                WhatsApp
              </WhatsAppButton>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-11 shrink-0 lg:hidden"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-[#E4E7EC] bg-white px-4 py-5 shadow-md sm:px-6 lg:hidden"
            aria-label="Navigation mobile"
          >
            <div className="mx-auto flex w-full max-w-[75rem] flex-col items-stretch gap-1">
              {siteLinks.slice(0, 3).map((item) => (
                <SiteNavigationLink
                  key={`${item.to}${item.hash ?? ""}`}
                  item={item}
                  onClick={closeMenu}
                  className="rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-[#F2F4F7] hover:text-[#0B3B6F]"
                />
              ))}

              <div className="mt-1 border-y border-border/70 py-2">
                <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.05em] text-[#00A99D]">
                  Villes
                </p>
                {CITY_NAV_LINKS.map((cityLink) => (
                  <Link
                    key={cityLink.slug}
                    href={cityLink.path}
                    onClick={closeMenu}
                    className="block rounded-md px-3 py-2.5 text-base font-medium text-foreground transition-colors hover:bg-[#F2F4F7] hover:text-[#0B3B6F]"
                  >
                    {cityLink.city}
                  </Link>
                ))}
              </div>

              {siteLinks.slice(4).map((item) => (
                <SiteNavigationLink
                  key={`${item.to}${item.hash ?? ""}`}
                  item={item}
                  onClick={closeMenu}
                  className="rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-[#F2F4F7] hover:text-[#0B3B6F]"
                />
              ))}
            </div>
          </nav>
        )}
      </header>
      <div className="h-20" aria-hidden="true" />
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="mx-auto grid w-full max-w-[75rem] gap-10 px-6 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <Link
            href="/"
            aria-label="WordOptique, accueil"
            className="inline-flex items-center opacity-100 transition-opacity duration-200 hover:opacity-80"
          >
            <img
              src="/wordoptique-logo.png"
              alt="Logo WordOptique"
              loading="lazy"
              decoding="async"
              className="h-[48px] w-auto object-contain brightness-0 invert"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-[1.375rem] text-footer-muted">
            Distributeur B2B de lentilles de contact au Maroc et en Afrique.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-footer-foreground">Navigation</h2>
          <ul className="mt-4 space-y-3">
            {siteLinks.map((item) => (
              <li key={`${item.to}${item.hash ?? ""}`}>
                <SiteNavigationLink
                  item={item}
                  className="footer-link-underline text-sm leading-[1.6] text-footer-muted transition-colors hover:text-footer-foreground"
                />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-footer-foreground">Villes</h2>
          <ul className="mt-4 space-y-3">
            {CITY_NAV_LINKS.map((cityLink) => (
              <li key={cityLink.slug}>
                <Link
                  href={cityLink.path}
                  className="footer-link-underline text-sm leading-[1.6] text-footer-muted transition-colors hover:text-footer-foreground"
                >
                  Lentilles à {cityLink.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-footer-foreground">Contact</h2>
          <address className="mt-4 space-y-3 text-sm leading-[1.6] text-footer-muted not-italic">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>Siège social : {HEAD_OFFICE_ADDRESS}</span>
            </p>
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#00A99D]"
              >
                <Phone className="size-3.5" />
              </span>
              <div className="space-y-1">
                <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <span className="font-medium text-footer-foreground">Siège :</span>
                  <a
                    href={HEAD_OFFICE_PHONES[0].href}
                    className="footer-link-underline whitespace-nowrap transition-colors hover:text-footer-foreground"
                  >
                    {HEAD_OFFICE_PHONES[0].display}
                  </a>
                  <span aria-hidden="true">/</span>
                  <a
                    href={HEAD_OFFICE_PHONES[1].href}
                    className="footer-link-underline whitespace-nowrap transition-colors hover:text-footer-foreground"
                  >
                    {HEAD_OFFICE_PHONES[1].display}
                  </a>
                </p>
                <p className="flex flex-wrap items-center gap-x-1.5">
                  <span className="font-medium text-footer-foreground">Gérant :</span>
                  <a
                    href={CONTACT_PHONE_HREF}
                    className="footer-link-underline whitespace-nowrap transition-colors hover:text-footer-foreground"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </p>
              </div>
            </div>
            <p className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white"
              >
                <MessageCircle className="size-3.5" />
              </span>
              <a
                href={WHATSAPP_LINKS.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link-underline font-medium text-footer-muted transition-colors hover:text-[#25D366]"
              >
                WhatsApp : {CONTACT_PHONE_DISPLAY}
              </a>
            </p>
            <p className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <a
                href="mailto:contact@wordoptique.com"
                className="footer-link-underline break-all transition-colors hover:text-footer-foreground"
              >
                contact@wordoptique.com
              </a>
            </p>
            <p className="flex items-start gap-3">
              <Clock3 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>Lun–Ven, 9h–18h</span>
            </p>
          </address>
        </div>

        <div>
          <h2 id="informations-legales" className="text-sm font-semibold text-footer-foreground">
            Informations légales
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-[1.6] text-footer-muted">
            {["Mentions légales", "Politique de confidentialité", "CGV"].map((label) => (
              <li key={label}>
                <a
                  href="#informations-legales"
                  className="footer-link-underline transition-colors hover:text-footer-foreground"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-footer-foreground/15">
        <div className="mx-auto flex w-full max-w-[75rem] flex-col gap-3 px-6 pt-6 pb-8 text-xs leading-5 text-footer-muted md:pb-6">
          <p>
            Les lentilles de contact sont des dispositifs médicaux. Vente réservée aux
            professionnels de l'optique.
          </p>
          <p>© 2026 WordOptique. Tous droits réservés. — RC : XXXXXX — ICE : XXXXXXXXXXXXXXX</p>
        </div>
      </div>
    </footer>
  );
}

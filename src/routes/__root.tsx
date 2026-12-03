import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteFooter, SiteHeader, StickyMobileActionBar } from "@/components/site-shell";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route, / included, sets its own page-specific head metadata.
    // Never add og:image or twitter:image here: child pages should own their previews.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title:
          "WordOptique — Distributeur B2B de lentilles de contact au Maroc | WhatsApp 06 79 61 36 53",
      },
      {
        name: "description",
        content:
          "Distributeur B2B de lentilles de contact au Maroc et en Afrique. Marques officielles, stock réel à Fès, traçabilité réglementaire. Catalogue et prix par WhatsApp — réponse sous 24h.",
      },
      {
        property: "og:title",
        content:
          "WordOptique — Distributeur B2B de lentilles de contact au Maroc | WhatsApp 06 79 61 36 53",
      },
      {
        property: "og:description",
        content:
          "Distributeur B2B de lentilles de contact au Maroc et en Afrique. Marques officielles, stock réel à Fès, traçabilité réglementaire. Catalogue et prix par WhatsApp — réponse sous 24h.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr-FR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

export function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { resolvedHref, hash } = useRouterState({
    select: (state) => ({
      resolvedHref: state.resolvedLocation?.href ?? state.location.href,
      hash: state.resolvedLocation?.hash ?? state.location.hash,
    }),
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const observed = new WeakSet<HTMLElement>();

    const revealElement = (section: HTMLElement) => {
      section.classList.add("is-visible");
      observer.unobserve(section);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            revealElement(entry.target as HTMLElement);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" },
    );

    const scanSections = () => {
      const sections = document.querySelectorAll<HTMLElement>("[data-reveal]");
      if (sections.length === 0) return;

      document.documentElement.classList.add("motion-ready");

      sections.forEach((section) => {
        if (section.classList.contains("is-visible")) return;

        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98) {
          revealElement(section);
        } else if (!observed.has(section)) {
          observed.add(section);
          observer.observe(section);
        }
      });
    };

    scanSections();

    let mutationObserver: MutationObserver | null = null;
    if ("MutationObserver" in window) {
      mutationObserver = new MutationObserver(() => {
        scanSections();
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    const onViewportChange = () => scanSections();
    window.addEventListener("scroll", onViewportChange, { passive: true });
    window.addEventListener("resize", onViewportChange, { passive: true });

    return () => {
      mutationObserver?.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", onViewportChange);
      window.removeEventListener("resize", onViewportChange);
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    let raf2 = 0;

    const revealVisibleAndHashTarget = () => {
      if (hash) {
        const target = document.getElementById(hash);
        const revealContainer = target?.closest<HTMLElement>("[data-reveal]");
        if (revealContainer) {
          revealContainer.classList.add("is-visible");
        }
      }

      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98) {
          section.classList.add("is-visible");
        }
      });
    };

    const raf1 = window.requestAnimationFrame(() => {
      revealVisibleAndHashTarget();
      raf2 = window.requestAnimationFrame(revealVisibleAndHashTarget);
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [resolvedHref, hash]);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div className="min-h-screen bg-background font-sans text-foreground">
        <SiteHeader />
        <Outlet />
        <SiteFooter />
        <StickyMobileActionBar />
      </div>
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}

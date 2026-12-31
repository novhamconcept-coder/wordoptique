import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";

import "@/styles.css";
import { ScrollRevealObserver } from "@/components/scroll-reveal-observer";
import { SiteFooter, SiteHeader, StickyMobileActionBar } from "@/components/site-shell";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = process.env["NEXT_PUBLIC_SITE_URL"] || "https://wordoptique.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "WordOptique — Distributeur B2B de lentilles de contact au Maroc | WhatsApp 06 79 61 36 53",
    template: "%s",
  },
  description:
    "Distributeur B2B de lentilles de contact au Maroc et en Afrique. Marques officielles, stock réel à Fès, traçabilité réglementaire. Catalogue et prix par WhatsApp — réponse sous 24h.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "WordOptique",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    apple: [{ url: "/favicon.png" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr-FR" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <div className="min-h-screen bg-background font-sans text-foreground">
          <SiteHeader />
          {children}
          <SiteFooter />
          <StickyMobileActionBar />
        </div>
        <ScrollRevealObserver />
        <Toaster position="top-right" />
      </body>
    </html>
  );
}

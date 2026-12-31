"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollRevealObserver() {
  const pathname = usePathname();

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
      const rawHash = window.location.hash.replace(/^#/, "");
      if (rawHash) {
        const target = document.getElementById(rawHash);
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
  }, [pathname]);

  return null;
}

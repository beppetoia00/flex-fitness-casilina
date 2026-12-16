"use client";

import { useEffect } from "react";

/**
 * - CTA "#..." con scorrimento morbido (rispetta "riduci movimento") senza cambiare l'URL,
 *   e focus sul titolo di destinazione per chi naviga da tastiera.
 * - Comparsa allo scroll (§2.4) solo per gli elementi sotto la piega.
 */
export function PageEnhancements() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")!.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      event.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      const focusTarget = target.querySelector<HTMLElement>("[data-focus-target]") ?? target;
      focusTarget.focus({ preventScroll: true });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealState = "shown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    const fold = window.innerHeight;
    for (const el of elements) {
      if (el.getBoundingClientRect().top > fold) {
        el.dataset.revealState = "pending";
        observer.observe(el);
      }
    }
    return () => observer.disconnect();
  }, []);

  return null;
}

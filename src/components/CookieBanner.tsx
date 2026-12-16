"use client";

import { useEffect, useRef, useState } from "react";
import { cookieBanner } from "@/content";
import {
  ALL_CONSENT,
  NO_CONSENT,
  readConsent,
  subscribeConsentOpen,
  writeConsent,
  type ConsentCategories,
} from "@/lib/consent";
import { revokeTracking } from "@/lib/tracking";
import { useConsent } from "./useConsent";

type Category = keyof ConsentCategories;
const CATEGORIES: Category[] = ["statistiche", "marketing", "mappe"];

/**
 * §7 Banner cookie: "Accetta tutti" e "Rifiuta" con la stessa evidenza, "Personalizza" per categoria.
 * È nell'HTML statico (niente comparsa tardiva); chi ha già scelto non lo vede grazie allo script nel <head>.
 */
export function CookieBanner() {
  const consent = useConsent();
  const [forcedOpen, setForcedOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [draft, setDraft] = useState<ConsentCategories>(NO_CONSENT);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(
    () =>
      subscribeConsentOpen(() => {
        setDraft(readConsent()?.categories ?? NO_CONSENT);
        setCustomizing(true);
        setForcedOpen(true);
        window.requestAnimationFrame(() => titleRef.current?.focus());
      }),
    [],
  );

  const prerender = consent === undefined;
  const visible = prerender || forcedOpen || !consent || !consent.decided;

  useEffect(() => {
    const root = document.documentElement;
    if (visible && !prerender) root.setAttribute("data-cookie-banner", "open");
    else root.removeAttribute("data-cookie-banner");
  }, [visible, prerender]);

  if (!visible) return null;

  function save(categories: ConsentCategories) {
    const previous = readConsent()?.categories ?? NO_CONSENT;
    writeConsent(categories, true);
    setForcedOpen(false);
    setCustomizing(false);
    if ((previous.statistiche && !categories.statistiche) || (previous.marketing && !categories.marketing)) {
      revokeTracking(); // ritiro del consenso: cancella i cookie e ricarica
    }
  }

  const sameButton =
    "inline-flex min-h-12 items-center justify-center rounded-md border-2 border-white bg-white px-4 font-button text-lg text-flex-black transition-colors hover:bg-flex-light sm:min-w-44";

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      data-prerender={prerender ? "" : undefined}
      className="cookie-banner fixed inset-x-0 bottom-0 z-50 p-2 sm:p-4"
    >
      <div className="mx-auto max-h-[80vh] max-w-3xl overflow-y-auto rounded-lg border border-white/15 bg-flex-black-deep p-4 text-white shadow-[0_-10px_60px_rgb(0_0_0/0.6)] sm:p-6">
        <h2 id="cookie-title" ref={titleRef} tabIndex={-1} className="font-title text-xl sm:text-2xl">
          {cookieBanner.title}
        </h2>
        <p id="cookie-text" className="mt-1.5 text-[0.8125rem] leading-snug text-white/85 sm:text-sm sm:leading-relaxed">
          {cookieBanner.text}
        </p>
        <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.8125rem] sm:text-sm">
          <a href="/cookie" className="inline-flex min-h-8 items-center font-semibold underline underline-offset-2">
            {cookieBanner.policyLink}
          </a>
          {!customizing ? (
            <button
              type="button"
              className="inline-flex min-h-8 items-center font-semibold underline underline-offset-2"
              onClick={() => {
                setDraft(consent?.categories ?? NO_CONSENT);
                setCustomizing(true);
              }}
            >
              {cookieBanner.customize}
            </button>
          ) : null}
        </p>

        {customizing ? (
          <fieldset className="mt-3 space-y-2">
            <legend className="sr-only">{cookieBanner.customize}</legend>
            <div className="flex items-start gap-3 rounded-md bg-white/[0.04] p-3">
              <input id="cc-necessari" type="checkbox" checked disabled className="checkbox" />
              <label htmlFor="cc-necessari" className="text-sm">
                <span className="font-semibold">
                  {cookieBanner.categories.necessari.label} · {cookieBanner.alwaysOn}
                </span>
                <span className="block text-white/75">{cookieBanner.categories.necessari.description}</span>
              </label>
            </div>
            {CATEGORIES.map((c) => (
              <div key={c} className="flex items-start gap-3 rounded-md bg-white/[0.04] p-3">
                <input
                  id={`cc-${c}`}
                  type="checkbox"
                  className="checkbox"
                  checked={draft[c]}
                  onChange={(e) => setDraft((d) => ({ ...d, [c]: e.target.checked }))}
                />
                <label htmlFor={`cc-${c}`} className="text-sm">
                  <span className="font-semibold">{cookieBanner.categories[c].label}</span>
                  <span className="block text-white/75">{cookieBanner.categories[c].description}</span>
                </label>
              </div>
            ))}
          </fieldset>
        ) : null}

        <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:gap-3">
          <button type="button" className={sameButton} onClick={() => save(NO_CONSENT)}>
            {cookieBanner.rejectAll}
          </button>
          <button type="button" className={sameButton} onClick={() => save(ALL_CONSENT)}>
            {cookieBanner.acceptAll}
          </button>
          {customizing ? (
            <button
              type="button"
              className="col-span-2 inline-flex min-h-12 items-center justify-center rounded-md border-2 border-white/60 px-5 font-button text-lg text-white transition-colors hover:border-white"
              onClick={() => save(draft)}
            >
              {cookieBanner.save}
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

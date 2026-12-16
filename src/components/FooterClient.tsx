"use client";

import { useSyncExternalStore } from "react";
import { footer } from "@/content";
import { openConsentPreferences } from "@/lib/consent";

const noopSubscribe = () => () => {};

/** "Preferenze cookie" nel footer: riapre il banner (§4.12, §7). */
export function CookiePreferencesButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentPreferences} className={className}>
      {footer.cookiePreferences}
    </button>
  );
}

/** Anno dinamico: quello del build nell'HTML statico, aggiornato nel browser se è cambiato. */
export function FooterCopyright({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
  return <>{footer.copyright(year)}</>;
}

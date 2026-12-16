"use client";

import { useEffect } from "react";
import { NO_CONSENT } from "@/lib/consent";
import { applyConsent, trackContact, trackDirections } from "@/lib/tracking";
import { captureAttribution } from "@/lib/utm";
import { useConsent } from "./useConsent";

/** Applica il consenso agli script di tracciamento, salva gli UTM e traccia i click su telefono/WhatsApp/mappa. */
export function Trackers() {
  const consent = useConsent();

  useEffect(() => {
    captureAttribution();
  }, []);

  useEffect(() => {
    if (consent === undefined) return;
    applyConsent(consent?.categories ?? NO_CONSENT);
  }, [consent]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) trackContact("whatsapp");
      else if (href.startsWith("tel:")) trackContact("phone");
      else if (link.dataset.track === "directions") trackDirections();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

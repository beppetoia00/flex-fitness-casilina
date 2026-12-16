"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { thankYou } from "@/content";
import { setLeadPageActive } from "@/lib/tracking";

/** Nome dal parametro ?n= (solo lettere, spazi, apostrofi e trattini; max 40 caratteri). */
function cleanName(raw: string | null): string {
  if (!raw) return "";
  const name = raw.normalize("NFC").replace(/[^\p{L}\p{M}' -]/gu, "").replace(/\s+/g, " ").trim().slice(0, 40);
  return name.toLocaleUpperCase("it-IT");
}

export function ThankYouTitle() {
  const name = cleanName(useSearchParams().get("n"));
  return <>{thankYou.title(name || undefined)}</>;
}

/** Registra la pagina di ringraziamento: Lead / generate_lead / conversione Ads partono qui (§6.5). */
export function LeadConversion() {
  useEffect(() => {
    setLeadPageActive(true);
    return () => setLeadPageActive(false);
  }, []);
  return null;
}

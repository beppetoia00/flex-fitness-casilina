import { cookieBanner } from "@/content";

/** Categorie del banner cookie (§7). I "necessari" sono sempre attivi e non si salvano. */
export type ConsentCategories = { statistiche: boolean; marketing: boolean; mappe: boolean };

export type ConsentRecord = {
  v: 1;
  /** true = il visitatore ha fatto una scelta nel banner (Accetta / Rifiuta / Salva). */
  decided: boolean;
  categories: ConsentCategories;
  updatedAt: string;
  expiresAt: string;
};

export const CONSENT_KEY = "flex_consent";
const CHANGE_EVENT = "flex:consent-change";
const OPEN_EVENT = "flex:consent-open";

export const NO_CONSENT: ConsentCategories = { statistiche: false, marketing: false, mappe: false };
export const ALL_CONSENT: ConsentCategories = { statistiche: true, marketing: true, mappe: true };

let cachedRaw: string | null | undefined;
let cachedRecord: ConsentRecord | null = null;

function parse(raw: string | null): ConsentRecord | null {
  if (!raw) return null;
  try {
    const r = JSON.parse(raw);
    if (r?.v !== 1 || typeof r.categories !== "object") return null;
    if (!(Date.parse(r.expiresAt) > Date.now())) return null; // scelta scaduta dopo 6 mesi
    return {
      v: 1,
      decided: r.decided === true,
      categories: {
        statistiche: r.categories.statistiche === true,
        marketing: r.categories.marketing === true,
        mappe: r.categories.mappe === true,
      },
      updatedAt: String(r.updatedAt),
      expiresAt: String(r.expiresAt),
    };
  } catch {
    return null;
  }
}

/** Legge la scelta salvata (null = nessuna scelta o scaduta). Ritorna lo stesso oggetto finché non cambia. */
export function readConsent(): ConsentRecord | null {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(CONSENT_KEY);
  } catch {
    raw = null;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedRecord = parse(raw);
  }
  return cachedRecord;
}

export function writeConsent(categories: ConsentCategories, decided: boolean): ConsentRecord {
  const now = new Date();
  const expires = new Date(now);
  expires.setMonth(expires.getMonth() + cookieBanner.validityMonths);
  const record: ConsentRecord = {
    v: 1,
    decided,
    categories: { ...categories },
    updatedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
  } catch {
    // archiviazione non disponibile (es. navigazione privata molto restrittiva): vale solo per questa pagina
    cachedRaw = JSON.stringify(record);
    cachedRecord = record;
  }
  if (decided) document.documentElement.setAttribute("data-consent", "decided");
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return record;
}

/** Consenso alle sole mappe dal bottone "Mostra la mappa Google": non chiude il banner. */
export function grantMapsConsent(): void {
  const current = readConsent();
  writeConsent({ ...(current?.categories ?? NO_CONSENT), mappe: true }, current?.decided ?? false);
}

export function subscribeConsent(callback: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Riapre il banner (link "Preferenze cookie" nel footer). */
export function openConsentPreferences(): void {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function subscribeConsentOpen(callback: () => void): () => void {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}

/**
 * Script inline nel <head>: se la scelta è già stata fatta marca <html> prima del primo paint,
 * così il banner (presente nell'HTML statico) non lampeggia per chi ha già scelto.
 */
export const consentHeadScript = `try{var c=JSON.parse(localStorage.getItem(${JSON.stringify(
  CONSENT_KEY,
)})||"null");if(c&&c.v===1&&c.decided===true&&Date.parse(c.expiresAt)>Date.now()){document.documentElement.setAttribute("data-consent","decided")}}catch(e){}`;

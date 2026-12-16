/**
 * Tracciamento conversioni (§6.5). Regole:
 * - nessuno script prima del consenso; se la variabile d'ambiente è vuota lo script non si carica;
 * - Google (GA4 + Ads) con Consent Mode v2: default "denied", poi "update" secondo le categorie;
 * - Meta Pixel solo con il consenso "marketing".
 */
import { env } from "./env";
import type { ConsentCategories } from "./consent";
import { NO_CONSENT } from "./consent";

type Gtag = (...args: unknown[]) => void;
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: unknown;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let current: ConsentCategories = { ...NO_CONSENT };
let gtagScriptLoaded = false;
const configured = { ga4: false, ads: false };
let leadPageActive = false;

function injectScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function ensureGtag(): Gtag {
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    // gtag.js richiede l'oggetto `arguments`, non un array.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    window.gtag("js", new Date());
  }
  return window.gtag;
}

function loadMetaPixel(pixelId: string) {
  if (window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  // Navighiamo a pagina intera: niente PageView automatici sui cambi di history (evita doppioni).
  fbq.disablePushState = true;
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  injectScript("https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", pixelId);
  fbq("track", "PageView");
}

/** Applica il consenso: carica solo gli script ammessi e configurati. Idempotente. */
export function applyConsent(categories: ConsentCategories): void {
  current = { ...categories };
  const wantGa4 = categories.statistiche && !!env.ga4Id;
  const wantAds = categories.marketing && !!env.googleAdsId;

  if (wantGa4 || wantAds || window.gtag) {
    const gtag = ensureGtag();
    gtag("consent", "update", {
      analytics_storage: categories.statistiche ? "granted" : "denied",
      ad_storage: categories.marketing ? "granted" : "denied",
      ad_user_data: categories.marketing ? "granted" : "denied",
      ad_personalization: categories.marketing ? "granted" : "denied",
    });
    if ((wantGa4 || wantAds) && !gtagScriptLoaded) {
      gtagScriptLoaded = true;
      const id = wantGa4 ? env.ga4Id : env.googleAdsId;
      injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
    }
    if (wantGa4 && !configured.ga4) {
      configured.ga4 = true;
      gtag("config", env.ga4Id);
    }
    if (wantAds && !configured.ads) {
      configured.ads = true;
      gtag("config", env.googleAdsId);
    }
  }

  if (categories.marketing && env.metaPixelId) loadMetaPixel(env.metaPixelId);

  if (leadPageActive) trackLeadIfPending();
}

/** Ritiro del consenso: segnala il diniego, cancella i cookie di tracciamento e ricarica la pagina. */
export function revokeTracking(): void {
  window.gtag?.("consent", "update", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.fbq?.("consent", "revoke");
  const names = document.cookie.split(";").map((c) => c.split("=")[0].trim());
  const toDelete = names.filter((n) => /^(_ga|_gid|_gat|_gcl_|_fbp|_fbc)/.test(n));
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = [""];
  for (let i = 0; i < parts.length - 1; i++) domains.push(`; domain=.${parts.slice(i).join(".")}`);
  for (const name of toDelete) {
    for (const d of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    }
  }
  window.location.reload();
}

export function trackContact(kind: "whatsapp" | "phone"): void {
  if (current.statistiche && env.ga4Id && window.gtag) {
    window.gtag("event", kind === "whatsapp" ? "click_whatsapp" : "click_phone", { send_to: env.ga4Id });
  }
  if (current.marketing && env.metaPixelId && window.fbq) window.fbq("track", "Contact");
}

export function trackDirections(): void {
  if (current.statistiche && env.ga4Id && window.gtag) {
    window.gtag("event", "click_directions", { send_to: env.ga4Id });
  }
  if (current.marketing && env.metaPixelId && window.fbq) window.fbq("track", "FindLocation");
}

/* ----------------------------- conversione su /grazie ----------------------------- */

const LEAD_PENDING = "flex_lead_pending";
const leadSentKey = (channel: string) => `flex_lead_sent_${channel}`;

/** Chiamata dal modulo SOLO dopo un invio riuscito (mai per honeypot o visite dirette a /grazie). */
export function markLeadPending(): void {
  try {
    window.sessionStorage.setItem(LEAD_PENDING, "1");
  } catch {
    /* sessionStorage non disponibile */
  }
}

function once(channel: string, enabled: boolean, fire: () => void) {
  if (!enabled) return;
  try {
    if (window.sessionStorage.getItem(leadSentKey(channel))) return;
    fire();
    window.sessionStorage.setItem(leadSentKey(channel), "1");
  } catch {
    /* sessionStorage non disponibile */
  }
}

/** Lead (Meta), generate_lead (GA4) e conversione Ads: una volta per sessione, solo dopo un invio reale. */
export function trackLeadIfPending(): void {
  let pending = false;
  try {
    pending = window.sessionStorage.getItem(LEAD_PENDING) === "1";
  } catch {
    pending = false;
  }
  if (!pending) return;
  once("meta", current.marketing && !!env.metaPixelId && !!window.fbq, () => window.fbq!("track", "Lead"));
  once("ga4", current.statistiche && !!env.ga4Id && !!window.gtag, () =>
    window.gtag!("event", "generate_lead", { send_to: env.ga4Id }),
  );
  once(
    "ads",
    current.marketing && !!env.googleAdsId && !!env.googleAdsLeadLabel && !!window.gtag,
    () => window.gtag!("event", "conversion", { send_to: `${env.googleAdsId}/${env.googleAdsLeadLabel}` }),
  );
}

/** La pagina /grazie si registra: le conversioni partono appena c'è il consenso (anche se arriva dopo). */
export function setLeadPageActive(active: boolean): void {
  leadPageActive = active;
  if (active) trackLeadIfPending();
}

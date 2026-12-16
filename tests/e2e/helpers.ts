import { test as base, expect, type Page, type Request } from "@playwright/test";

export { expect };

export const FAKE = {
  web3: "test-access-key",
  sheets: "https://script.google.com/macros/s/TEST-DEPLOYMENT/exec",
  pixel: "111122223333444",
  ga4: "G-TEST123456",
  ads: "AW-123456789",
  label: "TestLeadLabel",
};

/** Domini di tracciamento / mappe che NON devono essere contattati prima del consenso (§11). */
export const TRACKING_RE =
  /facebook\.net|facebook\.com|google-analytics\.com|googletagmanager\.com|doubleclick\.net|google\.[a-z.]+\/maps|maps\.google|maps\.googleapis|maps\.gstatic/;

export type Net = {
  all: string[];
  web3: Request[];
  sheets: Request[];
  unexpected: string[];
  web3Mode: "ok" | "fail" | "hang" | "delay" | "offline";
};

type ConsentState = "unset" | "rejected" | "accepted";

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "content-type, accept",
};

export const test = base.extend<{ consentState: ConsentState; showSplash: boolean; net: Net; errors: string[] }>({
  consentState: ["rejected", { option: true }],
  // di default i test saltano la schermata di caricamento (1,2 s) come chi l'ha già vista nella sessione
  showSplash: [false, { option: true }],

  // Intercetta TUTTE le richieste esterne: nessun dato esce davvero durante il collaudo.
  net: [
    async ({ context }, use) => {
      const net: Net = { all: [], web3: [], sheets: [], unexpected: [], web3Mode: "ok" };
      context.on("request", (r) => net.all.push(r.url()));
      await context.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, async (route) => {
        const req = route.request();
        const url = req.url();
        if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: CORS });
        if (net.web3Mode === "offline") {
          // rete disattivata: l'intercettazione di Playwright scavalca setOffline, quindi simuliamo il guasto qui
          if (url.startsWith("https://api.web3forms.com/submit")) net.web3.push(req);
          return route.abort("internetdisconnected");
        }
        if (url.startsWith("https://api.web3forms.com/submit")) {
          net.web3.push(req);
          if (net.web3Mode === "hang") {
            await new Promise((r) => setTimeout(r, 20_000));
            return route.abort().catch(() => {});
          }
          if (net.web3Mode === "delay") await new Promise((r) => setTimeout(r, 1500));
          const ok = net.web3Mode !== "fail";
          return route
            .fulfill({
              status: ok ? 200 : 400,
              contentType: "application/json",
              headers: CORS,
              body: JSON.stringify(ok ? { success: true, message: "Email sent successfully!" } : { success: false, message: "Errore simulato" }),
            })
            .catch(() => {});
        }
        if (url.startsWith("https://script.google.com/")) {
          net.sheets.push(req);
          return route.fulfill({ status: 200, contentType: "text/plain", body: "ok" }).catch(() => {});
        }
        if (/connect\.facebook\.net|googletagmanager\.com/.test(url)) {
          return route.fulfill({ status: 200, contentType: "application/javascript", body: "/* script simulato */" });
        }
        if (/^https:\/\/(www\.google\.com\/maps|maps\.google\.com|wa\.me|www\.instagram\.com|www\.tpagency\.it)/.test(url)) {
          return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>pagina esterna simulata</title><p>ok</p>" });
        }
        net.unexpected.push(url);
        return route.abort();
      });
      await use(net);
    },
    { auto: true },
  ],

  errors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`[console] ${m.text()}`);
    });
    page.on("pageerror", (e) => errors.push(`[pageerror] ${e.message}`));
    await use(errors);
  },

  page: async ({ page, consentState, showSplash }, use) => {
    if (!showSplash) {
      await page.addInitScript(() => sessionStorage.setItem("flex_splash_seen", "1"));
    }
    if (consentState !== "unset") {
      await page.addInitScript((state) => {
        if (localStorage.getItem("flex_consent")) return;
        const on = state === "accepted";
        localStorage.setItem(
          "flex_consent",
          JSON.stringify({
            v: 1,
            decided: true,
            categories: { statistiche: on, marketing: on, mappe: on },
            updatedAt: new Date().toISOString(),
            expiresAt: new Date(Date.now() + 180 * 86_400_000).toISOString(),
          }),
        );
      }, consentState);
    }
    await use(page);
  },
});

export type LeadInput = {
  nome: string;
  cognome: string;
  telefono: string;
  email: string;
  obiettivo: string;
  fascia: string;
  messaggio: string;
  privacy: boolean;
  marketing: boolean;
};

export const VALID: LeadInput = {
  nome: "Mario",
  cognome: "Rossi",
  telefono: "+39 351 123 4567",
  email: "mario.rossi@example.com",
  obiettivo: "Dimagrire",
  fascia: "Sera",
  messaggio: "Vorrei iniziare a gennaio.",
  privacy: true,
  marketing: true,
};

export async function fillForm(page: Page, overrides: Partial<LeadInput> = {}) {
  const v = { ...VALID, ...overrides };
  const form = page.locator("#prova-gratuita");
  await form.getByLabel("Nome", { exact: true }).fill(v.nome);
  await form.getByLabel("Cognome", { exact: true }).fill(v.cognome);
  await form.getByLabel("Telefono / WhatsApp").fill(v.telefono);
  await form.getByLabel("Email", { exact: true }).fill(v.email);
  if (v.obiettivo) await form.getByLabel("Obiettivo principale").selectOption(v.obiettivo);
  if (v.fascia) await form.locator(".chip", { hasText: v.fascia }).click();
  if (v.messaggio) await form.getByLabel(/^Messaggio/).fill(v.messaggio);
  if (v.privacy) await form.getByLabel(/Ho letto l'informativa privacy/).check();
  if (v.marketing) await form.getByLabel(/Acconsento a ricevere offerte/).check();
  return v;
}

export function submitButton(page: Page) {
  return page.getByRole("button", { name: /ATTIVA IL MIO PASS GRATUITO|Invio in corso/ });
}

/** Payload JSON inviato a Web3Forms. */
export function emailPayload(req: Request): Record<string, unknown> {
  return JSON.parse(req.postData() ?? "{}");
}

/** Corpo (text/plain con JSON) inviato al webhook Google Sheets. */
export function sheetPayload(req: Request): Record<string, unknown> {
  return JSON.parse(req.postData() ?? "{}");
}

/** Chiamate a fbq ancora in coda (gli script esterni sono simulati e vuoti). */
export async function fbqCalls(page: Page): Promise<unknown[][]> {
  return page.evaluate(() => {
    const w = window as unknown as { fbq?: { queue?: unknown[][] } };
    return (w.fbq?.queue ?? []).map((a) => Array.from(a as unknown[]));
  });
}

/** Voci di window.dataLayer (gtag) come array. */
export async function gtagCalls(page: Page): Promise<unknown[][]> {
  return page.evaluate(() => {
    const w = window as unknown as { dataLayer?: unknown[] };
    return (w.dataLayer ?? []).map((a) => Array.from(a as ArrayLike<unknown>));
  });
}

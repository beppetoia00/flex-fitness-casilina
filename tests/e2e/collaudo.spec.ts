/**
 * COLLAUDO — checklist §11 del brief (26 punti). Ogni test riporta il numero del punto.
 * Le richieste verso servizi esterni sono intercettate (vedi helpers.ts): i punti che richiedono
 * i servizi reali (email ricevuta, riga nel foglio, Pixel Helper) vanno ripetuti con le chiavi vere.
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {
  contacts,
  googleRating,
  openingHours,
  reviews,
  reviewsSection,
} from "../../src/content";
import { normalizeItalianPhone } from "../../src/lib/phone";
import {
  emailPayload,
  expect,
  FAKE,
  fbqCalls,
  fillForm,
  gtagCalls,
  sheetPayload,
  submitButton,
  test,
  TRACKING_RE,
} from "./helpers";

const ROOT = path.resolve(__dirname, "../..");
const DIRECTIONS = contacts.googleMaps.directions;
const desktopOnly = (name: string) => name === "desktop-1440";

/* ----------------------------------------------------------------------------------------------
 * 1–3, 10 · Invio completo, backup foglio, redirect, UTM
 * -------------------------------------------------------------------------------------------- */

test.describe("§11.01–03 e §11.10 · invio del modulo", () => {
  test("§11.01 email Web3Forms con tutti i campi leggibili e link WhatsApp del contatto", async ({ page, net }) => {
    await page.goto("/");
    await fillForm(page);
    await submitButton(page).click();
    await page.waitForURL(/\/grazie\?n=Mario$/);
    expect(net.web3).toHaveLength(1);
    const req = net.web3[0];
    expect(req.method()).toBe("POST");
    expect(req.headers()["content-type"]).toContain("application/json");
    const p = emailPayload(req);
    expect(p).toMatchObject({
      access_key: FAKE.web3,
      subject: "🔥 Nuovo contatto Flex Start — Mario Rossi",
      from_name: "Landing Flex Fitness",
      replyto: "mario.rossi@example.com",
      Nome: "Mario",
      Cognome: "Rossi",
      Telefono: "+39 351 123 4567",
      "WhatsApp diretto": "https://wa.me/393511234567",
      Email: "mario.rossi@example.com",
      Obiettivo: "Dimagrire",
      "Fascia oraria": "Sera",
      Messaggio: "Vorrei iniziare a gennaio.",
      "Consenso privacy": "Sì",
      "Consenso marketing": "Sì",
    });
    expect(String(p.Pagina)).toMatch(/^http:\/\/localhost:3200\//);
    expect(String(p["Data e ora"])).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+0[12]:00$/);
    expect(p).not.toHaveProperty("botcheck");
  });

  test("§11.02 lo stesso invio arriva al webhook Google Sheets e lo script del brief scrive la riga giusta", async ({ page, net }) => {
    await page.goto("/");
    await fillForm(page);
    await submitButton(page).click();
    await page.waitForURL(/\/grazie/);
    expect(net.sheets).toHaveLength(1);
    const req = net.sheets[0];
    expect(req.method()).toBe("POST");
    expect(req.url()).toBe(FAKE.sheets);
    expect(req.headers()["content-type"]).toContain("text/plain");
    const d = sheetPayload(req);
    expect(Object.keys(d).sort()).toEqual(
      [
        "annuncio", "campagna", "cognome", "consenso_marketing", "data_ora", "email", "fascia_oraria", "fbclid",
        "fonte", "gclid", "messaggio", "nome", "obiettivo", "pagina", "telefono",
      ].sort(),
    );
    expect(d.consenso_marketing).toBe(true);

    // Esegue docs/google-apps-script.js con un finto SpreadsheetApp per verificare la riga scritta.
    const rows: unknown[][] = [];
    const sandbox = {
      SpreadsheetApp: {
        getActiveSpreadsheet: () => ({
          getSheetByName: (name: string) => {
            expect(name).toBe("Contatti");
            return { appendRow: (row: unknown[]) => rows.push(row) };
          },
        }),
      },
      ContentService: { createTextOutput: (t: string) => t },
      Date,
      JSON,
      result: undefined as unknown,
    };
    vm.createContext(sandbox);
    vm.runInContext(readFileSync(path.join(ROOT, "docs/google-apps-script.js"), "utf8"), sandbox);
    vm.runInContext(`result = doPost({ postData: { contents: ${JSON.stringify(req.postData())} } })`, sandbox);
    expect(sandbox.result).toBe("ok");
    expect(rows).toHaveLength(1);
    const [data, ...rest] = rows[0];
    expect(data).toBeInstanceOf(Date);
    // Data | Nome | Cognome | Telefono | Email | Obiettivo | Fascia oraria | Messaggio | Marketing | Fonte | Campagna | Annuncio | gclid | fbclid | Pagina
    expect(rest.slice(0, 9)).toEqual([
      "Mario",
      "Rossi",
      "'+39 351 123 4567",
      "mario.rossi@example.com",
      "Dimagrire",
      "Sera",
      "Vorrei iniziare a gennaio.",
      "SI",
      "",
    ]);
  });

  test("§11.03 dopo l'invio si arriva su /grazie con il nome corretto", async ({ page }) => {
    await page.goto("/");
    await fillForm(page, { nome: "Niccolò" });
    await submitButton(page).click();
    await page.waitForURL(/\/grazie\?n=Nicc/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("GRAZIE NICCOLÒ, CI SIAMO!");
    await page.goto("/grazie");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("GRAZIE, CI SIAMO!");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("§11.10 gli UTM dell'URL arrivano nell'email e nel foglio (anche dopo un ricaricamento)", async ({ page, net }) => {
    await page.goto("/?utm_source=meta&utm_campaign=flexstart&utm_content=reel1&gclid=GCLID1&fbclid=FBCLID1");
    await page.goto("/"); // ricaricamento senza parametri: restano in sessionStorage
    await fillForm(page);
    await submitButton(page).click();
    await page.waitForURL(/\/grazie/);
    expect(emailPayload(net.web3[0])).toMatchObject({
      "Fonte (utm_source)": "meta",
      "Campagna (utm_campaign)": "flexstart",
      "Annuncio (utm_content)": "reel1",
      gclid: "GCLID1",
      fbclid: "FBCLID1",
    });
    expect(sheetPayload(net.sheets[0])).toMatchObject({
      fonte: "meta",
      campagna: "flexstart",
      annuncio: "reel1",
      gclid: "GCLID1",
      fbclid: "FBCLID1",
    });
  });
});

/* ----------------------------------------------------------------------------------------------
 * 4–9 · Validazione e stati del modulo
 * -------------------------------------------------------------------------------------------- */

test.describe("§11.04–09 · validazione e stati del modulo", () => {
  test("§11.04 campo obbligatorio vuoto → invio bloccato con messaggio in italiano", async ({ page, net }) => {
    await page.goto("/");
    await fillForm(page, { cognome: "" });
    await submitButton(page).click();
    await expect(page.getByText("Inserisci il tuo cognome (almeno 2 caratteri)")).toBeVisible();
    await expect(page.locator("#cognome")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#cognome")).toBeFocused();
    // modulo completamente vuoto: tutti i messaggi
    await page.goto("/");
    await submitButton(page).click();
    for (const msg of [
      "Inserisci il tuo nome (almeno 2 caratteri)",
      "Inserisci il tuo cognome (almeno 2 caratteri)",
      "Inserisci un numero di telefono valido",
      "Inserisci un indirizzo email valido",
      "Scegli il tuo obiettivo principale",
      "Serve il consenso privacy per poterti ricontattare",
    ]) {
      await expect(page.getByText(msg)).toBeVisible();
    }
    expect(net.web3).toHaveLength(0);
    expect(net.sheets).toHaveLength(0);
    await expect(page).toHaveURL(/\/$/);
  });

  test("§11.04 validazione live al blur con aria-live", async ({ page }) => {
    await page.goto("/");
    const email = page.locator("#email");
    await email.fill("non-una-email");
    await email.blur();
    const err = page.locator("#email-error");
    await expect(err).toHaveText("Inserisci un indirizzo email valido");
    await expect(err).toHaveAttribute("aria-live", "polite");
    await email.fill("ok@example.com");
    await expect(err).toHaveText("");
  });

  test("§11.05 telefono non valido (123) → bloccato", async ({ page, net }) => {
    await page.goto("/");
    await fillForm(page, { telefono: "123" });
    await submitButton(page).click();
    await expect(page.getByText("Inserisci un numero di telefono valido")).toBeVisible();
    expect(net.web3).toHaveLength(0);
    // formati accettati / rifiutati (§6.1)
    for (const ok of ["+39 351 454 6263", "351-454-6263", "0039 3514546263", "06 4544 5587", "+39 06 4544 5587"]) {
      expect(normalizeItalianPhone(ok), ok).not.toBeNull();
    }
    for (const ko of ["123", "+44 7700 900123", "2345678901", "35145462631234", "abc"]) {
      expect(normalizeItalianPhone(ko), ko).toBeNull();
    }
  });

  test("§11.06 senza consenso privacy → bloccato", async ({ page, net }) => {
    await page.goto("/");
    await fillForm(page, { privacy: false });
    await submitButton(page).click();
    await expect(page.getByText("Serve il consenso privacy per poterti ricontattare")).toBeVisible();
    await expect(page.locator("#consenso_privacy")).not.toBeChecked();
    expect(net.web3).toHaveLength(0);
  });

  test("§11.07 honeypot compilato → nessuna email, nessun backup, nessuna conversione", async ({ page, net }) => {
    await page.goto("/");
    await fillForm(page);
    await page.locator("#botcheck").evaluate((el) => {
      (el as HTMLInputElement).value = "sono un bot";
    });
    await submitButton(page).click();
    await page.waitForURL(/\/grazie/);
    expect(net.web3).toHaveLength(0);
    expect(net.sheets).toHaveLength(0);
    expect(await page.evaluate(() => sessionStorage.getItem("flex_lead_pending"))).toBeNull();
  });

  test("§11.08 doppio click sul bottone → un solo invio", async ({ page, net }) => {
    net.web3Mode = "delay";
    await page.goto("/");
    await fillForm(page);
    const button = submitButton(page);
    await button.dblclick();
    await expect(button).toBeDisabled();
    await expect(button).toHaveText(/Invio in corso\.\.\./);
    // anche due invii programmatici consecutivi (prima che React aggiorni il bottone)
    await page.evaluate(() => {
      const f = document.querySelector("#prova-gratuita form") as HTMLFormElement;
      f.requestSubmit();
      f.requestSubmit();
    });
    await page.waitForURL(/\/grazie/);
    expect(net.web3).toHaveLength(1);
    expect(net.sheets).toHaveLength(1);
  });

  test("§11.09 rete disattivata → messaggio di errore + WhatsApp, dati non persi", async ({ page, context, net }) => {
    await page.goto("/");
    await fillForm(page);
    net.web3Mode = "offline";
    await context.setOffline(true);
    await submitButton(page).click();
    const alert = page.locator("#prova-gratuita").getByRole("alert");
    await expect(alert).toContainText(
      "Ops, qualcosa non ha funzionato. Riprova oppure scrivici direttamente su WhatsApp.",
    );
    const wa = alert.getByRole("link", { name: /Scrivici su WhatsApp/ });
    const href = (await wa.getAttribute("href")) ?? "";
    expect(href.startsWith("https://wa.me/393514546263?text=")).toBe(true);
    const text = decodeURIComponent(href.split("text=")[1]);
    expect(text).toContain("Mario Rossi");
    expect(text).toContain("+39 351 123 4567");
    expect(text).toContain("mario.rossi@example.com");
    await expect(page.locator("#nome")).toHaveValue("Mario");
    await expect(page.locator("#telefono")).toHaveValue("+39 351 123 4567");
    await expect(page.locator("#obiettivo")).toHaveValue("Dimagrire");
    await expect(page.locator("#consenso_privacy")).toBeChecked();
    await expect(submitButton(page)).toBeEnabled();
    await expect(page).toHaveURL(/\/$/);
    await context.setOffline(false);
    expect(net.web3.length).toBeLessThanOrEqual(1);
  });

  test("§11.09 Web3Forms non risponde success:true → errore, dati non persi", async ({ page, net }) => {
    net.web3Mode = "fail";
    await page.goto("/");
    await fillForm(page);
    await submitButton(page).click();
    await expect(page.locator("#prova-gratuita").getByRole("alert")).toBeVisible();
    await expect(page.locator("#email")).toHaveValue("mario.rossi@example.com");
  });

  test("§11.09 timeout di 10 secondi → stato di errore", async ({ page, net }) => {
    net.web3Mode = "hang";
    await page.clock.install();
    await page.goto("/");
    await fillForm(page);
    await submitButton(page).click();
    await expect(submitButton(page)).toHaveText(/Invio in corso/);
    const alert = page.locator("#prova-gratuita").getByRole("alert");
    await page.clock.runFor(9_000);
    await expect(alert).toHaveCount(0);
    await page.clock.runFor(1_500);
    await expect(alert).toBeVisible();
  });
});

/* ----------------------------------------------------------------------------------------------
 * 11–13 · Link di contatto
 * -------------------------------------------------------------------------------------------- */

test.describe("§11.11–13 · link di contatto", () => {
  test("§11.11 ogni link WhatsApp apre la chat con 351 454 6263 e il messaggio precompilato", async ({ page }) => {
    await page.goto("/");
    const hrefs = await page.locator('a[href^="https://wa.me/"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThanOrEqual(5);
    for (const href of hrefs) {
      expect(href).toBe(contacts.whatsapp.prefilledUrl);
    }
    const url = new URL(contacts.whatsapp.prefilledUrl);
    expect(url.pathname).toBe("/393514546263");
    expect(url.searchParams.get("text")).toBe(
      "Ciao Flex Fitness! Vengo dal vostro sito e vorrei info sulla prova gratuita di 7 giorni.",
    );
  });

  test("§11.12 ogni link telefono chiama lo 06 4544 5587", async ({ page }) => {
    await page.goto("/");
    const hrefs = await page.locator('a[href^="tel:"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThanOrEqual(4);
    for (const href of hrefs) expect(href).toBe("tel:+390645445587");
  });

  test("§11.13 il link email apre una mail a flexfitnesscasilina@gmail.com", async ({ page }) => {
    await page.goto("/");
    const hrefs = await page.locator('a[href^="mailto:"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThanOrEqual(2);
    for (const href of hrefs) expect(href).toBe("mailto:flexfitnesscasilina@gmail.com");
  });
});

/* ----------------------------------------------------------------------------------------------
 * 14–16 · Mappa
 * -------------------------------------------------------------------------------------------- */

async function clickMapPoints(page: import("@playwright/test").Page, hasTouch: boolean) {
  const overlay = page.getByRole("link", { name: "Apri le indicazioni stradali per Flex Fitness Casilina su Google Maps" });
  await overlay.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForTimeout(300);
  const box = (await overlay.boundingBox())!;
  const points: [number, number][] = [
    [0.08, 0.5],
    [0.5, 0.45],
    [0.92, 0.6],
    [0.25, 0.9],
    [0.5, 0.86], // bottone OTTIENI INDICAZIONI
  ];
  const opened: string[] = [];
  for (const [fx, fy] of points) {
    const x = box.x + box.width * fx;
    const y = box.y + box.height * fy;
    const popupPromise = page.context().waitForEvent("page");
    if (hasTouch) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    const popup = await popupPromise;
    await popup.waitForLoadState("domcontentloaded");
    opened.push(popup.url());
    await popup.close();
  }
  return opened;
}

test.describe("§11.14–16 · mappa e indicazioni", () => {
  test("§11.14 click su qualsiasi punto dell'immagine statica → indicazioni in una nuova scheda", async ({ page }, info) => {
    await page.goto("/");
    const opened = await clickMapPoints(page, !!info.project.use.hasTouch);
    for (const url of opened) expect(url).toBe(DIRECTIONS);
    expect(DIRECTIONS).toContain("destination=Flex+Fitness+Casilina%2C+Via+Raffaele+De+Ferrari+88");
  });

  test.describe("dopo il consenso", () => {
    test.use({ consentState: "accepted" });
    test("§11.14 click su qualsiasi punto della mappa Google (iframe) → indicazioni in una nuova scheda", async ({ page }, info) => {
      await page.goto("/");
      const iframe = page.locator(`iframe[src="${contacts.googleMaps.embed}"]`);
      await iframe.scrollIntoViewIfNeeded();
      await expect(iframe).toHaveAttribute("loading", "lazy");
      await expect(iframe).toHaveAttribute("referrerpolicy", "no-referrer-when-downgrade");
      // lo strato trasparente sta sopra l'iframe: il click non finisce dentro la mappa
      const onTop = await page.evaluate(() => {
        const f = document.querySelector("iframe")!.getBoundingClientRect();
        const el = document.elementFromPoint(f.left + f.width / 2, f.top + f.height / 3);
        return el?.getAttribute("aria-label");
      });
      expect(onTop).toBe("Apri le indicazioni stradali per Flex Fitness Casilina su Google Maps");
      const opened = await clickMapPoints(page, !!info.project.use.hasTouch);
      for (const url of opened) expect(url).toBe(DIRECTIONS);
    });
  });

  test("§11.15 'OTTIENI INDICAZIONI' e 'PORTAMI IN PALESTRA' portano allo stesso percorso", async ({ page }) => {
    await page.goto("/");
    for (const name of [/OTTIENI INDICAZIONI/, /PORTAMI IN PALESTRA/]) {
      const link = page.getByRole("link", { name });
      await expect(link).toHaveAttribute("href", DIRECTIONS);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
  });

  test.describe("senza consenso", () => {
    test.use({ consentState: "unset" });
    test("§11.16 prima del consenso: immagine statica con pin e attribuzione OSM, nessuna richiesta a Google Maps", async ({ page, net }) => {
      await page.goto("/");
      const img = page.getByRole("img", { name: /Mappa della zona Casilina/ });
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      await expect.poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      await expect(page.getByText("© OpenStreetMap contributors")).toBeVisible();
      await expect(page.locator("iframe")).toHaveCount(0);
      await page.mouse.wheel(0, 20000);
      await page.waitForTimeout(800);
      expect(net.all.filter((u) => /google\.[a-z.]+\/maps|maps\.google|maps\.googleapis|maps\.gstatic/.test(u))).toEqual([]);
    });

    test("bottone 'Mostra la mappa Google': consenso alle sole mappe e mappa interattiva subito", async ({ page }) => {
      await page.goto("/");
      const show = page.getByRole("button", { name: "Mostra la mappa Google" });
      // su mobile il banner cookie (ancora aperto) occupa il fondo dello schermo: portiamo il bottone in alto
      await show.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 150, behavior: "instant" }));
      await show.click();
      await expect(page.locator(`iframe[src="${contacts.googleMaps.embed}"]`)).toHaveCount(1);
      const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("flex_consent")!));
      expect(stored.categories).toEqual({ statistiche: false, marketing: false, mappe: true });
      expect(stored.decided).toBe(false); // il banner resta: statistiche e marketing non sono stati scelti
      await expect(page.getByRole("dialog", { name: "Rispettiamo la tua privacy" })).toBeVisible();
    });
  });
});

/* ----------------------------------------------------------------------------------------------
 * 17–20 · Footer, recensioni, badge, orari
 * -------------------------------------------------------------------------------------------- */

test.describe("§11.17–20 · contenuti", () => {
  test("§11.17 footer con Morex S.S.D. a r.l. – P.IVA 17130881004 su tutte le pagine", async ({ page }) => {
    for (const url of ["/", "/grazie?n=Test", "/privacy", "/cookie", "/pagina-che-non-esiste"]) {
      await page.goto(url);
      await expect(page.locator("footer")).toContainText("Morex S.S.D. a r.l. — P.IVA 17130881004");
      await expect(page.locator("footer")).toContainText("Via Raffaele de Ferrari 88, 00133 Roma (RM)");
    }
  });

  test("§11.18 le 8 recensioni hanno il testo identico a content.ts e 'Leggi tutto' espande", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator("#recensioni .carousel > li");
    await expect(cards).toHaveCount(8);
    expect(reviews).toHaveLength(8);
    for (let i = 0; i < reviews.length; i++) {
      const card = cards.nth(i);
      await card.scrollIntoViewIfNeeded();
      await expect(card).toContainText(reviews[i].name);
      const more = card.getByRole("button", { name: "Leggi tutto" });
      if (reviews[i].text.length > reviewsSection.truncateAt) {
        await expect(more).toBeVisible();
        await more.click();
      } else {
        await expect(more).toHaveCount(0);
      }
      await expect(card.locator(`#recensione-${i}`)).toHaveText(reviews[i].text);
    }
    expect(reviews.find((r) => r.name === "Nicholas P.")!.text.endsWith("con nutrizionista.")).toBe(true);
  });

  test("§11.18 il carosello delle recensioni scorre su mobile (1 card e mezza visibile)", async ({ page }, info) => {
    test.skip(!info.project.use.isMobile || (info.project.use.viewport?.width ?? 0) >= 640, "solo telefoni");
    await page.goto("/");
    const carousel = page.locator("#recensioni .carousel");
    await carousel.scrollIntoViewIfNeeded();
    const m = await carousel.evaluate((el) => ({
      sw: el.scrollWidth,
      cw: el.clientWidth,
      card: (el.firstElementChild as HTMLElement).getBoundingClientRect().width,
      vw: window.innerWidth,
      docW: document.documentElement.scrollWidth,
    }));
    expect(m.sw).toBeGreaterThan(m.cw * 3);
    expect(m.card / m.vw).toBeGreaterThan(0.55);
    expect(m.card / m.vw).toBeLessThan(0.7);
    expect(m.docW).toBe(m.vw); // nessuno scorrimento orizzontale della pagina
    const box = (await carousel.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.wheel(400, 0);
    await expect.poll(() => carousel.evaluate((el) => el.scrollLeft)).toBeGreaterThan(100);
  });

  test("§11.19 il badge mostra 4,1 ★ · 166 recensioni e il link apre la scheda Google Maps", async ({ page }) => {
    await page.goto("/");
    const heroBadge = page.locator('a[href="#recensioni"]');
    await expect(heroBadge).toContainText("4,1");
    await expect(heroBadge).toContainText("166 recensioni su Google");
    const summary = page.locator("#recensioni").getByRole("link", { name: /166 recensioni su Google/ });
    await expect(summary).toContainText("4,1");
    await expect(summary).toHaveAttribute("href", "https://maps.google.com/?cid=9843368897693455147");
    await expect(summary).toHaveAttribute("target", "_blank");
    const all = page.getByRole("link", { name: "LEGGI TUTTE LE RECENSIONI SU GOOGLE" });
    await expect(all).toHaveAttribute("href", "https://maps.google.com/?cid=9843368897693455147");
    expect(googleRating).toEqual({ value: 4.1, count: 166 });
  });

  test.describe("orari con il fuso del dispositivo diverso da Roma", () => {
    test.use({ timezoneId: "America/New_York" });
    const cases: [string, string, string | null][] = [
      ["2026-12-15T09:00:00Z", "Lunedì – Venerdì", "Aperto ora"], // mar 10:00 a Roma
      ["2026-12-15T06:29:00Z", "Lunedì – Venerdì", "Chiuso ora"], // mar 07:29
      ["2026-12-15T06:30:00Z", "Lunedì – Venerdì", "Aperto ora"], // mar 07:30
      ["2026-12-15T21:30:00Z", "Lunedì – Venerdì", "Chiuso ora"], // mar 22:30
      ["2026-12-19T08:59:00Z", "Sabato", "Chiuso ora"], // sab 09:59
      ["2026-12-19T09:00:00Z", "Sabato", "Aperto ora"], // sab 10:00
      ["2026-12-20T11:59:00Z", "Domenica", "Aperto ora"], // dom 12:59
      ["2026-12-20T12:00:00Z", "Domenica", "Chiuso ora"], // dom 13:00
      ["2027-07-05T20:00:00Z", "Lunedì – Venerdì", "Aperto ora"], // ora legale: lun 22:00
      ["2026-12-25T10:00:00Z", "Lunedì – Venerdì", null], // Natale: stato non mostrato
    ];
    for (const [iso, row, label] of cases) {
      test(`§11.20 orari corretti e stato "${label ?? "festivo"}" alle ${iso}`, async ({ page }) => {
        await page.clock.setFixedTime(new Date(iso));
        await page.goto("/");
        const table = page.locator("table", { hasText: "Orari di apertura" });
        await table.scrollIntoViewIfNeeded();
        const rows = table.locator("tbody tr");
        await expect(rows).toHaveCount(3);
        const expected = [
          ["Lunedì – Venerdì", "07:30 – 22:30"],
          ["Sabato", "10:00 – 18:00"],
          ["Domenica", "09:00 – 13:00"],
        ];
        for (let i = 0; i < 3; i++) {
          await expect(rows.nth(i).locator("th")).toContainText(expected[i][0]);
          await expect(rows.nth(i).locator("td")).toHaveText(expected[i][1]);
        }
        const highlighted = table.locator("tr.bg-flex-red\\/15");
        await expect(highlighted).toHaveCount(1);
        await expect(highlighted).toContainText(row);
        if (label) await expect(highlighted).toContainText(label);
        else await expect(highlighted).not.toContainText(/Aperto ora|Chiuso ora/);
      });
    }
    test("§11.20 la tabella usa gli orari di content.ts", async () => {
      expect(openingHours.map((r) => `${r.label} ${r.opens}-${r.closes}`)).toEqual([
        "Lunedì – Venerdì 07:30-22:30",
        "Sabato 10:00-18:00",
        "Domenica 09:00-13:00",
      ]);
    });
  });
});

/* ----------------------------------------------------------------------------------------------
 * 21–22 · Consenso e tracciamento
 * -------------------------------------------------------------------------------------------- */

test.describe("§11.21–22 · consenso cookie e tracciamento", () => {
  test.use({ consentState: "unset" });

  test("§11.21 prima del consenso: nessuna richiesta a facebook.net, google-analytics, googletagmanager, maps", async ({ page, net }) => {
    await page.goto("/");
    await expect(page.getByRole("dialog", { name: "Rispettiamo la tua privacy" })).toBeVisible();
    await page.mouse.wheel(0, 30000);
    await page.waitForTimeout(1000);
    await page.goto("/grazie?n=Test");
    await page.goto("/privacy");
    expect(net.all.filter((u) => TRACKING_RE.test(u))).toEqual([]);
    expect(net.unexpected).toEqual([]);
    // dopo "Rifiuta": ancora niente
    await page.getByRole("button", { name: "Rifiuta" }).click();
    await page.goto("/");
    await page.mouse.wheel(0, 30000);
    await page.waitForTimeout(800);
    expect(net.all.filter((u) => TRACKING_RE.test(u))).toEqual([]);
  });

  test("§11.22 dopo il consenso: PageView; su /grazie Lead, generate_lead e conversione Ads (una volta sola)", async ({ page, net }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Accetta tutti" }).click();
    await expect.poll(() => net.all.some((u) => u.startsWith("https://connect.facebook.net/en_US/fbevents.js"))).toBe(true);
    await expect.poll(() => net.all.some((u) => u.startsWith(`https://www.googletagmanager.com/gtag/js?id=${FAKE.ga4}`))).toBe(true);
    let fbq = await fbqCalls(page);
    expect(fbq).toContainEqual(["init", FAKE.pixel]);
    expect(fbq).toContainEqual(["track", "PageView"]);
    let gtag = await gtagCalls(page);
    expect(gtag).toContainEqual(["consent", "default", expect.objectContaining({ analytics_storage: "denied", ad_user_data: "denied" })]);
    expect(gtag).toContainEqual(["consent", "update", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" }]);
    expect(gtag).toContainEqual(["config", FAKE.ga4]);
    expect(gtag).toContainEqual(["config", FAKE.ads]);

    // click su WhatsApp → Contact + click_whatsapp
    const popup = page.context().waitForEvent("page");
    await page.locator("footer").getByRole("link", { name: /WhatsApp 351 454 6263/ }).click();
    await (await popup).close();
    fbq = await fbqCalls(page);
    expect(fbq).toContainEqual(["track", "Contact"]);
    gtag = await gtagCalls(page);
    expect(gtag).toContainEqual(["event", "click_whatsapp", { send_to: FAKE.ga4 }]);

    await fillForm(page);
    await submitButton(page).click();
    await page.waitForURL(/\/grazie/);
    await expect.poll(async () => (await fbqCalls(page)).filter((c) => c[1] === "Lead").length).toBe(1);
    fbq = await fbqCalls(page);
    expect(fbq).toContainEqual(["track", "PageView"]);
    gtag = await gtagCalls(page);
    expect(gtag).toContainEqual(["event", "generate_lead", { send_to: FAKE.ga4 }]);
    expect(gtag).toContainEqual(["event", "conversion", { send_to: `${FAKE.ads}/${FAKE.label}` }]);

    // ricaricando /grazie la conversione non si ripete (sessionStorage)
    await page.reload();
    await page.waitForTimeout(500);
    expect((await fbqCalls(page)).filter((c) => c[1] === "Lead")).toHaveLength(0);
    expect((await gtagCalls(page)).filter((c) => c[1] === "generate_lead")).toHaveLength(0);
  });

  test("§11.22 visitare /grazie senza aver inviato il modulo non genera conversioni", async ({ page }) => {
    await page.goto("/grazie?n=Curioso");
    await page.getByRole("button", { name: "Accetta tutti" }).click();
    await page.waitForTimeout(500);
    expect((await fbqCalls(page)).filter((c) => c[1] === "Lead")).toHaveLength(0);
    expect((await fbqCalls(page))).toContainEqual(["track", "PageView"]);
    expect((await gtagCalls(page)).filter((c) => c[1] === "generate_lead")).toHaveLength(0);
  });

  test("banner: 'Accetta tutti' e 'Rifiuta' con la stessa evidenza, scelta valida 6 mesi, 'Preferenze cookie' la riapre", async ({ page }) => {
    await page.goto("/");
    const accept = page.getByRole("button", { name: "Accetta tutti" });
    const reject = page.getByRole("button", { name: "Rifiuta" });
    const style = (l: typeof accept) =>
      l.evaluate((el) => {
        const s = getComputedStyle(el);
        return [s.backgroundColor, s.color, s.fontSize, s.fontWeight, s.borderColor, s.minHeight].join("|");
      });
    expect(await style(accept)).toBe(await style(reject));
    await expect(page.getByRole("button", { name: "Personalizza" })).toBeVisible();
    await reject.click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("flex_consent")!));
    const days = (Date.parse(stored.expiresAt) - Date.parse(stored.updatedAt)) / 86_400_000;
    expect(days).toBeGreaterThan(179);
    expect(days).toBeLessThan(185);
    await page.locator("footer").getByRole("button", { name: "Preferenze cookie" }).click();
    await expect(page.getByRole("dialog", { name: "Rispettiamo la tua privacy" })).toBeVisible();
    await expect(page.getByLabel(/Statistiche/)).not.toBeChecked();
    await page.getByLabel(/Mappe/).check();
    await page.getByRole("button", { name: "Salva le preferenze" }).click();
    await expect(page.locator(`iframe[src="${contacts.googleMaps.embed}"]`)).toHaveCount(1);
  });

  test("ritiro del consenso: cookie di tracciamento cancellati e pagina ricaricata", async ({ page, context }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Accetta tutti" }).click();
    await context.addCookies([
      { name: "_ga", value: "GA1.1.123", url: "http://localhost:3200" },
      { name: "_fbp", value: "fb.1.123", url: "http://localhost:3200" },
    ]);
    await page.locator("footer").getByRole("button", { name: "Preferenze cookie" }).click();
    const reload = page.waitForEvent("load");
    await page.getByRole("button", { name: "Rifiuta" }).click();
    await reload;
    const names = (await context.cookies()).map((c) => c.name);
    expect(names).not.toContain("_ga");
    expect(names).not.toContain("_fbp");
  });
});

/* ----------------------------------------------------------------------------------------------
 * 23 · Barra fissa mobile
 * -------------------------------------------------------------------------------------------- */

test.describe("§11.23 · barra fissa mobile", () => {
  test("visibile sotto i 768px, si nasconde quando il modulo è a schermo", async ({ page }, info) => {
    await page.goto("/");
    const bar = page.getByRole("navigation", { name: "Contatti rapidi" });
    const width = info.project.use.viewport?.width ?? 1440;
    if (width >= 768) {
      await expect(bar).toBeHidden();
      return;
    }
    await expect(bar).toBeVisible();
    await expect(bar.getByRole("link", { name: /CHIAMA/ })).toHaveAttribute("href", "tel:+390645445587");
    await expect(bar.getByRole("link", { name: /WHATSAPP/ })).toHaveAttribute("href", contacts.whatsapp.prefilledUrl);
    await expect(bar.getByRole("link", { name: /PROVA GRATIS/ })).toHaveAttribute("href", "#prova-gratuita");
    const box = (await bar.boundingBox())!;
    expect(Math.round(box.height)).toBeGreaterThanOrEqual(60);
    await page.locator("#prova-gratuita").scrollIntoViewIfNeeded();
    await expect(bar).toBeHidden();
    await page.locator("footer").scrollIntoViewIfNeeded();
    await expect(bar).toBeVisible();
    // "PROVA GRATIS" porta al modulo
    await bar.getByRole("link", { name: /PROVA GRATIS/ }).click();
    await expect(page.locator("#titolo-modulo")).toBeInViewport();
    await expect(bar).toBeHidden();
  });
});

/* ----------------------------------------------------------------------------------------------
 * 25–26 · Console pulita, nessun TODO visibile
 * -------------------------------------------------------------------------------------------- */

const PAGES = ["/", "/grazie?n=Test", "/privacy", "/cookie"];

test.describe("§11.25 · nessun errore in console", () => {
  for (const state of ["unset", "accepted"] as const) {
    test.describe(`consenso: ${state}`, () => {
      test.use({ consentState: state });
      test(`build con chiavi (simulate) · consenso ${state}`, async ({ page, errors, net }) => {
        for (const url of PAGES) {
          await page.goto(url);
          await page.mouse.wheel(0, 30000);
          await page.waitForTimeout(600);
        }
        expect(errors).toEqual([]);
        expect(net.unexpected).toEqual([]);
      });
      test(`build SENZA variabili d'ambiente · consenso ${state}`, async ({ page, errors, net }) => {
        for (const url of PAGES) {
          await page.goto(`http://localhost:3300${url}`);
          await page.mouse.wheel(0, 30000);
          await page.waitForTimeout(600);
        }
        expect(errors).toEqual([]);
        // senza variabili nessuno script di tracciamento viene caricato, nemmeno dopo il consenso
        expect(net.all.filter((u) => /facebook|googletagmanager|google-analytics/.test(u))).toEqual([]);
        expect(net.unexpected).toEqual([]);
      });
    });
  }
});

test.describe("§11.26 · nessun testo [DA CONFERMARE] o TODO visibile", () => {
  test.use({ consentState: "unset" });
  test("in tutte le pagine (banner cookie aperto compreso)", async ({ page }) => {
    for (const url of [...PAGES, "/pagina-che-non-esiste"]) {
      await page.goto(url);
      const text = await page.evaluate(() => document.body.innerText);
      expect(text, url).not.toMatch(/DA CONFERMARE|TODO|\[|\]|\bundefined\b|\bnull\b|NaN/);
    }
  });
  test("nell'HTML generato dal build", async ({}, info) => {
    test.skip(!desktopOnly(info.project.name), "una volta sola");
    const dir = path.join(ROOT, ".next-test/server/app");
    const files = readdirSync(dir).filter((f) => f.endsWith(".html"));
    expect(files.length).toBeGreaterThan(3);
    for (const f of files) {
      const html = readFileSync(path.join(dir, f), "utf8")
        .replace(/<script[\s\S]*?<\/script>/g, "")
        .replace(/<[^>]+>/g, " ");
      expect(html, f).not.toMatch(/DA CONFERMARE|\bTODO\b/);
    }
  });
});

/* ----------------------------------------------------------------------------------------------
 * Caricamento iniziale con il logo (richiesta del 16/12/2026)
 * -------------------------------------------------------------------------------------------- */

test.describe("caricamento iniziale con il logo", () => {
  test.use({ showSplash: true });
  test("compare alla prima pagina, sparisce entro 1,2 s e non ricompare ricaricando né su /grazie", async ({ page }) => {
    await page.goto("/");
    const splash = page.locator(".splash");
    await expect(splash).toBeVisible();
    await expect(splash).toHaveAttribute("aria-hidden", "true");
    await expect(splash.locator("img")).toHaveAttribute("alt", "");
    await expect(splash).toBeHidden({ timeout: 2500 });
    // dopo la scomparsa i click arrivano alla pagina
    await expect(page.getByRole("link", { name: /PROVA GRATIS/ }).first()).toBeVisible();
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-splash", "off");
    await expect(page.locator(".splash")).toBeHidden();
    await page.goto("/grazie?n=Test");
    await expect(page.locator(".splash")).toBeHidden();
  });
});

/* ----------------------------------------------------------------------------------------------
 * Altri requisiti del brief verificabili in automatico
 * -------------------------------------------------------------------------------------------- */

test.describe("altri requisiti del brief", () => {
  test("§4.2/§10 un solo modulo; tutte le CTA portano a #prova-gratuita", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("form")).toHaveCount(1);
    await expect(page.locator("#prova-gratuita")).toHaveCount(1);
    const ctas = await page.locator('a[href^="#"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    expect(new Set(ctas)).toEqual(new Set(["#prova-gratuita", "#recensioni"]));
    expect(ctas.filter((h) => h === "#prova-gratuita").length).toBeGreaterThanOrEqual(7);
  });

  test("GDPR: informativa breve visibile sotto il modulo con titolare, diritti e link all'informativa completa", async ({ page }) => {
    await page.goto("/");
    const notice = page.locator("#informativa-breve");
    await notice.scrollIntoViewIfNeeded();
    await expect(notice).toBeVisible();
    await expect(notice).toContainText("Informativa breve (art. 13 GDPR)");
    await expect(notice).toContainText("Titolare del trattamento: Morex S.S.D. a r.l. (Flex Fitness), Via Raffaele de Ferrari 88, 00133 Roma");
    await expect(notice).toContainText("accesso, rettifica o cancellazione");
    await expect(notice.getByRole("link", { name: "flexfitnesscasilina@gmail.com" })).toHaveAttribute("href", "mailto:flexfitnesscasilina@gmail.com");
    const full = notice.getByRole("link", { name: "Leggi l'informativa completa" });
    await expect(full).toHaveAttribute("href", "/privacy");
    await expect(full).toHaveAttribute("target", "_blank");
    // sta nella card del modulo, sotto il bottone di invio
    const submitBox = (await submitButton(page).boundingBox())!;
    const noticeBox = (await notice.boundingBox())!;
    expect(noticeBox.y).toBeGreaterThan(submitBox.y + submitBox.height);
  });

  test("§6.1 caselle di consenso NON pre-spuntate", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#consenso_privacy")).not.toBeChecked();
    await expect(page.locator("#consenso_marketing")).not.toBeChecked();
  });

  test("§8 SEO: title, description, lang, JSON-LD ExerciseGym senza recensioni, robots e sitemap", async ({ page, request }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Palestra Casilina Roma | Prova Gratuita 7 Giorni – Flex Fitness");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      "Palestra in zona Casilina, Roma: prova gratis Flex Fitness per 7 giorni con check-up e scheda su misura. Via Raffaele de Ferrari 88. Lascia i tuoi dati, ti richiamiamo noi.",
    );
    await expect(page.locator("html")).toHaveAttribute("lang", "it");
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    expect(ld).toMatchObject({
      "@type": "ExerciseGym",
      name: "Flex Fitness Casilina",
      legalName: "Morex S.S.D. a r.l.",
      vatID: "IT17130881004",
      telephone: "+39 06 4544 5587",
      email: "flexfitnesscasilina@gmail.com",
      address: { streetAddress: "Via Raffaele de Ferrari 88", postalCode: "00133", addressLocality: "Roma", addressRegion: "RM", addressCountry: "IT" },
    });
    expect(ld.sameAs).toEqual([contacts.instagram.url, contacts.googleMaps.listing]);
    expect(ld.openingHoursSpecification).toHaveLength(3);
    expect(ld).not.toHaveProperty("aggregateRating");
    expect(ld).not.toHaveProperty("review");
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(og).toContain("/opengraph-image");
    const ogRes = await request.get(new URL(og!).pathname + new URL(og!).search);
    expect(ogRes.headers()["content-type"]).toContain("image/png");
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Disallow: /grazie");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).not.toContain("/grazie");
    expect(sitemap).toContain("/privacy");
    expect((await request.get("/favicon.ico")).status()).toBe(200);
  });

  test("§9 immagini con alt in italiano e campi con label vere, input a 16px", async ({ page }) => {
    await page.goto("/");
    const missingAlt = await page.locator("img:not([alt])").count();
    expect(missingAlt).toBe(0);
    for (const id of ["nome", "cognome", "telefono", "email", "obiettivo", "messaggio"]) {
      await expect(page.locator(`label[for="${id}"]`)).toHaveCount(1);
      const size = await page.locator(`#${id}`).evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
      expect(size).toBeGreaterThanOrEqual(16);
    }
    await expect(page.locator("#telefono")).toHaveAttribute("inputmode", "tel");
    await expect(page.locator("#telefono")).toHaveAttribute("autocomplete", "tel");
    await expect(page.locator("#nome")).toHaveAttribute("autocomplete", "given-name");
    await expect(page.locator("#cognome")).toHaveAttribute("autocomplete", "family-name");
    await expect(page.locator("#email")).toHaveAttribute("autocomplete", "email");
  });

  test("§7 privacy: titolare completo e banner 'Bozza'", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page.getByText("Bozza — da far verificare al titolare prima della pubblicazione")).toBeVisible();
    const main = page.locator("main");
    for (const t of ["Morex S.S.D. a r.l.", "17130881004", "Via Raffaele de Ferrari 88", "flexfitnesscasilina@gmail.com", "Web3Forms", "Vercel", "Meta", "Garante"]) {
      await expect(main).toContainText(t);
    }
    await page.goto("/cookie");
    for (const t of ["Meta Pixel", "Google Analytics 4", "Google Ads", "Google Maps"]) {
      await expect(page.locator("main")).toContainText(t);
    }
  });
});

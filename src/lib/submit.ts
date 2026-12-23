/**
 * Invio dei contatti (landing e pagina /qr).
 *
 * Canale principale: lo script Google (NEXT_PUBLIC_SHEETS_WEBHOOK_URL) che in un colpo solo salva la
 * riga nel foglio "Contatti" e manda l'email a flexfitnesscasilina@gmail.com, poi risponde
 * `{"ok": true}`. Il codice dello script è in docs/google-apps-script.js.
 * Ripiego: se lo script non è configurato e c'è una chiave Web3Forms, si usa Web3Forms.
 * Successo SOLO con conferma esplicita del servizio entro il timeout.
 */
import { form } from "@/content";
import { env } from "./env";
import { formatItalianPhone, normalizeItalianPhone } from "./phone";
import { getAttribution } from "./utm";
import { romeIsoString } from "./datetime";
import type { LeadValues } from "./validation";

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/** Dove inviare il modulo anche senza JavaScript (ripiego nativo). */
export const NATIVE_FORM_ACTION = env.sheetsWebhookUrl || WEB3FORMS_ENDPOINT;

export function leadsConfigured(): boolean {
  return Boolean(env.sheetsWebhookUrl || env.web3formsKey);
}

function phoneParts(raw: string) {
  const digits = normalizeItalianPhone(raw) ?? raw.replace(/\D/g, "");
  return { telefono: `+39 ${formatItalianPhone(digits)}`, whatsapp: `https://wa.me/39${digits}` };
}

/** Campi comuni (chiavi identiche a quelle lette da docs/google-apps-script.js). */
export function baseRecord(fonte: string, v: { nome: string; cognome: string; telefono: string; email: string; marketing: boolean }) {
  const a = getAttribution();
  const { telefono } = phoneParts(v.telefono);
  return {
    fonte,
    nome: v.nome.trim(),
    cognome: v.cognome.trim(),
    telefono,
    email: v.email.trim(),
    consenso_privacy: true,
    consenso_marketing: v.marketing,
    utm_source: a.fonte,
    utm_campaign: a.campagna,
    utm_content: a.annuncio,
    gclid: a.gclid,
    fbclid: a.fbclid,
    pagina: window.location.href,
    data_ora: romeIsoString(new Date()),
  };
}

export type LeadRecord = ReturnType<typeof baseRecord> & Record<string, string | boolean>;

export function buildLandingRecord(v: LeadValues): LeadRecord {
  return {
    ...baseRecord("landing", v),
    obiettivo: v.obiettivo,
    fascia_oraria: v.fascia,
    messaggio: v.messaggio.trim(),
  };
}

/** Testo leggibile per l'email del ripiego Web3Forms. */
function web3formsBody(r: LeadRecord, subject: string) {
  const labels: Record<string, string> = {
    fonte: "Fonte",
    nome: "Nome",
    cognome: "Cognome",
    telefono: "Telefono",
    email: "Email",
    obiettivo: "Obiettivo",
    fascia_oraria: "Fascia oraria",
    messaggio: "Messaggio",
    gia_iscritto: "Già iscritto",
    codice_regalo: "Codice regalo",
    campagna: "Campagna",
    consenso_marketing: "Consenso marketing",
    utm_source: "utm_source",
    utm_campaign: "utm_campaign",
    utm_content: "utm_content",
    gclid: "gclid",
    fbclid: "fbclid",
    pagina: "Pagina",
    data_ora: "Data e ora",
  };
  const body: Record<string, string> = {
    access_key: env.web3formsKey,
    subject,
    from_name: form.email.fromName,
    replyto: String(r.email),
  };
  for (const [k, label] of Object.entries(labels)) {
    const val = r[k];
    if (val === undefined || val === "") continue;
    body[label] = typeof val === "boolean" ? (val ? "Sì" : "No") : String(val);
  }
  body["WhatsApp diretto"] = phoneParts(String(r.telefono)).whatsapp;
  return body;
}

async function postJson(url: string, init: RequestInit, check: (json: unknown) => boolean): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), form.timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    const json = await res.json().catch(() => null);
    return check(json);
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** Invia un contatto. `subject` serve solo al ripiego Web3Forms (lo script compone da sé l'oggetto). */
export async function sendRecord(record: LeadRecord, subject: string): Promise<boolean> {
  if (env.sheetsWebhookUrl) {
    // text/plain = richiesta "semplice": nessun preflight CORS; lo script risponde con JSON leggibile.
    return postJson(
      env.sheetsWebhookUrl,
      {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(record),
        redirect: "follow",
      },
      (json) => (json as { ok?: boolean } | null)?.ok === true,
    );
  }
  if (env.web3formsKey) {
    return postJson(
      WEB3FORMS_ENDPOINT,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(web3formsBody(record, subject)),
      },
      (json) => (json as { success?: boolean } | null)?.success === true,
    );
  }
  return false;
}

/** Modulo della landing. */
export async function sendLead(v: LeadValues): Promise<boolean> {
  return sendRecord(buildLandingRecord(v), form.email.subject(v.nome.trim(), v.cognome.trim()));
}

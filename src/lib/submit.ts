/**
 * Invio del modulo (§6.2): email alla palestra con Web3Forms + backup su Google Sheets, in parallelo.
 * Successo SOLO se Web3Forms risponde `success: true` entro 10 secondi.
 */
import { form } from "@/content";
import { env } from "./env";
import { formatItalianPhone, normalizeItalianPhone } from "./phone";
import { getAttribution } from "./utm";
import { romeIsoString } from "./datetime";
import type { LeadValues } from "./validation";

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/** Evita che Google Sheets interpreti un valore come formula o come numero (es. "=…", "+39…"). */
function sheetSafe(value: string): string {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

export function buildLeadPayloads(v: LeadValues, now: Date = new Date()) {
  const digits = normalizeItalianPhone(v.telefono) ?? v.telefono.replace(/\D/g, "");
  const telefono = `+39 ${formatItalianPhone(digits)}`;
  const whatsapp = `https://wa.me/39${digits}`;
  const a = getAttribution();
  const pagina = window.location.href;
  const dataOra = romeIsoString(now);
  const t = (s: string) => s.trim();
  const orDash = (s: string) => (s.trim() ? s.trim() : "—");

  const email = {
    access_key: env.web3formsKey,
    subject: form.email.subject(t(v.nome), t(v.cognome)),
    from_name: form.email.fromName,
    replyto: t(v.email),
    Nome: t(v.nome),
    Cognome: t(v.cognome),
    Telefono: telefono,
    "WhatsApp diretto": whatsapp,
    Email: t(v.email),
    Obiettivo: v.obiettivo,
    "Fascia oraria": orDash(v.fascia),
    Messaggio: orDash(v.messaggio),
    "Consenso privacy": "Sì",
    "Consenso marketing": v.marketing ? "Sì" : "No",
    "Fonte (utm_source)": orDash(a.fonte),
    "Campagna (utm_campaign)": orDash(a.campagna),
    "Annuncio (utm_content)": orDash(a.annuncio),
    gclid: orDash(a.gclid),
    fbclid: orDash(a.fbclid),
    Pagina: pagina,
    "Data e ora": dataOra,
  };

  // Chiavi identiche a quelle lette da docs/google-apps-script.js.
  const sheet = {
    nome: sheetSafe(t(v.nome)),
    cognome: sheetSafe(t(v.cognome)),
    telefono: sheetSafe(telefono),
    email: sheetSafe(t(v.email)),
    obiettivo: sheetSafe(v.obiettivo),
    fascia_oraria: sheetSafe(v.fascia),
    messaggio: sheetSafe(t(v.messaggio)),
    consenso_marketing: v.marketing,
    fonte: sheetSafe(a.fonte),
    campagna: sheetSafe(a.campagna),
    annuncio: sheetSafe(a.annuncio),
    gclid: sheetSafe(a.gclid),
    fbclid: sheetSafe(a.fbclid),
    pagina: sheetSafe(pagina),
    data_ora: dataOra,
  };

  return { email, sheet, whatsapp, telefono };
}

export async function sendLead(v: LeadValues): Promise<boolean> {
  if (!env.web3formsKey) return false;
  const { email, sheet } = buildLeadPayloads(v);
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<void>((resolve) => {
    timer = setTimeout(() => {
      controller.abort();
      resolve();
    }, form.timeoutMs);
  });

  const emailRequest = fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(email),
    signal: controller.signal,
  })
    .then(async (res) => {
      const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
      return json?.success === true;
    })
    .catch(() => false);

  // Backup: risposta opaca (no-cors); `keepalive` lo completa anche se la pagina cambia subito dopo.
  const sheetRequest = env.sheetsWebhookUrl
    ? fetch(env.sheetsWebhookUrl, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(sheet),
      }).then(
        () => undefined,
        () => undefined,
      )
    : Promise.resolve(undefined);

  const [ok] = await Promise.all([emailRequest, Promise.race([sheetRequest, deadline])]);
  clearTimeout(timer);
  return ok;
}

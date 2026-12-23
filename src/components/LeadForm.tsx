"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { LoaderCircle, Lock } from "lucide-react";
import { contacts, form } from "@/content";
import { env } from "@/lib/env";
import { NATIVE_FORM_ACTION, sendLead } from "@/lib/submit";
import { markLeadPending } from "@/lib/tracking";
import {
  emptyLead,
  FIELD_ORDER,
  validateAll,
  validateField,
  type LeadErrors,
  type LeadField,
  type LeadValues,
} from "@/lib/validation";
import { WhatsAppIcon } from "./icons";
import { useIsClient } from "./useConsent";

/** Nome dell'input HTML per ogni campo (usati anche dall'invio nativo senza JavaScript). */
const INPUT_NAME: Record<LeadField, string> = {
  nome: "nome",
  cognome: "cognome",
  telefono: "telefono",
  email: "email",
  obiettivo: "obiettivo",
  fascia: "fascia_oraria",
  messaggio: "messaggio",
  privacy: "consenso_privacy",
  marketing: "consenso_marketing",
};

function ErrorText({ id, children }: { id: string; children?: ReactNode }) {
  return (
    <p id={id} aria-live="polite" className="mt-1.5 text-sm font-medium text-flex-red-light empty:mt-0">
      {children}
    </p>
  );
}

/**
 * §6 — L'UNICO modulo della pagina (`id="prova-gratuita"`): tutte le CTA portano qui.
 * Invio allo script Google (foglio + email alla palestra), redirect a /grazie?n={Nome}.
 */
export function LeadForm() {
  const [values, setValues] = useState<LeadValues>(emptyLead);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [touched, setTouched] = useState<Partial<Record<LeadField, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const sendingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const hydrated = useIsClient();

  function update<K extends LeadField>(field: K, value: LeadValues[K]) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors((prev) => ({ ...prev, [field]: validateField(field, next) }));
  }

  function blur(field: LeadField) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }));
  }

  function focusField(field: LeadField) {
    formRef.current?.querySelector<HTMLElement>(`[name="${INPUT_NAME[field]}"]`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return; // doppio click: un solo invio

    const all = validateAll(values);
    setErrors(all);
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
    const firstInvalid = FIELD_ORDER.find((f) => all[f]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    const grazie = `/grazie?n=${encodeURIComponent(values.nome.trim())}`;

    // Honeypot compilato: scarto silenzioso, nessuna richiesta e nessuna conversione.
    const honeypot = new FormData(event.currentTarget).get("botcheck");
    if (typeof honeypot === "string" && honeypot.trim() !== "") {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- caricamento completo voluto
      window.location.assign(grazie);
      return;
    }

    const ok = await sendLead(values);
    if (ok) {
      markLeadPending();
      // Caricamento completo di /grazie: lì partono le conversioni con gli script appena caricati.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign(grazie);
      return;
    }
    sendingRef.current = false;
    setStatus("error");
  }

  const whatsappFallback = `${contacts.whatsapp.url}?text=${encodeURIComponent(
    [
      contacts.whatsapp.prefilledMessage,
      "",
      `${form.fields.nome.label}: ${values.nome.trim()} ${values.cognome.trim()}`,
      `${form.fields.telefono.label}: ${values.telefono.trim()}`,
      `${form.fields.email.label}: ${values.email.trim()}`,
      `${form.fields.obiettivo.label}: ${values.obiettivo}`,
      values.fascia ? `${form.fields.fascia.label} ${values.fascia}` : "",
      values.messaggio.trim() ? `${form.fields.messaggio.label}: ${values.messaggio.trim()}` : "",
    ]
      .filter((line, i) => i < 2 || line !== "")
      .join("\n"),
  )}`;

  const invalid = (field: LeadField) => (errors[field] ? true : undefined);
  const describedBy = (field: LeadField, extra?: string) =>
    [errors[field] ? `${field}-error` : "", extra ?? ""].filter(Boolean).join(" ") || undefined;
  const remaining = form.fields.messaggio.maxLength - values.messaggio.length;

  return (
    <section
      id={form.anchor}
      aria-labelledby="titolo-modulo"
      className="relative rounded-lg border border-flex-red/70 bg-flex-black-deep p-5 shadow-[0_30px_80px_-30px_rgb(228_21_31/0.45)] sm:p-7"
    >
      <h2
        id="titolo-modulo"
        tabIndex={-1}
        data-focus-target=""
        className="font-title text-[2rem] leading-none sm:text-[2.35rem]"
      >
        <span className="text-chrome">{form.title}</span>
      </h2>
      <p className="mt-2 text-[0.975rem] text-flex-grey">{form.subtitle}</p>

      <form
        ref={formRef}
        method="post"
        action={NATIVE_FORM_ACTION}
        noValidate={hydrated}
        onSubmit={onSubmit}
        className="mt-6 space-y-4"
      >
        {/* Ripiego senza JavaScript: invio nativo (POST, mai GET con dati personali nell'URL). */}
        <input type="hidden" name="fonte" value="landing" />
        <input type="hidden" name="access_key" value={env.web3formsKey} />
        <input type="hidden" name="from_name" value={form.email.fromName} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="nome" className="mb-1.5 block text-[0.9375rem] font-semibold">
              {form.fields.nome.label}
            </label>
            <input
              id="nome"
              name="nome"
              type="text"
              autoComplete="given-name"
              enterKeyHint="next"
              required
              minLength={2}
              placeholder={form.fields.nome.placeholder}
              className="field-input"
              value={values.nome}
              onChange={(e) => update("nome", e.target.value)}
              onBlur={() => blur("nome")}
              aria-invalid={invalid("nome")}
              aria-describedby={describedBy("nome")}
            />
            <ErrorText id="nome-error">{errors.nome}</ErrorText>
          </div>
          <div>
            <label htmlFor="cognome" className="mb-1.5 block text-[0.9375rem] font-semibold">
              {form.fields.cognome.label}
            </label>
            <input
              id="cognome"
              name="cognome"
              type="text"
              autoComplete="family-name"
              enterKeyHint="next"
              required
              minLength={2}
              placeholder={form.fields.cognome.placeholder}
              className="field-input"
              value={values.cognome}
              onChange={(e) => update("cognome", e.target.value)}
              onBlur={() => blur("cognome")}
              aria-invalid={invalid("cognome")}
              aria-describedby={describedBy("cognome")}
            />
            <ErrorText id="cognome-error">{errors.cognome}</ErrorText>
          </div>
        </div>

        <div>
          <label htmlFor="telefono" className="mb-1.5 block text-[0.9375rem] font-semibold">
            {form.fields.telefono.label}
          </label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            required
            placeholder={form.fields.telefono.placeholder}
            className="field-input"
            value={values.telefono}
            onChange={(e) => update("telefono", e.target.value)}
            onBlur={() => blur("telefono")}
            aria-invalid={invalid("telefono")}
            aria-describedby={describedBy("telefono")}
          />
          <ErrorText id="telefono-error">{errors.telefono}</ErrorText>
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-[0.9375rem] font-semibold">
            {form.fields.email.label}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="next"
            required
            placeholder={form.fields.email.placeholder}
            className="field-input"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => blur("email")}
            aria-invalid={invalid("email")}
            aria-describedby={describedBy("email")}
          />
          <ErrorText id="email-error">{errors.email}</ErrorText>
        </div>

        <div>
          <label htmlFor="obiettivo" className="mb-1.5 block text-[0.9375rem] font-semibold">
            {form.fields.obiettivo.label}
          </label>
          <select
            id="obiettivo"
            name="obiettivo"
            required
            className="field-input"
            value={values.obiettivo}
            onChange={(e) => update("obiettivo", e.target.value)}
            onBlur={() => blur("obiettivo")}
            aria-invalid={invalid("obiettivo")}
            aria-describedby={describedBy("obiettivo")}
          >
            <option value="" disabled>
              {form.fields.obiettivo.placeholder}
            </option>
            {form.fields.obiettivo.options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <ErrorText id="obiettivo-error">{errors.obiettivo}</ErrorText>
        </div>

        <fieldset>
          <legend className="mb-2 text-[0.9375rem] font-semibold">
            {form.fields.fascia.label}{" "}
            <span className="font-normal text-flex-grey">{form.optional}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {form.fields.fascia.options.map((o) => (
              <label key={o} className="chip relative">
                <input
                  type="radio"
                  name="fascia_oraria"
                  value={o}
                  checked={values.fascia === o}
                  onChange={() => update("fascia", o)}
                />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="messaggio" className="mb-1.5 block text-[0.9375rem] font-semibold">
            {form.fields.messaggio.label}{" "}
            <span className="font-normal text-flex-grey">{form.optional}</span>
          </label>
          <textarea
            id="messaggio"
            name="messaggio"
            rows={3}
            maxLength={form.fields.messaggio.maxLength}
            className="field-input resize-y"
            value={values.messaggio}
            onChange={(e) => update("messaggio", e.target.value)}
            onBlur={() => blur("messaggio")}
            aria-invalid={invalid("messaggio")}
            aria-describedby={describedBy("messaggio", "messaggio-count")}
          />
          <p id="messaggio-count" className="mt-1 text-right text-xs text-flex-grey">
            {form.charactersLeft(remaining)}
          </p>
          <ErrorText id="messaggio-error">{errors.messaggio}</ErrorText>
        </div>

        <div>
          <div className="flex items-start gap-3">
            <input
              id="consenso_privacy"
              name="consenso_privacy"
              type="checkbox"
              required
              className="checkbox"
              checked={values.privacy}
              onChange={(e) => {
                update("privacy", e.target.checked);
                if (e.target.checked) setErrors((prev) => ({ ...prev, privacy: undefined }));
              }}
              onBlur={() => blur("privacy")}
              aria-invalid={invalid("privacy")}
              aria-describedby={describedBy("privacy")}
            />
            <label htmlFor="consenso_privacy" className="text-sm leading-relaxed text-white/90">
              {form.fields.privacy.before}
              <a href="/privacy" target="_blank" rel="noopener" className="font-semibold underline underline-offset-2">
                {form.fields.privacy.link}
              </a>
              {form.fields.privacy.after}
            </label>
          </div>
          <ErrorText id="privacy-error">{errors.privacy}</ErrorText>
        </div>

        <div className="flex items-start gap-3">
          <input
            id="consenso_marketing"
            name="consenso_marketing"
            type="checkbox"
            className="checkbox"
            checked={values.marketing}
            onChange={(e) => update("marketing", e.target.checked)}
          />
          <label htmlFor="consenso_marketing" className="text-sm leading-relaxed text-white/90">
            {form.fields.marketing}
          </label>
        </div>

        {/* Honeypot (§6.1): invisibile alle persone; se viene compilato l'invio viene scartato. */}
        <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
          <label htmlFor="botcheck">Non compilare questo campo</label>
          <input id="botcheck" name="botcheck" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>

        {status === "error" ? (
          <div role="alert" className="rounded-md border border-flex-red-light/60 bg-flex-red/10 p-4">
            <p className="text-[0.95rem] font-medium text-white">{form.sendError}</p>
            <a
              href={whatsappFallback}
              target="_blank"
              rel="noopener"
              className="btn-whatsapp mt-3 w-full"
            >
              <WhatsAppIcon size={22} />
              {form.sendErrorWhatsapp}
            </a>
          </div>
        ) : null}

        <button
          type="submit"
          className="btn-primary w-full !text-[1.3rem]"
          disabled={status === "sending"}
          aria-disabled={status === "sending" ? true : undefined}
        >
          {status === "sending" ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
              {form.submitting}
            </>
          ) : (
            <>
              <span className="btn-fx" aria-hidden="true" />
              {form.submit}
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-2 text-center text-sm text-flex-grey">
          <Lock className="size-4 shrink-0 text-flex-red" aria-hidden="true" />
          {form.reassurance}
        </p>
      </form>

      <p
        id="informativa-breve"
        className="mt-5 border-t border-white/10 pt-4 text-[0.8125rem] leading-relaxed text-flex-grey"
      >
        <strong className="font-semibold text-white/90">{form.privacyNotice.title}.</strong>{" "}
        {form.privacyNotice.text}{" "}
        <a href={contacts.email.href} className="whitespace-nowrap underline underline-offset-2 hover:text-white">
          {contacts.email.display}
        </a>
        .{" "}
        <a href="/privacy" target="_blank" rel="noopener" className="font-semibold text-white underline underline-offset-2">
          {form.privacyNotice.link}
        </a>
      </p>
    </section>
  );
}

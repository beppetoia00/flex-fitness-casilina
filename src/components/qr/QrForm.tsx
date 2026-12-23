"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { LoaderCircle, Lock } from "lucide-react";
import { contacts, form, qrPromo } from "@/content";
import { normalizeItalianPhone } from "@/lib/phone";
import { baseRecord, sendRecord } from "@/lib/submit";
import { markLeadPending } from "@/lib/tracking";
import { generateGiftCode, saveGift } from "@/lib/qr";
import { WhatsAppIcon } from "../icons";
import { useIsClient } from "../useConsent";

type Values = {
  nome: string;
  cognome: string;
  telefono: string;
  email: string;
  giaIscritto: string;
  privacy: boolean;
  marketing: boolean;
};
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = {
  nome: "",
  cognome: "",
  telefono: "",
  email: "",
  giaIscritto: "",
  privacy: false,
  marketing: false,
};
const ORDER: Field[] = ["nome", "cognome", "telefono", "email", "giaIscritto", "privacy"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INPUT_NAME: Record<Field, string> = {
  nome: "nome",
  cognome: "cognome",
  telefono: "telefono",
  email: "email",
  giaIscritto: "gia_iscritto",
  privacy: "consenso_privacy",
  marketing: "consenso_marketing",
};

function validate(field: Field, v: Values): string | undefined {
  switch (field) {
    case "nome":
      return v.nome.trim().length >= 2 ? undefined : form.errors.nome;
    case "cognome":
      return v.cognome.trim().length >= 2 ? undefined : form.errors.cognome;
    case "telefono":
      return normalizeItalianPhone(v.telefono) ? undefined : form.errors.telefono;
    case "email":
      return EMAIL_RE.test(v.email.trim()) ? undefined : form.errors.email;
    case "giaIscritto":
      return v.giaIscritto ? undefined : qrPromo.form.alreadyMember.error;
    case "privacy":
      return v.privacy ? undefined : form.errors.privacy;
    default:
      return undefined;
  }
}

function ErrorText({ id, children }: { id: string; children?: ReactNode }) {
  return (
    <p id={id} aria-live="polite" className="mt-1.5 text-sm font-medium text-flex-red-light empty:mt-0">
      {children}
    </p>
  );
}

/** Modulo "Ritira il tuo regalo": invio allo script Google, poi /qr/grazie?n=…&c=…. */
export function QrForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [code, setCode] = useState("");
  const sendingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const hydrated = useIsClient();

  function update<K extends Field>(field: K, value: Values[K]) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors((prev) => ({ ...prev, [field]: validate(field, next) }));
  }

  function blur(field: Field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validate(field, values) }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;

    const all: Errors = {};
    for (const f of ORDER) {
      const e = validate(f, values);
      if (e) all[f] = e;
    }
    setErrors(all);
    setTouched(Object.fromEntries(ORDER.map((f) => [f, true])));
    const first = ORDER.find((f) => all[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${INPUT_NAME[first]}"]`)?.focus();
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    // Lo stesso codice resta valido anche se l'utente riprova dopo un errore.
    const giftCode = code || generateGiftCode();
    setCode(giftCode);
    const nome = values.nome.trim();
    const grazie = `/qr/grazie?n=${encodeURIComponent(nome)}&c=${encodeURIComponent(giftCode)}`;

    const honeypot = new FormData(event.currentTarget).get("botcheck");
    if (typeof honeypot === "string" && honeypot.trim() !== "") {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- caricamento completo voluto
      window.location.assign(grazie);
      return;
    }

    const record = {
      ...baseRecord(qrPromo.fonte, values),
      campagna: qrPromo.campagna,
      codice_regalo: giftCode,
      gia_iscritto: values.giaIscritto,
    };
    const ok = await sendRecord(record, qrPromo.form.emailSubject(nome, values.cognome.trim(), giftCode));
    if (ok) {
      saveGift({ code: giftCode, nome });
      markLeadPending();
      // Caricamento completo di /qr/grazie: lì partono le conversioni.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign(grazie);
      return;
    }
    sendingRef.current = false;
    setStatus("error");
  }

  const whatsappFallback = `${contacts.whatsapp.url}?text=${encodeURIComponent(
    [
      qrPromo.thanks.whatsappMessage(code || "—"),
      "",
      `${form.fields.nome.label}: ${values.nome.trim()} ${values.cognome.trim()}`,
      `${form.fields.telefono.label}: ${values.telefono.trim()}`,
      `${form.fields.email.label}: ${values.email.trim()}`,
      `${qrPromo.form.alreadyMember.label} ${values.giaIscritto === "SI" ? "Sì" : values.giaIscritto === "NO" ? "No" : "—"}`,
    ].join("\n"),
  )}`;

  const invalid = (f: Field) => (errors[f] ? true : undefined);
  const describedBy = (f: Field) => (errors[f] ? `qr-${f}-error` : undefined);

  return (
    <section
      id="ritira-regalo"
      aria-labelledby="qr-titolo-modulo"
      className="relative rounded-lg border border-flex-red/70 bg-flex-black-deep p-5 shadow-[0_30px_80px_-30px_rgb(228_21_31/0.45)] sm:p-7"
    >
      <h2 id="qr-titolo-modulo" className="font-title text-[2rem] leading-none sm:text-[2.35rem]">
        <span className="text-chrome">{qrPromo.form.title}</span>
      </h2>

      <form ref={formRef} method="post" noValidate={hydrated} onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="qr-nome" className="mb-1.5 block text-[0.9375rem] font-semibold">
              {form.fields.nome.label}
            </label>
            <input
              id="qr-nome"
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
            <ErrorText id="qr-nome-error">{errors.nome}</ErrorText>
          </div>
          <div>
            <label htmlFor="qr-cognome" className="mb-1.5 block text-[0.9375rem] font-semibold">
              {form.fields.cognome.label}
            </label>
            <input
              id="qr-cognome"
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
            <ErrorText id="qr-cognome-error">{errors.cognome}</ErrorText>
          </div>
        </div>

        <div>
          <label htmlFor="qr-telefono" className="mb-1.5 block text-[0.9375rem] font-semibold">
            {form.fields.telefono.label}
          </label>
          <input
            id="qr-telefono"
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
          <ErrorText id="qr-telefono-error">{errors.telefono}</ErrorText>
        </div>

        <div>
          <label htmlFor="qr-email" className="mb-1.5 block text-[0.9375rem] font-semibold">
            {form.fields.email.label}
          </label>
          <input
            id="qr-email"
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
          <ErrorText id="qr-email-error">{errors.email}</ErrorText>
        </div>

        <fieldset aria-describedby={describedBy("giaIscritto")}>
          <legend className="mb-2 text-[0.9375rem] font-semibold">{qrPromo.form.alreadyMember.label}</legend>
          <div className="flex flex-wrap gap-2">
            {qrPromo.form.alreadyMember.options.map((o) => (
              <label key={o.value} className="chip relative">
                <input
                  type="radio"
                  name="gia_iscritto"
                  value={o.value}
                  required
                  checked={values.giaIscritto === o.value}
                  onChange={() => {
                    update("giaIscritto", o.value);
                    setErrors((prev) => ({ ...prev, giaIscritto: undefined }));
                  }}
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
          <ErrorText id="qr-giaIscritto-error">{errors.giaIscritto}</ErrorText>
        </fieldset>

        <div>
          <div className="flex items-start gap-3">
            <input
              id="qr-consenso_privacy"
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
            <label htmlFor="qr-consenso_privacy" className="text-sm leading-relaxed text-white/90">
              {form.fields.privacy.before}
              <a href="/privacy" target="_blank" rel="noopener" className="font-semibold underline underline-offset-2">
                {form.fields.privacy.link}
              </a>
              {form.fields.privacy.after}
            </label>
          </div>
          <ErrorText id="qr-privacy-error">{errors.privacy}</ErrorText>
        </div>

        <div className="flex items-start gap-3">
          <input
            id="qr-consenso_marketing"
            name="consenso_marketing"
            type="checkbox"
            className="checkbox"
            checked={values.marketing}
            onChange={(e) => update("marketing", e.target.checked)}
          />
          <label htmlFor="qr-consenso_marketing" className="text-sm leading-relaxed text-white/90">
            {form.fields.marketing}
          </label>
        </div>

        <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
          <label htmlFor="qr-botcheck">Non compilare questo campo</label>
          <input id="qr-botcheck" name="botcheck" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>

        {status === "error" ? (
          <div role="alert" className="rounded-md border border-flex-red-light/60 bg-flex-red/10 p-4">
            <p className="text-[0.95rem] font-medium text-white">{form.sendError}</p>
            <a href={whatsappFallback} target="_blank" rel="noopener" className="btn-whatsapp mt-3 w-full">
              <WhatsAppIcon size={22} />
              {form.sendErrorWhatsapp}
            </a>
          </div>
        ) : null}

        <button
          type="submit"
          className="btn-primary w-full !text-[1.2rem]"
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
              {qrPromo.form.submit}
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-2 text-center text-sm text-flex-grey">
          <Lock className="size-4 shrink-0 text-flex-red" aria-hidden="true" />
          {qrPromo.form.reassurance}
        </p>
      </form>

      <p className="mt-5 border-t border-white/10 pt-4 text-[0.8125rem] leading-relaxed text-flex-grey">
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

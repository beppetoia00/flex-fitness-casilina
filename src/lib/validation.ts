import { form } from "@/content";
import { normalizeItalianPhone } from "./phone";

export type LeadValues = {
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

export type LeadField = keyof LeadValues;
export type LeadErrors = Partial<Record<LeadField, string>>;

export const emptyLead: LeadValues = {
  nome: "",
  cognome: "",
  telefono: "",
  email: "",
  obiettivo: "",
  fascia: "",
  messaggio: "",
  privacy: false,
  marketing: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Ordine dei campi: serve per spostare il focus sul primo errore. */
export const FIELD_ORDER: LeadField[] = [
  "nome",
  "cognome",
  "telefono",
  "email",
  "obiettivo",
  "fascia",
  "messaggio",
  "privacy",
];

export function validateField(field: LeadField, v: LeadValues): string | undefined {
  switch (field) {
    case "nome":
      return v.nome.trim().length >= 2 ? undefined : form.errors.nome;
    case "cognome":
      return v.cognome.trim().length >= 2 ? undefined : form.errors.cognome;
    case "telefono":
      return normalizeItalianPhone(v.telefono) ? undefined : form.errors.telefono;
    case "email":
      return EMAIL_RE.test(v.email.trim()) ? undefined : form.errors.email;
    case "obiettivo":
      return form.fields.obiettivo.options.includes(v.obiettivo) ? undefined : form.errors.obiettivo;
    case "messaggio":
      return v.messaggio.length <= form.fields.messaggio.maxLength ? undefined : form.errors.messaggio;
    case "privacy":
      return v.privacy ? undefined : form.errors.privacy;
    default:
      return undefined;
  }
}

export function validateAll(v: LeadValues): LeadErrors {
  const errors: LeadErrors = {};
  for (const field of FIELD_ORDER) {
    const e = validateField(field, v);
    if (e) errors[field] = e;
  }
  return errors;
}

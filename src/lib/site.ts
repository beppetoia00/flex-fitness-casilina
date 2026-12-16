import { site } from "@/content";

/** URL assoluto del sito: dominio di content.ts, altrimenti URL di produzione Vercel, altrimenti localhost. */
export function getSiteUrl(): string {
  if (site.url) return site.url.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

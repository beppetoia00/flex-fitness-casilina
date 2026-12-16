/** Campagna di provenienza (§6.1): letta dall'URL all'arrivo e conservata per la sessione. */
const KEY = "flex_attribution";

export type Attribution = {
  fonte: string;
  campagna: string;
  annuncio: string;
  gclid: string;
  fbclid: string;
};

const PARAMS: [keyof Attribution, string][] = [
  ["fonte", "utm_source"],
  ["campagna", "utm_campaign"],
  ["annuncio", "utm_content"],
  ["gclid", "gclid"],
  ["fbclid", "fbclid"],
];

const EMPTY: Attribution = { fonte: "", campagna: "", annuncio: "", gclid: "", fbclid: "" };

export function captureAttribution(search: string = window.location.search): void {
  const params = new URLSearchParams(search);
  if (!PARAMS.some(([, p]) => params.get(p))) return; // nessun parametro: si tiene quanto già salvato
  const data = { ...EMPTY };
  for (const [key, param] of PARAMS) data[key] = (params.get(param) ?? "").slice(0, 300);
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* sessionStorage non disponibile */
  }
}

export function getAttribution(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw);
    const out = { ...EMPTY };
    for (const [key] of PARAMS) out[key] = typeof parsed[key] === "string" ? parsed[key] : "";
    return out;
  } catch {
    return { ...EMPTY };
  }
}

import { reviewDatesHideAfter, showReviewDates } from "@/content";

/** Tronca a `max` caratteri senza spezzare le parole. */
export function truncateText(text: string, max: number): { short: string; truncated: boolean } {
  if (text.length <= max) return { short: text, truncated: false };
  let cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > max * 0.6) cut = cut.slice(0, lastSpace);
  return { short: `${cut.replace(/[\s,.;:!?–—-]+$/u, "")}…`, truncated: true };
}

/** Le date "x mesi fa" si mostrano solo se abilitate e prima della scadenza (§4.8). */
export function reviewDatesVisible(now: number = Date.now()): boolean {
  return showReviewDates && now <= Date.parse(reviewDatesHideAfter);
}

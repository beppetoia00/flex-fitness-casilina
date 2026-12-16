import { openingHours } from "@/content";
import { romeParts } from "./datetime";

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Domenica di Pasqua (algoritmo gregoriano anonimo). */
function easter(year: number): { month: number; day: number } {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { month, day };
}

/**
 * Festività nazionali italiane + Santi Pietro e Paolo (patroni di Roma, 29/6).
 * Gli orari dei festivi non sono confermati (§4.9, §12): in quei giorni non mostriamo
 * "Aperto ora / Chiuso ora" per non dare un'informazione sbagliata.
 */
export function isRomeHoliday(year: number, month: number, day: number): boolean {
  const fixed = ["1-1", "1-6", "4-25", "5-1", "6-2", "6-29", "8-15", "11-1", "12-8", "12-25", "12-26"];
  if (year >= 2026) fixed.push("10-4"); // San Francesco, di nuovo festa nazionale dal 2026
  if (fixed.includes(`${month}-${day}`)) return true;
  const e = easter(year);
  const easterDate = Date.UTC(year, e.month - 1, e.day);
  const today = Date.UTC(year, month - 1, day);
  const diff = Math.round((today - easterDate) / 86_400_000);
  return diff === 0 || diff === 1; // Pasqua e Pasquetta
}

export type OpenStatus = {
  /** Indice della riga di `openingHours` che contiene il giorno di oggi. */
  rowIndex: number;
  /** true = aperto, false = chiuso, null = festivo (stato non mostrato). */
  open: boolean | null;
};

export function getOpenStatus(date: Date = new Date()): OpenStatus {
  const p = romeParts(date);
  const rowIndex = openingHours.findIndex((row) => row.days.includes(p.weekday));
  if (isRomeHoliday(p.year, p.month, p.day)) return { rowIndex, open: null };
  if (rowIndex === -1) return { rowIndex, open: false };
  const row = openingHours[rowIndex];
  const now = p.hour * 60 + p.minute;
  return { rowIndex, open: now >= toMinutes(row.opens) && now < toMinutes(row.closes) };
}

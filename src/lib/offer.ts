import type { StackItem } from "@/content";

export type VisibleStackItem = StackItem & { text: string };

/** Voci dello stack con descrizione definita (le voci con dati TODO restano nascoste). */
export function visibleStackItems(items: StackItem[]): VisibleStackItem[] {
  return items.filter((i): i is VisibleStackItem => typeof i.text === "string" && i.text.length > 0);
}

/** Totale solo se TUTTI i valori delle voci visibili sono confermati; altrimenti null (nota legale §4.5). */
export function stackTotal(items: StackItem[]): number | null {
  if (items.length === 0 || items.some((i) => typeof i.value !== "number")) return null;
  return items.reduce((sum, i) => sum + (i.value as number), 0);
}

export function formatEuro(value: number): string {
  return `€${value.toLocaleString("it-IT", { maximumFractionDigits: 2 })}`;
}

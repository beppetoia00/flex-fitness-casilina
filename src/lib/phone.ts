/**
 * Normalizza un numero italiano (§6.1): accetta +39 / 0039, spazi, trattini (e punti, slash, parentesi).
 * Dopo la normalizzazione servono 9–11 cifre: cellulare che inizia con 3 o fisso che inizia con 0.
 * Ritorna le sole cifre nazionali (es. "3514546263") oppure null se non valido.
 */
export function normalizeItalianPhone(input: string): string | null {
  const raw = input.trim();
  if (!raw || !/^[+\d\s\-./()]+$/.test(raw)) return null;
  let digits = raw.replace(/[\s\-./()]/g, "");
  if (digits.startsWith("+39")) digits = digits.slice(3);
  else if (digits.startsWith("0039")) digits = digits.slice(4);
  else if (digits.includes("+")) return null;
  if (!/^\d{9,11}$/.test(digits)) return null;
  if (!/^[03]/.test(digits)) return null;
  return digits;
}

/** Formato leggibile: "351 454 6263", "06 4544 5587". */
export function formatItalianPhone(digits: string): string {
  if (digits.startsWith("3") && digits.length === 10) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  if (digits.startsWith("06") && digits.length === 10) {
    return `06 ${digits.slice(2, 6)} ${digits.slice(6)}`;
  }
  return digits;
}

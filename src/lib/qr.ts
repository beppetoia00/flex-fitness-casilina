import { qrPromo } from "@/content";

/** Caratteri del codice regalo: niente 0/O/1/I per evitare confusione al banco. */
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const CODE_RE = /^FLEX-[A-HJ-NP-Z2-9]{4}$/;

export function generateGiftCode(): string {
  const bytes = new Uint8Array(4);
  try {
    crypto.getRandomValues(bytes);
  } catch {
    for (let i = 0; i < 4; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return `FLEX-${Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("")}`;
}

export function cleanGiftCode(raw: string | null | undefined): string {
  const code = (raw ?? "").trim().toUpperCase();
  return CODE_RE.test(code) ? code : "";
}

export type SavedGift = { code: string; nome: string };

export function readSavedGiftRaw(): string | null {
  try {
    return window.localStorage.getItem(qrPromo.storageKey);
  } catch {
    return null;
  }
}

export function parseSavedGift(raw: string | null): SavedGift | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SavedGift>;
    const code = cleanGiftCode(parsed.code);
    return code ? { code, nome: typeof parsed.nome === "string" ? parsed.nome.slice(0, 40) : "" } : null;
  } catch {
    return null;
  }
}

export function readSavedGift(): SavedGift | null {
  return parseSavedGift(readSavedGiftRaw());
}

export function saveGift(gift: SavedGift): void {
  try {
    window.localStorage.setItem(qrPromo.storageKey, JSON.stringify(gift));
  } catch {
    /* localStorage non disponibile */
  }
}

/** Nome sicuro da mostrare (solo lettere, spazi, apostrofi e trattini; max 40 caratteri). */
export function cleanDisplayName(raw: string | null | undefined): string {
  if (!raw) return "";
  return raw
    .normalize("NFC")
    .replace(/[^\p{L}\p{M}' -]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40);
}

/** Coriandoli leggeri su canvas (una volta sola, ~1,2 s). Nessuna libreria. */
export function fireConfetti(origin?: { x: number; y: number }): void {
  if (typeof window === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: `${w}px`,
    height: `${h}px`,
    pointerEvents: "none",
    zIndex: "60",
  });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);
  const colors = ["#E4151F", "#FFFFFF", "#C9C9C9", "#FF4D55", "#9A9A9A"];
  const ox = origin?.x ?? w / 2;
  const oy = origin?.y ?? h / 2;
  const parts = Array.from({ length: 110 }, () => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
    const speed = 7 + Math.random() * 9;
    return {
      x: ox,
      y: oy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  });
  const start = performance.now();
  const duration = 1400;
  const frame = (now: number) => {
    const t = now - start;
    ctx.clearRect(0, 0, w, h);
    const fade = Math.max(0, 1 - t / duration);
    for (const p of parts) {
      p.vy += 0.35;
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
    if (t < duration) requestAnimationFrame(frame);
    else canvas.remove();
  };
  requestAnimationFrame(frame);
}

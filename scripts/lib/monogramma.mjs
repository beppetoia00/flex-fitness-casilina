// Estrae il monogramma "FF" (F bianca + F rossa) dal logo ufficiale, senza ridisegnarlo.
// I pixel delle due F vengono isolati con un riempimento per connessione a partire da un punto
// interno a ciascuna lettera; tutto il resto diventa nero #1D1D1B (lo stesso nero del logo).
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const LOGO = path.join(ROOT, "public/logo-flex-fitness.png");
export const FLEX_BLACK = { r: 0x1d, g: 0x1d, b: 0x1b };

// Zona del logo che contiene il monogramma (coordinate sul PNG originale 4327×1690).
const ZONA = { left: 3000, top: 60, width: 1120, height: 1100 };
// Un punto dentro la F bianca (barra superiore) e uno dentro la F rossa (barra superiore).
const SEMI = { bianca: [3600, 230], rossa: [3700, 620] };

const eBianco = (r, g, b, a) => a > 128 && r > 200 && g > 200 && b > 200;
const eRosso = (r, g, b, a) => a > 128 && r > 150 && g < 90 && b < 90;

function riempi(data, W, H, sx, sy, predicato, maschera) {
  const coda = [sx + sy * W];
  const visti = new Uint8Array(W * H);
  visti[coda[0]] = 1;
  let n = 0;
  while (coda.length) {
    const p = coda.pop();
    const i = p * 4;
    if (!predicato(data[i], data[i + 1], data[i + 2], data[i + 3])) continue;
    maschera[p] = 1;
    n++;
    const x = p % W;
    const y = (p - x) / W;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const q = nx + ny * W;
      if (!visti[q]) {
        visti[q] = 1;
        coda.push(q);
      }
    }
  }
  return n;
}

function dilata(maschera, W, H, raggio) {
  const out = new Uint8Array(maschera);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (!maschera[x + y * W]) continue;
      for (let dy = -raggio; dy <= raggio; dy++) {
        for (let dx = -raggio; dx <= raggio; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < W && ny < H) out[nx + ny * W] = 1;
        }
      }
    }
  }
  return out;
}

/** Ritorna un PNG quadrato del monogramma su fondo #1D1D1B con margine `padding` (0–0.5). */
export async function estraiMonogramma({ padding = 0.14 } = {}) {
  const { data, info } = await sharp(LOGO)
    .extract(ZONA)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const W = info.width;
  const H = info.height;
  const maschera = new Uint8Array(W * H);
  const nBianca = riempi(data, W, H, SEMI.bianca[0] - ZONA.left, SEMI.bianca[1] - ZONA.top, eBianco, maschera);
  const nRossa = riempi(data, W, H, SEMI.rossa[0] - ZONA.left, SEMI.rossa[1] - ZONA.top, eRosso, maschera);
  if (nBianca < 50000 || nRossa < 50000) {
    throw new Error(`Monogramma non trovato (pixel F bianca: ${nBianca}, F rossa: ${nRossa})`);
  }
  // 3 px in più per includere i bordi sfumati (antialias) originali, già fusi sul nero del logo.
  const m = dilata(maschera, W, H, 3);
  let minX = W, minY = H, maxX = 0, maxY = 0;
  const out = Buffer.alloc(W * H * 3);
  for (let p = 0; p < W * H; p++) {
    const x = p % W;
    const y = (p - x) / W;
    const i = p * 4;
    const a = data[i + 3] / 255;
    if (m[p]) {
      // pixel originale composto sul nero del logo
      out[p * 3] = Math.round(data[i] * a + FLEX_BLACK.r * (1 - a));
      out[p * 3 + 1] = Math.round(data[i + 1] * a + FLEX_BLACK.g * (1 - a));
      out[p * 3 + 2] = Math.round(data[i + 2] * a + FLEX_BLACK.b * (1 - a));
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    } else {
      out[p * 3] = FLEX_BLACK.r;
      out[p * 3 + 1] = FLEX_BLACK.g;
      out[p * 3 + 2] = FLEX_BLACK.b;
    }
  }
  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const lato = Math.round(Math.max(bw, bh) / (1 - 2 * padding));
  const ritaglio = await sharp(out, { raw: { width: W, height: H, channels: 3 } })
    .extract({ left: minX, top: minY, width: bw, height: bh })
    .png()
    .toBuffer();
  return sharp({ create: { width: lato, height: lato, channels: 3, background: FLEX_BLACK } })
    .composite([{ input: ritaglio, left: Math.round((lato - bw) / 2), top: Math.round((lato - bh) / 2) }])
    .png()
    .toBuffer();
}

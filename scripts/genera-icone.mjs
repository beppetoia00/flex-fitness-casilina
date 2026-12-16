// Genera favicon e icone dal monogramma "FF" del logo ufficiale (§8 del brief)
// e una versione leggera del logo per l'immagine Open Graph.
// Uso: npm run genera:icone   (da rilanciare solo se cambia il logo)
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { estraiMonogramma, LOGO } from "./lib/monogramma.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP = path.join(ROOT, "src/app");

function creaIco(pngs) {
  // Formato ICO con immagini PNG incorporate (supportato da tutti i browser moderni).
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const voci = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, buffer } of pngs) {
    const v = Buffer.alloc(16);
    v.writeUInt8(size >= 256 ? 0 : size, 0);
    v.writeUInt8(size >= 256 ? 0 : size, 1);
    v.writeUInt8(0, 2);
    v.writeUInt8(0, 3);
    v.writeUInt16LE(1, 4);
    v.writeUInt16LE(32, 6);
    v.writeUInt32LE(buffer.length, 8);
    v.writeUInt32LE(offset, 12);
    offset += buffer.length;
    voci.push(v);
  }
  return Buffer.concat([header, ...voci, ...pngs.map((p) => p.buffer)]);
}

await mkdir(APP, { recursive: true });
const monogramma = await estraiMonogramma({ padding: 0.12 });

await sharp(monogramma).resize(512, 512).png({ compressionLevel: 9 }).toFile(path.join(APP, "icon.png"));
await sharp(monogramma).resize(180, 180).png({ compressionLevel: 9 }).toFile(path.join(APP, "apple-icon.png"));

const piccole = await Promise.all(
  [16, 32, 48].map(async (size) => ({
    size,
    buffer: await sharp(monogramma).resize(size, size).png({ compressionLevel: 9 }).toBuffer(),
  })),
);
await writeFile(path.join(APP, "favicon.ico"), creaIco(piccole));

// Logo ridotto per l'immagine Open Graph (ImageResponse ha un limite di 500 KB).
await mkdir(path.join(APP, "_og"), { recursive: true });
await sharp(LOGO).resize({ width: 1000 }).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(path.join(APP, "_og/logo-og.png"));

// Monogramma per il pin della mappa statica (usato da genera-mappa.mjs).
await mkdir(path.join(ROOT, "scripts/assets"), { recursive: true });
await sharp(monogramma).resize(256, 256).png().toFile(path.join(ROOT, "scripts/assets/monogramma-ff.png"));

console.log("Icone generate: src/app/icon.png, apple-icon.png, favicon.ico, _og/logo-og.png, scripts/assets/monogramma-ff.png");

// Genera UNA VOLTA la mappa statica mostrata prima del consenso cookie (§4.9 del brief):
// tile OpenStreetMap, centro 41.8637017, 12.650545, zoom 16, 1200×720, filtro scuro,
// pin rosso #E4151F con il monogramma "FF" sopra l'indirizzo.
// L'attribuzione "© OpenStreetMap contributors" è mostrata come testo HTML sopra l'immagine
// (§9: nessun testo dentro le immagini). Uso: npm run genera:mappa
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/mappa-flex-fitness.webp");
const MONOGRAMMA = path.join(ROOT, "scripts/assets/monogramma-ff.png");

const LAT = 41.8637017;
const LNG = 12.650545;
const ZOOM = 16;
const W = 1200;
const H = 720;
const TILE = 256;
// User-Agent generico che identifica lo script, come chiede la policy dei tile OSM.
const USER_AGENT = "flex-fitness-landing-static-map/1.0 (generazione una tantum di una mappa statica)";

const scala = TILE * 2 ** ZOOM;
const cx = ((LNG + 180) / 360) * scala;
const latRad = (LAT * Math.PI) / 180;
const cy = ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * scala;

const left = Math.round(cx - W / 2);
const top = Math.round(cy - H / 2);
const tx0 = Math.floor(left / TILE);
const ty0 = Math.floor(top / TILE);
const tx1 = Math.floor((left + W - 1) / TILE);
const ty1 = Math.floor((top + H - 1) / TILE);

const tiles = [];
for (let ty = ty0; ty <= ty1; ty++) {
  for (let tx = tx0; tx <= tx1; tx++) {
    const url = `https://tile.openstreetmap.org/${ZOOM}/${tx}/${ty}.png`;
    const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!res.ok) throw new Error(`Tile ${url}: HTTP ${res.status}`);
    tiles.push({ input: Buffer.from(await res.arrayBuffer()), left: (tx - tx0) * TILE, top: (ty - ty0) * TILE });
    await new Promise((r) => setTimeout(r, 150)); // nessun download a raffica
  }
}
console.log(`Scaricati ${tiles.length} tile (zoom ${ZOOM}, x ${tx0}-${tx1}, y ${ty0}-${ty1})`);

const mosaico = await sharp({
  create: { width: (tx1 - tx0 + 1) * TILE, height: (ty1 - ty0 + 1) * TILE, channels: 3, background: "#ffffff" },
})
  .composite(tiles)
  .png()
  .toBuffer();

// Filtro scuro: inversione + rotazione tinta (strade e scritte chiare su fondo scuro), poco saturo.
const scura = await sharp(mosaico)
  .extract({ left: left - tx0 * TILE, top: top - ty0 * TILE, width: W, height: H })
  .negate({ alpha: false })
  .modulate({ hue: 180, saturation: 0.28, brightness: 0.92 })
  .linear(1.08, -10)
  .png()
  .toBuffer();

// Pin rosso con il monogramma FF (punta del pin esattamente sulle coordinate della palestra).
const PIN_W = 112;
const PIN_H = 148;
const pinSvg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${PIN_W}" height="${PIN_H}" viewBox="0 0 ${PIN_W} ${PIN_H}">
  <path d="M56 145 C56 145 104 88 104 54 A48 48 0 1 0 8 54 C8 88 56 145 56 145 Z" fill="#E4151F" stroke="#FFFFFF" stroke-width="5"/>
  <circle cx="56" cy="54" r="36" fill="#1D1D1B"/>
</svg>`);
const monogramma = await sharp(MONOGRAMMA).resize(60, 60).png().toBuffer();
const pin = await sharp(pinSvg).composite([{ input: monogramma, left: 56 - 30, top: 54 - 30 }]).png().toBuffer();
const ombra = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40"><ellipse cx="60" cy="20" rx="34" ry="10" fill="#000" fill-opacity="0.55"/></svg>`);
const ombraSfocata = await sharp(ombra).blur(4).png().toBuffer();

await sharp(scura)
  .composite([
    { input: ombraSfocata, left: W / 2 - 60, top: H / 2 - 20 },
    { input: pin, left: W / 2 - PIN_W / 2, top: H / 2 - 145 },
  ])
  .webp({ quality: 80 })
  .toFile(OUT);

console.log(`Mappa salvata in ${path.relative(ROOT, OUT)} (${W}×${H})`);

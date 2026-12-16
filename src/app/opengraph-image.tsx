import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { seo } from "@/content";

// Generato una volta al build (necessario anche per l'export statico).
export const dynamic = "force-static";

// §8 Open Graph 1200×630: fondo nero + logo + "Prova gratuita 7 giorni".
export const alt = seo.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = readFile(join(process.cwd(), "src/app/_og/BarlowCondensed-ExtraBoldItalic.ttf"));
const logo = readFile(join(process.cwd(), "src/app/_og/logo-og.png"));

export default async function OpengraphImage() {
  const [fontData, logoData] = await Promise.all([font, logo]);
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#1D1D1B",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -100,
            top: 470,
            width: 1400,
            height: 90,
            background: "linear-gradient(90deg, rgba(228,21,31,0), rgba(228,21,31,0.35), rgba(228,21,31,0))",
            transform: "rotate(-8deg)",
          }}
        />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- immagine Open Graph generata, non è HTML della pagina */}
        <img src={logoSrc} width={780} height={305} />
        <div
          style={{
            marginTop: 34,
            display: "flex",
            background: "#E4151F",
            padding: "8px 40px 14px",
            transform: "skewX(-8deg)",
            borderRadius: 6,
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Barlow Condensed",
              fontStyle: "italic",
              fontWeight: 800,
              fontSize: 74,
              color: "#FFFFFF",
              textTransform: "uppercase",
              letterSpacing: -0.5,
            }}
          >
            {seo.ogText}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Barlow Condensed", data: fontData, style: "italic", weight: 800 }],
    },
  );
}

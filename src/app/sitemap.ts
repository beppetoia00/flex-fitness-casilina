import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

// Generato una volta al build (necessario anche per l'export statico).
export const dynamic = "force-static";

// /grazie, /qr e /qr/grazie sono escluse (§8).
export default function sitemap(): MetadataRoute.Sitemap {
  const url = getSiteUrl();
  const lastModified = new Date("2026-12-16");
  return [
    { url: `${url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${url}/cookie`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}

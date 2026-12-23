import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

// Generato una volta al build (necessario anche per l'export statico).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/grazie", "/qr"] }],
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}

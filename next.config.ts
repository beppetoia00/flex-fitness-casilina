import type { NextConfig } from "next";

/**
 * Sito interamente statico: nessuna API route, nessuna server action, nessun dato a richiesta.
 * `cacheComponents` / `partialPrefetching` (attivi di default nel template di Next 16.5) sono
 * disattivati perché non compatibili con `output: "export"`: così l'export statico resta possibile
 * (vedi README → "Export statico").
 */
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Cartella di build separata per i test di collaudo (vedi tests/e2e/servers.mjs).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // `STATIC_EXPORT=1 npm run build` → sito statico nella cartella out/ (hosting senza Node).
  ...(staticExport ? { output: "export" as const } : {}),
  poweredByHeader: false,
  images: {
    qualities: [75, 85],
    // Con l'export statico non c'è il server che ottimizza le immagini.
    unoptimized: staticExport,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Navigazione a pagina intera VOLUTA: ogni pagina ricarica gli script di tracciamento
      // (un solo PageView per pagina, conversioni su /grazie a caricamento completo).
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // build dei test di collaudo e report
    ".next-*/**",
    "test-results/**",
    "playwright-report/**",
    // codice Apps Script da incollare nel foglio Google (copiato identico dal brief)
    "docs/**",
  ]),
  {
    // le fixture di Playwright usano un parametro chiamato `use`: non è l'hook di React
    files: ["tests/**"],
    rules: { "react-hooks/rules-of-hooks": "off" },
  },
]);

export default eslintConfig;

// Avvia due build di produzione per il collaudo (§11):
//  - :3200 con chiavi FINTE (le richieste verso Web3Forms, Sheets, Meta, Google sono intercettate dai test)
//  - :3300 SENZA chiavi (verifica che senza variabili non si carichi nulla e non ci siano errori)
import { execSync, spawn } from "node:child_process";

export const FAKE_ENV = {
  NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY: "test-access-key",
  NEXT_PUBLIC_SHEETS_WEBHOOK_URL: "https://script.google.com/macros/s/TEST-DEPLOYMENT/exec",
  NEXT_PUBLIC_META_PIXEL_ID: "111122223333444",
  NEXT_PUBLIC_GA4_ID: "G-TEST123456",
  NEXT_PUBLIC_GOOGLE_ADS_ID: "AW-123456789",
  NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL: "TestLeadLabel",
};
const EMPTY_ENV = Object.fromEntries(Object.keys(FAKE_ENV).map((k) => [k, ""]));

if (process.argv[1] && process.argv[1].endsWith("servers.mjs")) {
  const build = (extra) =>
    execSync("npx next build", { stdio: "inherit", env: { ...process.env, ...extra } });
  build({ ...FAKE_ENV, NEXT_DIST_DIR: ".next-test" });
  build({ ...EMPTY_ENV, NEXT_DIST_DIR: ".next-nokeys" });
  const start = (dir, port) =>
    spawn("npx", ["next", "start", "-p", String(port)], {
      stdio: "inherit",
      env: { ...process.env, NEXT_DIST_DIR: dir },
    });
  const servers = [start(".next-test", 3200), start(".next-nokeys", 3300)];
  const stop = () => {
    for (const s of servers) s.kill();
    process.exit(0);
  };
  process.on("SIGTERM", stop);
  process.on("SIGINT", stop);
}

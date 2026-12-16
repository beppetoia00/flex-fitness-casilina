import type { Metadata } from "next";
import { business, contacts, cookieBanner, footer, seo } from "@/content";
import { LegalPage } from "@/components/LegalPage";
import { CookiePreferencesButton } from "@/components/FooterClient";

export const metadata: Metadata = {
  title: seo.cookieTitle,
  alternates: { canonical: "/cookie" },
};

// §7: elenco dei cookie tecnici e di terze parti (Meta Pixel, GA4, Google Ads, Google Maps).
export default function CookiePage() {
  return (
    <LegalPage title="Cookie policy">
      <p>
        Questa pagina spiega quali cookie e strumenti simili usa il sito di {business.name} (titolare:{" "}
        {business.legalName}, P.IVA {business.vatNumber}). I cookie sono piccoli file che il sito salva sul tuo
        dispositivo; funzionano in modo simile anche la memoria locale (&laquo;localStorage&raquo;) e la memoria di
        sessione (&laquo;sessionStorage&raquo;) del browser.
      </p>
      <p>
        Prima del tuo consenso usiamo solo strumenti tecnici: Meta Pixel, Google Analytics, Google Ads e la mappa di
        Google Maps si attivano solo se li accetti nel banner. Al posto della mappa di Google mostriamo
        un&apos;immagine salvata sul nostro sito (dati © OpenStreetMap contributors), che non invia dati a terzi.
      </p>

      <h2>Come cambiare la tua scelta</h2>
      <p>
        Puoi cambiare o ritirare il consenso in qualsiasi momento da &laquo;{footer.cookiePreferences}&raquo; in fondo a
        ogni pagina oppure da qui:{" "}
        <CookiePreferencesButton className="font-semibold text-white underline underline-offset-4" />. La scelta resta
        valida per {cookieBanner.validityMonths} mesi; dopo ti chiediamo di nuovo. Se ritiri un consenso cancelliamo i
        cookie di statistica e marketing salvati dal nostro dominio. Puoi anche cancellare i cookie dalle impostazioni del
        browser.
      </p>

      <h2>Strumenti tecnici (sempre attivi)</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Nome</th>
              <th scope="col">Tipo</th>
              <th scope="col">A cosa serve</th>
              <th scope="col">Durata</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>flex_consent</td>
              <td>localStorage, prima parte</td>
              <td>Ricorda le tue scelte sui cookie.</td>
              <td>{cookieBanner.validityMonths} mesi</td>
            </tr>
            <tr>
              <td>flex_attribution</td>
              <td>sessionStorage, prima parte</td>
              <td>
                Conserva la campagna da cui arrivi (utm_source, utm_campaign, utm_content, gclid, fbclid) per allegarla alla
                tua richiesta, solo se invii il modulo.
              </td>
              <td>Fino alla chiusura della scheda</td>
            </tr>
            <tr>
              <td>flex_splash_seen</td>
              <td>sessionStorage, prima parte</td>
              <td>Mostra la schermata di caricamento solo alla prima pagina aperta.</td>
              <td>Fino alla chiusura della scheda</td>
            </tr>
            <tr>
              <td>flex_lead_pending, flex_lead_sent_*</td>
              <td>sessionStorage, prima parte</td>
              <td>Evitano di contare due volte la stessa richiesta inviata.</td>
              <td>Fino alla chiusura della scheda</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Strumenti di terze parti (solo con il tuo consenso)</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Categoria</th>
              <th scope="col">Servizio e fornitore</th>
              <th scope="col">Cookie principali</th>
              <th scope="col">A cosa serve</th>
              <th scope="col">Durata indicativa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{cookieBanner.categories.statistiche.label}</td>
              <td>Google Analytics 4 — Google Ireland Limited</td>
              <td>_ga, _ga_&lt;ID&gt;</td>
              <td>Misura in forma aggregata come viene usata la pagina.</td>
              <td>Fino a 2 anni</td>
            </tr>
            <tr>
              <td>{cookieBanner.categories.marketing.label}</td>
              <td>Google Ads — Google Ireland Limited</td>
              <td>_gcl_au e simili</td>
              <td>Misura le richieste arrivate dagli annunci Google.</td>
              <td>90 giorni</td>
            </tr>
            <tr>
              <td>{cookieBanner.categories.marketing.label}</td>
              <td>Meta Pixel — Meta Platforms Ireland Limited</td>
              <td>_fbp, _fbc</td>
              <td>Misura le richieste arrivate dagli annunci su Facebook e Instagram.</td>
              <td>90 giorni</td>
            </tr>
            <tr>
              <td>{cookieBanner.categories.mappe.label}</td>
              <td>Google Maps — Google Ireland Limited</td>
              <td>Cookie del dominio google.com (es. NID)</td>
              <td>Mostra la mappa interattiva al posto dell&apos;immagine statica.</td>
              <td>Fino a 6 mesi</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Le durate sono quelle indicate dai fornitori e possono cambiare. Informative dei fornitori:{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          Google
        </a>{" "}
        ·{" "}
        <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener">
          Meta
        </a>
        .
      </p>

      <h2>Contatti</h2>
      <p>
        Per qualsiasi domanda scrivi a <a href={contacts.email.href}>{contacts.email.display}</a>. Per sapere come
        trattiamo i tuoi dati leggi l&apos;<a href="/privacy">informativa privacy</a>.
      </p>
    </LegalPage>
  );
}

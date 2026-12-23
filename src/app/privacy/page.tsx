import type { Metadata } from "next";
import { business, contacts, legal, seo } from "@/content";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: seo.privacyTitle,
  alternates: { canonical: "/privacy" },
};

// §7: informativa ex art. 13 GDPR. BOZZA da far verificare al titolare (banner in cima, `legal.privacyIsDraft`).
export default function PrivacyPage() {
  const retention = legal.retentionMonths;
  return (
    <LegalPage title="Informativa privacy" showDraftBanner>
      <p>
        Informativa sul trattamento dei dati personali ai sensi dell&apos;art. 13 del Regolamento (UE) 2016/679
        (&laquo;GDPR&raquo;) per chi visita questo sito e compila il modulo per la prova gratuita &laquo;Flex Start&raquo;.
      </p>

      <h2>1. Titolare del trattamento</h2>
      <p>
        <strong>{business.legalName}</strong> (insegna &laquo;{business.brand}&raquo;), P.IVA {business.vatNumber}, con sede
        in {business.address.street}, {business.address.postalCode} {business.address.city} ({business.address.province}).
        <br />
        Email: <a href={contacts.email.href}>{contacts.email.display}</a> · Telefono:{" "}
        <a href={contacts.phone.href}>{contacts.phone.display}</a>
      </p>

      <h2>2. Quali dati trattiamo</h2>
      <ul>
        <li>
          <strong>Dati che ci fornisci con il modulo:</strong> nome, cognome, numero di telefono/WhatsApp, indirizzo
          email, obiettivo principale e, se li indichi, la fascia oraria preferita per essere richiamato e un messaggio;
          le tue scelte sui consensi.
        </li>
        <li>
          <strong>Dati raccolti insieme alla richiesta:</strong> la campagna pubblicitaria da cui arrivi (parametri
          utm_source, utm_campaign, utm_content), gli identificativi di click degli annunci (gclid, fbclid), l&apos;indirizzo
          della pagina e la data e l&apos;ora dell&apos;invio.
        </li>
        <li>
          <strong>Dati di navigazione:</strong> indirizzo IP e dati tecnici registrati dai sistemi del fornitore di hosting
          per il funzionamento e la sicurezza del sito; cookie e strumenti simili descritti nella{" "}
          <a href="/cookie">Cookie Policy</a>.
        </li>
        <li>
          <strong>Dati che ci comunichi direttamente</strong> se ci scrivi su WhatsApp, per email o ci chiami.
        </li>
      </ul>

      <h2>3. Perché li trattiamo e su quale base giuridica</h2>
      <ul>
        <li>
          <strong>Ricontattarti per la prova gratuita</strong> e darti le informazioni che hai chiesto, compreso fissare il
          primo ingresso. Base giuridica: misure precontrattuali adottate su tua richiesta (art. 6.1.b GDPR) e il consenso
          che esprimi nel modulo (art. 6.1.a GDPR).
        </li>
        <li>
          <strong>Inviarti offerte e novità</strong> di Flex Fitness via email, telefono o WhatsApp, solo se hai dato il
          consenso facoltativo (art. 6.1.a GDPR). Puoi revocarlo in qualsiasi momento.
        </li>
        <li>
          <strong>Misurare i risultati delle nostre pubblicità e l&apos;uso della pagina</strong> (Meta Pixel, Google
          Analytics 4, Google Ads) e mostrare la mappa di Google Maps, solo con il consenso espresso nel banner cookie
          (art. 6.1.a GDPR e art. 122 del Codice Privacy).
        </li>
        <li>
          <strong>Adempiere a obblighi di legge</strong> e, se necessario, tutelare i nostri diritti (art. 6.1.c e 6.1.f
          GDPR).
        </li>
      </ul>

      <h2>4. Conferimento dei dati</h2>
      <p>
        I campi obbligatori del modulo servono per ricontattarti: senza questi dati non possiamo gestire la tua richiesta.
        Il consenso alle comunicazioni promozionali è facoltativo e non influisce sulla prova gratuita.
      </p>

      <h2>5. Come trattiamo i dati e chi li riceve</h2>
      <p>
        Trattiamo i dati con strumenti elettronici e misure di sicurezza adeguate. Accede ai dati solo il personale
        autorizzato del titolare. I dati sono trattati per nostro conto anche da questi fornitori, nominati responsabili
        del trattamento (art. 28 GDPR):
      </p>
      <ul>
        <li>
          <strong>TP Agency</strong>, agenzia che gestisce il sito per nostro conto: riceve i dati del modulo con un
          servizio Google (Apps Script) che li registra in un foglio Google Sheets e li inoltra via email alla nostra
          casella;
        </li>
        <li>
          <strong>Google</strong> (Google Ireland Limited / Google LLC): casella email Gmail e foglio Google Sheets usato
          come registro delle richieste; solo con il tuo consenso, Google Analytics 4, Google Ads e Google Maps;
        </li>
        <li>
          <strong>Vercel Inc.</strong>: hosting del sito;
        </li>
        <li>
          <strong>Meta Platforms Ireland Limited</strong>: solo con il tuo consenso, Meta Pixel.
        </li>
      </ul>
      <p>I dati non vengono diffusi.</p>

      <h2>6. Trasferimenti fuori dall&apos;Unione europea</h2>
      <p>
        Alcuni fornitori (ad esempio Vercel, Google e Meta) possono trattare i dati anche fuori dallo Spazio
        economico europeo, in particolare negli Stati Uniti. In questi casi il trasferimento avviene sulla base della
        decisione di adeguatezza della Commissione europea (EU-U.S. Data Privacy Framework) per i fornitori aderenti
        oppure delle clausole contrattuali standard approvate dalla Commissione (artt. 45 e 46 GDPR).
      </p>

      <h2>7. Per quanto tempo conserviamo i dati</h2>
      {typeof retention === "number" ? (
        <p>
          I dati inviati con il modulo sono conservati per {retention} mesi dalla richiesta, salvo diversi obblighi di
          legge. I dati usati per le comunicazioni promozionali sono conservati fino alla revoca del consenso.
        </p>
      ) : (
        <p>
          I dati inviati con il modulo sono conservati per il tempo strettamente necessario a gestire la tua richiesta di
          prova gratuita, salvo diversi obblighi di legge. I dati usati per le comunicazioni promozionali sono conservati
          fino alla revoca del consenso.
        </p>
      )}

      <h2>8. I tuoi diritti</h2>
      <p>
        Puoi chiedere in ogni momento l&apos;accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del
        trattamento, la portabilità e opporti al trattamento (artt. 15–22 GDPR). Puoi revocare i consensi dati, senza
        effetti sulla liceità del trattamento svolto prima della revoca. Per esercitare i tuoi diritti scrivi a{" "}
        <a href={contacts.email.href}>{contacts.email.display}</a>.
      </p>

      <h2>9. Reclamo</h2>
      <p>
        Se ritieni che il trattamento violi il GDPR puoi proporre reclamo al Garante per la protezione dei dati personali
        (
        <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">
          www.garanteprivacy.it
        </a>
        ).
      </p>

      <h2>10. Modifiche</h2>
      <p>
        Possiamo aggiornare questa informativa. La data dell&apos;ultimo aggiornamento è indicata in alto in questa pagina.
      </p>
    </LegalPage>
  );
}

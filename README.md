# Flex Fitness Casilina — landing page lead generation

Landing page singola, mobile-first, per la prova gratuita di 7 giorni "Flex Start" (specifica completa in `BRIEF.md`).
Il modulo invia ogni contatto via email alla palestra (Web3Forms), lo salva in un Google Sheet di backup e porta alla
pagina `/grazie`, dove scattano le conversioni (Meta Pixel, GA4, Google Ads) solo con il consenso cookie.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · lucide-react. Tutte le pagine sono statiche.

## Comandi

```bash
npm install
npm run dev          # sviluppo su http://localhost:3000
npm run build        # build di produzione
npm run start        # avvia la build di produzione
npm run lint         # ESLint
npm run typecheck    # TypeScript
npm run test:e2e     # collaudo automatico della checklist §11 (Playwright + Google Chrome installato)
npm run lighthouse   # Lighthouse mobile su http://localhost:3000 (avviare prima build + start)
```

## Variabili d'ambiente

Copia `.env.example` in `.env.local` per lo sviluppo; in produzione inseriscile su **Vercel → Project → Settings →
Environment Variables** (ambiente Production, e Preview se serve). Sono incluse nel codice al momento del build:
**dopo averle cambiate serve un nuovo deploy**. Se una variabile è vuota la funzione corrispondente resta spenta,
senza errori.

| Variabile | A cosa serve | Dove si ottiene |
|---|---|---|
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Invio delle email del modulo a flexfitnesscasilina@gmail.com. **Senza questa chiave il modulo mostra l'errore con il bottone WhatsApp.** | https://web3forms.com → inserire `flexfitnesscasilina@gmail.com` → la chiave arriva per email |
| `NEXT_PUBLIC_SHEETS_WEBHOOK_URL` | Backup di ogni contatto nel foglio "Contatti" | URL `/exec` dell'Apps Script (vedi sotto) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel: `PageView`, `Lead` su /grazie, `Contact` sui click WhatsApp/telefono, `FindLocation` sulla mappa | Meta Events Manager → Origini dati → ID del pixel (solo cifre) |
| `NEXT_PUBLIC_GA4_ID` | GA4: `generate_lead` su /grazie, `click_whatsapp`, `click_phone`, `click_directions` | GA4 → Amministrazione → Stream di dati → ID misurazione (`G-…`) |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Tag Google Ads | Google Ads → Obiettivi → Conversioni → tag (`AW-…`) |
| `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` | Etichetta della conversione "lead" (su /grazie) | Stessa conversione → parte dopo la barra in `send_to: 'AW-…/ETICHETTA'` |

### Web3Forms (email)
- La chiave è pubblica per design (va nel codice del browser).
- Web3Forms rifiuta alcuni sottodomini gratuiti: se l'invio non funziona su `*.vercel.app`, provare sul dominio
  definitivo o contattare il supporto Web3Forms. Verificare i limiti di invii mensili del piano gratuito.
- Collaudo: fare un invio vero e controllare anche la cartella Spam di Gmail.

### Google Sheets (backup)
Segui le istruzioni in testa a `docs/google-apps-script.js` (foglio "Contatti", intestazioni della riga 1, distribuzione
come app web con accesso "Chiunque"), poi incolla l'URL `/exec` in `NEXT_PUBLIC_SHEETS_WEBHOOK_URL`.

## Contenuti: tutto in `src/content.ts`

Nessun numero, indirizzo o testo è scritto nei componenti. I dati `[DA CONFERMARE]` del brief sono marcati `TODO`:
finché restano `TODO` il blocco relativo **non viene mostrato** (o usa il ripiego indicato dal brief). Cerca `TODO` nel
file per la lista completa:

| Dato da confermare (§12 del brief) | Dove | Effetto finché è TODO |
|---|---|---|
| Richiamo entro 24 ore lavorative | `callbackWithin24h` → `true` | Si scrive "il prima possibile" (card del modulo e /grazie) |
| Valori € di listino delle voci Flex Start | `offer.stack[].value` | Colonna valori e totale nascosti, ogni voce mostra "GRATIS" |
| Bonus "iscriviti entro la prova" | `bonusIscrizione` | Voce 5 dello stack nascosta |
| Pass prova al mese (scarsità) | `offer.scarcity.enabled` + `perMonth` | Testo scarsità nascosto |
| Area cardio, spogliatoi e docce | `services.items[].enabled` | Card nascoste |
| Elenco completo dei corsi | `services.courses` | Non mostrato (la card "Corsi di gruppo" resta col testo del brief) |
| Certificato medico per la prova | `medicalCertificate` | Non mostrato |
| "Posso venire con un amico?" | ultima voce di `faq.items` (`a`) | FAQ rimossa |
| Durata conservazione dati | `legal.retentionMonths` | L'informativa indica solo il criterio |
| Orari dei giorni festivi | nota in `openingHours` | Nei festivi non si mostra "Aperto/Chiuso ora" |
| Foto reali della palestra | `gallery.photos` + file in `public/foto/` | Galleria nascosta |
| Dominio definitivo | `site.url` | Si usa l'URL di produzione di Vercel |
| Privacy approvata dal titolare | `legal.privacyIsDraft` → `false` | Banner "Bozza — …" in cima a /privacy |
| Date delle recensioni | `showReviewDates` | Mostrate; si nascondono da sole dopo il 31/01/2027 |

## Caricamento iniziale e animazioni

- Schermata di caricamento con il logo: `splash` in `src/content.ts` (`enabled`, `durationMs`, predefinito 1200 ms).
  Compare solo alla prima pagina aperta nella sessione (non dopo un ricaricamento né su `/grazie`), sparisce solo con
  CSS anche se JavaScript non parte e, con "riduci movimento", resta ferma e sparisce di colpo.
- Bottoni dinamici (classi `btn-fx`, `btn-glow`, `btn-arrow` in `globals.css`): riflesso di luce, bagliore rosso e
  freccia in movimento sui bottoni principali; sfondo animato nell'hero e nella CTA finale. Tutto in CSS e fermo con
  "riduci movimento".

## Asset generati

- `npm run genera:icone` → favicon, `icon.png`, `apple-icon.png` dal monogramma "FF" del logo + logo leggero per l'immagine Open Graph.
- `npm run genera:mappa` → `public/mappa-flex-fitness.webp` (tile OpenStreetMap, filtro scuro, pin FF). Già generata: rilanciare solo se cambia qualcosa.
- Font dell'immagine Open Graph: `src/app/_og/BarlowCondensed-ExtraBoldItalic.ttf` (licenza SIL OFL, `src/app/_og/OFL.txt`).

## Privacy e cookie

- Nessuno script di tracciamento e nessuna mappa Google prima del consenso (banner con "Accetta tutti" / "Rifiuta" di
  pari evidenza e "Personalizza"; scelta salvata 6 mesi; "Preferenze cookie" nel footer la riapre).
- Google Consent Mode v2: `consent default` negato, poi `update` secondo le categorie scelte.
- Prima del consenso la mappa è l'immagine statica locale; il bottone "Mostra la mappa Google" dà il consenso alle sole mappe.
- `/privacy` e `/cookie` sono bozze da far verificare al titolare.

## Collaudo (§11)

`npm run test:e2e` costruisce due build (con chiavi finte e senza chiavi), intercetta tutte le richieste esterne
(nessun dato esce davvero) e verifica la checklist §11 su iPhone 375, Android 360, tablet 768 e desktop 1440.
Restano da fare a mano, con le chiavi vere e dopo il deploy: email ricevuta in Gmail (anche Spam), riga nel foglio,
eventi in Meta Pixel Helper e GA4 DebugView, apertura dell'app Google Maps da telefono.

## Export statico (facoltativo)

Il sito non usa funzioni server. Per un hosting senza Node: `STATIC_EXPORT=1 npm run build` → cartella `out/`
(in questo caso le immagini non vengono ottimizzate dal server).

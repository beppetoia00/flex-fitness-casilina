# BRIEF DI SVILUPPO — Landing page lead generation "Flex Fitness Casilina"

> **Per l'agente di sviluppo (Conductor / Claude Code / Codex):** questo file è la specifica completa. Costruisci la landing seguendo le sezioni nell'ordine. Il copy in italiano è **definitivo**: usalo così com'è, senza riscriverlo. Dove trovi `[DA CONFERMARE]` NON inventare nulla: metti il valore in `content.ts` come `TODO` e, se il dato manca, **nascondi** il blocco invece di riempirlo con testo finto.
>
> Commissionato da: TP Agency (www.tpagency.it) per il cliente Flex Fitness Casilina.

---

## 0. OBIETTIVO (leggi prima di tutto)

Una **landing page singola, mobile-first**, per una palestra a Roma (zona Casilina).
Arriva traffico da **Meta Ads (Instagram/Facebook) e Google Ads**.

L'unico obiettivo della pagina è **generare contatti**: la persona lascia nome, telefono ed email → la palestra la richiama per la prova gratuita e l'iscrizione.

Conversioni secondarie: click su **WhatsApp** e click su **chiamata**.

**Requisito critico:** il modulo deve funzionare al 100%. Ogni invio deve arrivare via email alla palestra, finire in un foglio Google di backup e portare a una pagina di ringraziamento. Vedi sezione 6 e la checklist della sezione 11: **la landing non è finita finché tutti i test non passano.**

---

## 1. DATI AZIENDALI (usali esattamente così)

| Campo | Valore |
|---|---|
| Nome commerciale (insegna) | **Flex Fitness** — nella pagina usa "Flex Fitness Casilina" |
| Ragione sociale | **Morex S.S.D. a r.l.** |
| Partita IVA | **17130881004** |
| Indirizzo | **Via Raffaele de Ferrari 88** |
| CAP / Città / Provincia | **00133 Roma (RM)** |
| WhatsApp (cellulare) | **351 454 6263** → link `https://wa.me/393514546263` |
| Telefono fisso | **06 4544 5587** → link `tel:+390645445587` |
| Email | **flexfitnesscasilina@gmail.com** → link `mailto:flexfitnesscasilina@gmail.com` |
| Instagram | **@flexfitness_casilina** → `https://www.instagram.com/flexfitness_casilina/` |
| Orari di apertura | **Lun–Ven 07:30–22:30 · Sabato 10:00–18:00 · Domenica 09:00–13:00** (da scheda Google) |
| Valutazione Google | **4,1 ★ su 166 recensioni** (rilevata il 16/12/2026) |
| Scheda Google Maps | `https://maps.google.com/?cid=9843368897693455147` |
| Indicazioni stradali (link) | `https://www.google.com/maps/dir/?api=1&destination=Flex+Fitness+Casilina%2C+Via+Raffaele+De+Ferrari+88%2C+00133+Roma+RM` |
| Coordinate | lat `41.8637017`, lng `12.650545` |
| Servizi effettivi | Sala pesi, corsi, personal trainer, percorsi con nutrizionista, area ristoro (citati nelle recensioni Google) — vedi sezione 4.4 |
| Prezzi abbonamenti | **NON pubblicarli** sulla landing (si comunicano in chiamata) |

**Messaggio WhatsApp precompilato** (URL-encoded nel link):
`Ciao Flex Fitness! Vengo dal vostro sito e vorrei info sulla prova gratuita di 7 giorni.`
→ `https://wa.me/393514546263?text=Ciao%20Flex%20Fitness!%20Vengo%20dal%20vostro%20sito%20e%20vorrei%20info%20sulla%20prova%20gratuita%20di%207%20giorni.`

Centralizza **tutti** questi dati in un unico file `src/content.ts` (o `content.json`): nessun numero o indirizzo scritto a mano nei componenti.

---

## 2. BRAND E DESIGN (presi dal logo)

### 2.1 Logo
- File: `public/logo-flex-fitness.png` (il logo ufficiale, viene fornito insieme a questo brief: "FLEX" cromato, "FITNESS" rosso, monogramma "FF" bianco/rosso, su forma nera con swoosh bianchi).
- Il logo ha già il suo fondo nero: va appoggiato su **sfondi scuri** (header nero, footer nero). Non metterlo mai su fondo bianco senza area nera attorno.
- Altezza logo: 44px su mobile in header, 56px su desktop. Non deformarlo, non ricolorarlo.

### 2.2 Palette (estratta dal logo)

| Token | HEX | Uso |
|---|---|---|
| `--flex-black` | `#1D1D1B` | Sfondo principale, header, footer, sezioni scure |
| `--flex-black-deep` | `#121211` | Sezioni alternate, card su fondo nero |
| `--flex-red` | `#E4151F` | **Tutte le CTA**, accenti, parole chiave evidenziate, icone |
| `--flex-red-hover` | `#B80F18` | Hover/active dei bottoni rossi |
| `--flex-white` | `#FFFFFF` | Testo su fondo scuro, titoli |
| `--flex-chrome` | gradiente `linear-gradient(160deg, #FFFFFF 0%, #D9D9D9 35%, #8C8C8C 70%, #3A3A3A 100%)` | Solo sui titoli grandi (H1 e titoli di sezione) con `background-clip: text`, come l'effetto cromato di "FLEX" |
| `--flex-grey` | `#A3A3A3` | Testo secondario su fondo scuro |
| `--flex-light` | `#F4F4F4` | Sezioni chiare alternate (max 2 sezioni chiare in tutta la pagina) |

Regole colore:
- La pagina è **prevalentemente nera** con accenti rossi, come il logo.
- Il rosso si usa con parsimonia: CTA, numeri, una parola chiave per titolo. Mai blocchi di testo lunghi in rosso.
- Contrasto minimo WCAG AA (bianco su `#1D1D1B` ok; bianco su `#E4151F` ok per bottoni con testo bold ≥16px).

### 2.3 Tipografia (Google Fonts)
- **Titoli:** `Barlow Condensed`, peso 800, **italic**, MAIUSCOLO, letter-spacing −0.5px → richiama il lettering inclinato del logo.
- **Testo:** `Inter`, 400/600, 16–18px su mobile, interlinea 1.6.
- **Bottoni:** `Barlow Condensed` 700 italic maiuscolo, 18–20px.

### 2.4 Stile grafico
- Elementi diagonali/inclinati (skew −8°) per separatori tra sezioni e badge, coerenti con lo swoosh del logo.
- Bottoni: rossi pieni, angoli 6px, testo bianco, ombra rossa leggera al hover, altezza minima 52px (tap target mobile).
- Icone: set lineare (es. `lucide-react`), colore rosso o bianco.
- Foto: usare **solo foto reali della palestra** fornite dal cliente (`public/foto/`). Finché non arrivano, usa blocchi segnaposto grigi scuri con scritto "FOTO PALESTRA" — **niente foto stock con persone**, niente immagini generate.
- Animazioni leggere (fade-in on scroll), rispettando `prefers-reduced-motion`.

---

## 3. STACK TECNICO E DEPLOY

- **Next.js (App Router) + TypeScript + Tailwind CSS**, export statico possibile.
- Deploy su **Vercel**.
- Nessun CMS: contenuti in `src/content.ts`.
- Variabili d'ambiente (crea `.env.example` con queste chiavi, valori vuoti):
  ```
  NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=
  NEXT_PUBLIC_SHEETS_WEBHOOK_URL=
  NEXT_PUBLIC_META_PIXEL_ID=
  NEXT_PUBLIC_GA4_ID=
  NEXT_PUBLIC_GOOGLE_ADS_ID=
  NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL=
  ```
- Pagine:
  - `/` → landing
  - `/grazie` → pagina di ringraziamento (qui scattano gli eventi di conversione)
  - `/privacy` → informativa privacy
  - `/cookie` → cookie policy
- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.
- Immagini con `next/image`, WebP, lazy-load sotto la piega.

---

## 4. STRUTTURA DELLA PAGINA + COPY DEFINITIVO

Ordine dall'alto in basso. Ogni bottone CTA fa scroll morbido al modulo (`#prova-gratuita`).

### 4.1 Header (sticky, sfondo `--flex-black`)
- Sinistra: logo.
- Destra (desktop): `📞 06 4544 5587` (link tel) + bottone rosso **"PROVA GRATIS"**.
- Destra (mobile): solo icona telefono + icona WhatsApp.

### 4.2 Hero (above the fold) — layout 2 colonne su desktop, impilato su mobile
**Colonna sinistra (testo):**

- Pre-titolo (badge rosso inclinato):
  `PALESTRA IN ZONA CASILINA · ROMA`
- **H1 (effetto cromato):**
  `LA TUA PRIMA SETTIMANA IN PALESTRA LA OFFRIAMO NOI`
- Sottotitolo:
  `7 giorni di prova gratuita da Flex Fitness, con valutazione iniziale e scheda di allenamento costruita sul tuo obiettivo. Lascia i tuoi dati: ti richiamiamo noi per fissare il primo ingresso.`
- 3 punti con spunta rossa:
  - `Nessun costo e nessun obbligo di iscrizione`
  - `Un istruttore ti segue dal primo giorno`
  - `In Via Raffaele de Ferrari 88, aperti dalle 7:30 alle 22:30`
- Sotto i 3 punti, badge Google piccolo: logo "G" + `★★★★☆ 4,1 · 166 recensioni su Google` (link alla sezione recensioni `#recensioni`)
- Su mobile: bottone rosso pieno **"VOGLIO LA MIA PROVA GRATUITA"** (scroll al modulo) + link testuale sotto: `Preferisci scriverci? Apri WhatsApp →`

**Colonna destra (desktop) / subito sotto (mobile):** il **modulo** (sezione 6), dentro una card nera con bordo rosso sottile e titolo:
- Titolo card: `ATTIVA IL TUO PASS PROVA`
- Sottotitolo card: `Compila in 30 secondi. Ti richiamiamo entro 24 ore lavorative.` `[DA CONFERMARE: la palestra deve garantire il richiamo entro 24h — se no scrivere "il prima possibile"]`

Il modulo esiste **una sola volta** nella pagina, con `id="prova-gratuita"`. Tutte le altre CTA ci portano lì.

### 4.3 Sezione "Ti riconosci?" (fondo nero)
- Titolo: `TI RICONOSCI IN UNA DI QUESTE?`
- Card (griglia 2×2 su desktop, lista su mobile), ognuna con icona:
  1. `Ti sei iscritto in palestra altre volte, ma dopo un mese hai mollato.`
  2. `Entri in sala e non sai da dove partire, né se stai facendo gli esercizi nel modo giusto.`
  3. `Vuoi rimetterti in forma ma hai poco tempo e ti serve un posto vicino a casa.`
  4. `Ti senti a disagio nelle palestre enormi, dove nessuno ti conosce per nome.`
- Chiusura (testo grande, parola "da soli" in rosso):
  `Il problema non sei tu. È che nessuno ti ha mai seguito davvero. Da Flex Fitness non ti alleni da solo.`

### 4.4 Sezione "Cosa trovi da Flex Fitness" (fondo `--flex-black-deep`)
- Titolo: `TUTTO QUELLO CHE TI SERVE PER ALLENARTI SUL SERIO`
- Griglia di card servizi. **Ogni card ha un flag `enabled` in `content.ts`.** I servizi `enabled: true` sono quelli citati dai clienti nelle recensioni Google; quelli `false` vanno confermati dal cliente. Testi pronti:
  - **Sala pesi** (`enabled: true`) — `Spazi grandi, attrezzi e pesi liberi per allenare forza e massa muscolare.`
  - **Istruttori in sala** (`enabled: true`) — `Istruttori presenti in sala tutto il giorno: ti correggono la tecnica e ti consigliano.`
  - **Corsi di gruppo** (`enabled: true`) — `Tanti corsi diversi, dal pilates al kickboxing: trovi quello giusto per te e ti alleni in gruppo.` `[DA CONFERMARE: elenco completo corsi]`
  - **Personal trainer** (`enabled: true`) — `Percorsi 1 a 1 per chi vuole risultati più rapidi e un controllo totale.`
  - **Percorsi con nutrizionista** (`enabled: true`) — `Programmi di dimagrimento e massa affiancati da un nutrizionista.`
  - **Area ristoro** (`enabled: true`) — `Un angolo dove fare una pausa con un caffè o uno snack.`
  - **Area cardio** (`enabled: false`) — `Tapis roulant, bike ed ellittiche per resistenza e dimagrimento.` `[DA CONFERMARE]`
  - **Spogliatoi e docce** (`enabled: false`) — `Spogliatoi per allenarti prima o dopo il lavoro.` `[DA CONFERMARE]`
- Sotto: galleria foto reali (4–6 foto, carosello swipe su mobile). Se non ci sono foto, nascondi la galleria.
- CTA: **"PROVALA GRATIS PER 7 GIORNI"**

### 4.5 Sezione OFFERTA — "Flex Start" (cuore della pagina, fondo nero con bordo rosso)
Costruita con il metodo Hormozi (Grand Slam Offer + value stack). Vedi sezione 5 per la logica.

- Badge: `OFFERTA DI BENVENUTO`
- **Titolo (cromato):** `FLEX START: 7 GIORNI PER PARTIRE COL PIEDE GIUSTO`
- Sottotitolo: `Ecco cosa ricevi, gratis, quando attivi il tuo pass prova:`
- **Stack** (lista verticale, ogni voce = card con numero rosso grande, nome in maiuscolo, descrizione, valore a destra):

| # | Voce | Descrizione | Valore |
|---|---|---|---|
| 1 | **PASS 7 GIORNI ACCESSO LIBERO** | `Una settimana intera per allenarti quando vuoi, negli orari di apertura.` | `[DA CONFERMARE: valore €]` |
| 2 | **CHECK-UP INIZIALE CON ISTRUTTORE** | `Parliamo del tuo obiettivo, del tuo livello e di eventuali limiti. Partiamo da dove sei tu.` | `[DA CONFERMARE: valore €]` |
| 3 | **SCHEDA "PRIMO MESE" SU MISURA** | `Un programma costruito sul tuo obiettivo: sai sempre cosa fare appena entri in sala.` | `[DA CONFERMARE: valore €]` |
| 4 | **PRIMO ALLENAMENTO AFFIANCATO** | `Il primo giorno un istruttore ti mostra gli esercizi e ti corregge la tecnica.` | `[DA CONFERMARE: valore €]` |
| 5 | **BONUS "ISCRIVITI ENTRO LA PROVA"** | `Se decidi di iscriverti entro la fine dei 7 giorni: [DA CONFERMARE: es. quota di iscrizione omaggiata / primo mese a prezzo ridotto].` | `[DA CONFERMARE: valore €]` |

- Riga totale: `VALORE TOTALE: €[somma automatica]` (calcolata in codice dai valori in `content.ts`, barrata)
- Riga prezzo (grande, rossa): `PER TE OGGI: €0`
- Testo scarsità (mostrare **solo** se `scarcity.enabled = true` e il numero è reale):
  `Per seguire bene ogni nuovo iscritto attiviamo solo [DA CONFERMARE: N] pass prova al mese.`
- CTA grande: **"ATTIVA IL MIO FLEX START GRATIS"**

> Nota legale per l'agente: i "valori" in euro devono corrispondere ai prezzi reali di listino della palestra (Codice del Consumo, pratiche commerciali scorrette). Se il cliente non li conferma, **nascondi la colonna valore e il totale** e lascia solo "GRATIS".

### 4.6 Sezione "Come funziona" (fondo chiaro `--flex-light`, testo nero)
- Titolo: `COME FUNZIONA (È PIÙ SEMPLICE DI QUANTO PENSI)`
- 3 step con numeri rossi grandi e linea diagonale di collegamento:
  1. **Lasci i tuoi dati** — `Compili il modulo in 30 secondi. Nessun pagamento, nessuna carta.`
  2. **Ti richiamiamo noi** — `Ti contattiamo per telefono o WhatsApp e fissiamo insieme giorno e ora del primo ingresso.`
  3. **Inizi ad allenarti** — `Vieni in palestra, fai il check-up e parti con la tua scheda. Hai 7 giorni per capire se Flex fa per te.`
- CTA: **"INIZIO DAL PASSO 1"**

### 4.7 Garanzia (box centrato, icona scudo rosso)
- Titolo: `LA GARANZIA "ZERO PRESSIONE"`
- Testo: `Se dopo i 7 giorni Flex Fitness non fa per te, ci salutiamo e basta. Nessun costo, nessun contratto firmato, nessuna telefonata insistente. La decisione è solo tua.`

### 4.8 Recensioni Google (`id="recensioni"`, fondo nero)
- Titolo: `COSA DICONO DI NOI SU GOOGLE`
- Riepilogo in alto (centrato): logo Google "G" colorato + `4,1` grande + 4 stelle piene e 1 vuota + `166 recensioni su Google`. Valori in `content.ts` → `googleRating: { value: 4.1, count: 166 }` (aggiornabili a mano).
- Card recensioni: **carosello swipe su mobile** (1 card e mezza visibile), **griglia 3 colonne su desktop**. Ogni card: iniziale del nome in un cerchio rosso, nome, 5 stelle, "Recensione Google" con logo G piccolo, quanto tempo fa, testo. Testi oltre i 220 caratteri vanno troncati con il link "Leggi tutto" che espande la card.
- Sotto: bottone secondario **"LEGGI TUTTE LE RECENSIONI SU GOOGLE"** → `https://maps.google.com/?cid=9843368897693455147` (nuova scheda).
- Recensioni **reali**, copiate dalla scheda Google il 16/12/2026. Il testo va riportato **esattamente com'è scritto** (refusi compresi, niente riscritture). Nome mostrato come nome + iniziale del cognome. Salvale in `content.ts` → `reviews`:

```ts
reviews: [
  { name: "Danilo B.", stars: 5, when: "11 mesi fa",
    text: "Sono un po' scettico quando si tratta di palestre, ma devo dire che questa è davvero un'ottima scelta. I prezzi sono molto competitivi e la nuova gestione ha fatto un buon lavoro nel riprendere questa palestra storica della zona. Il personale è sempre disponibile e cordiale, anche gli istruttori di sala sempre molto presenti" },
  { name: "Martina G.", stars: 5, when: "11 mesi fa",
    text: "staff sempre disponibile e cordiale, tutti giovanissimi e si nota che sono appassionati di ciò che fanno. Mi hanno aiutato a scegliere il piano di allenamento giusto per me e mi hanno sempre dato consigli utili. Sono davvero felice di aver scelto questa palestra, 5 stelle!" },
  { name: "Alex", stars: 5, when: "10 mesi fa",
    text: "Palestra che negli ultimi mesi sta mostrando miglioramenti evidenti, con un’organizzazione decisamente più efficiente e un ambiente sempre più curato. Il punto di forza resta il supporto costante dei professionisti, sempre presenti e attenti a correggere gli esercizi e a dare consigli utili per migliorare. Ottimo anche il rapporto qualità-prezzo, assolutamente competitivo rispetto ai servizi offerti. Consigliata a chi cerca serietà e risultati" },
  { name: "Camilla G.", stars: 5, when: "10 mesi fa",
    text: "l’ambiente è pulito, attrezzature ben mantenute e funzionanti. il personale è accogliente e disponibile. gli istruttori seguono i clienti, oltre alla sala pesi la palestra offre una vastità di corsi di ogni tipologia, così da trovare quello più adatto a te. il rapporto qualità prezzo è ottimo" },
  { name: "Nicholas P.", stars: 5, when: "8 mesi fa",
    text: "Mi sono iscritto da poco a questa palestra e devo dire che è ben attrezzata con macchinari all'avanguardia. Il personale è gentilissimo e super disponibile. Gli spazi sono veramente grandi e puliti. Ci sono programmi su misura, personal trainer qualificati e percorsi di dimagrimento e massa con nutrizionista." },
  { name: "Elisabetta P.", stars: 5, when: "11 mesi fa",
    text: "Sono un amante del fitness e devo dire che questa palestra offre una vasta gamma di corsi e attività. Dal pilates al kickboxing, c'è qualcosa per tutti. Istruttori gentili e si crea un bel gruppo nella maggior parte dei corsi!" },
  { name: "Tiziana M.", stars: 5, when: "11 mesi fa",
    text: "Sono davvero contenta dalla nuova gestione di questa palestra. Conosco la palestra da un bel po’ e per ora sono gli unici che vedo rimboccarsi le maniche e fare qualcosa per migliorare la palestra passo dopo passo, tra nuove aree e migliorare la pulizia e l'organizzazione. con l’area ristoro finalmente posso prendermi una pausa e godermi un caffè o uno snack mentre mi alleno senza dover stare in piedi! Contentissima" },
  { name: "Asia S.", stars: 5, when: "8 mesi fa",
    text: "Palestra grande e attrezzata benissimo, istruttori super disponibili, prezzi modici e accessibili a tutti, veramente una gioia allenarsi🥰" },
]
```

- Nota sulla recensione di Nicholas P.: nell'originale c'è un'ultima frase con una piccola critica, che qui è omessa. Il testo deve finire con il punto dopo "nutrizionista.", senza aggiungere nient'altro.
- Il campo `when` è "x mesi fa" alla data del 16/12/2026. Per non far invecchiare la pagina, **non mostrarlo** se il sito va online dopo gennaio 2027: imposta `showReviewDates: false` in `content.ts`.
- CTA sotto le recensioni: **"PROVA ANCHE TU, GRATIS PER 7 GIORNI"**
- Non aggiungere recensioni oltre a queste e non modificare stelle o numeri.

### 4.9 Dove siamo e orari (2 colonne)
- Titolo: `VIENI A TROVARCI`
- Colonna 1:
  - `📍 Via Raffaele de Ferrari 88, 00133 Roma (RM)`
  - Bottone rosso: **"📍 PORTAMI IN PALESTRA"** → link indicazioni stradali (sezione 1). Si apre in una nuova scheda (`target="_blank" rel="noopener"`). Da telefono apre l'app Google Maps con il percorso dalla posizione attuale.
  - Tabella orari da `content.ts`. Il giorno corrente va evidenziato in rosso, con l'etichetta "Aperto ora" o "Chiuso ora" calcolata sul fuso Europe/Rome:
    | Giorno | Orario |
    |---|---|
    | Lunedì – Venerdì | 07:30 – 22:30 |
    | Sabato | 10:00 – 18:00 |
    | Domenica | 09:00 – 13:00 |
    - Riga sotto, piccola: `Orari festivi: chiamaci o scrivici su WhatsApp.`
  - `📞 06 4544 5587` · `💬 WhatsApp 351 454 6263` · `✉️ flexfitnesscasilina@gmail.com`
- Colonna 2: **mappa cliccabile che porta alle indicazioni stradali.** Su mobile va a tutta larghezza sotto i contatti.
  - Contenitore: angoli 8px, bordo rosso 2px, altezza 360px su desktop e 280px su mobile.
  - **Tutta la mappa è un link** alle indicazioni stradali (sezione 1), con `target="_blank" rel="noopener"` e `aria-label="Apri le indicazioni stradali per Flex Fitness Casilina su Google Maps"`.
  - In basso al centro, sopra la mappa, un bottone rosso fisso: **"OTTIENI INDICAZIONI"** con icona freccia. Al passaggio del mouse la mappa si scurisce leggermente e il cursore diventa una manina, così si capisce che è cliccabile.
  - **Prima del consenso cookie** (e come fallback se l'iframe non carica) mostra un'**immagine statica** della mappa: `public/mappa-flex-fitness.webp`.
    - Generala una volta sola con uno script (`scripts/genera-mappa.mjs`) dai tile OpenStreetMap: centro 41.8637017, 12.650545, zoom 16, 1200×720. Applica un filtro scuro in linea con il sito e metti un pin rosso `#E4151F` con il logo "FF" sopra l'indirizzo.
    - Aggiungi l'attribuzione obbligatoria `© OpenStreetMap contributors` in piccolo, nell'angolo in basso a destra.
    - È un'immagine locale: non manda dati a terzi e non serve consenso.
  - **Dopo il consenso cookie** sostituisci l'immagine con la mappa Google interattiva: `<iframe src="https://www.google.com/maps?q=Flex+Fitness+Casilina,+Via+Raffaele+De+Ferrari+88,+00133+Roma&z=16&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade">`. Non serve una chiave API.
    - Sopra l'iframe va un `<a>` trasparente a tutta superficie con il link alle indicazioni stradali. Senza questo strato i click finirebbero dentro l'iframe e non aprirebbero il percorso.
  - Sotto la mappa, testo piccolo grigio: `Tocca la mappa per il percorso da dove ti trovi.`
  - Il click sulla mappa o sul bottone fa partire l'evento `click_directions` (GA4) e `FindLocation` (Meta Pixel), solo se c'è il consenso.

### 4.10 FAQ (accordion)
Titolo: `DOMANDE FREQUENTI`

1. **La prova è davvero gratuita?** — `Sì. I 7 giorni, il check-up e la scheda iniziale sono gratuiti. Non ti chiediamo carte né pagamenti per iniziare.`
2. **Devo iscrivermi alla fine della prova?** — `No. Alla fine dei 7 giorni decidi tu. Se vuoi continuare ti spieghiamo gli abbonamenti, se no ci salutiamo senza impegno.`
3. **Non mi alleno da anni. Fa per me?** — `Sì. Il check-up serve proprio a partire dal tuo livello attuale. La scheda è pensata per te, non per chi si allena da 10 anni.`
4. **Quanto costa l'abbonamento?** — `Abbiamo diverse formule. Te le spieghiamo nella chiamata, così ti consigliamo quella giusta per i tuoi orari e il tuo obiettivo.`
5. **Ho poco tempo, posso allenarmi lo stesso?** — `Sì. Costruiamo la scheda sul tempo che hai davvero, anche 3 allenamenti da 45 minuti a settimana.`
6. **Cosa devo portare il primo giorno?** — `Abbigliamento comodo, scarpe da ginnastica pulite, un asciugamano e una bottiglietta d'acqua.` `[DA CONFERMARE: eventuale certificato medico]`
7. **Dove vi trovate?** — `In Via Raffaele de Ferrari 88, 00133 Roma, in zona Casilina.`
8. **Posso venire con un amico?** — `[DA CONFERMARE con il cliente — se non confermato, rimuovere questa FAQ]`

### 4.11 CTA finale (fondo nero, diagonale rossa)
- Titolo (cromato): `IL MOMENTO GIUSTO PER INIZIARE NON ARRIVA. SI SCEGLIE.`
- Testo: `Lascia i tuoi dati adesso: ti richiamiamo noi e la tua prima settimana da Flex Fitness è gratis.`
- Bottone: **"SÌ, VOGLIO LA PROVA GRATUITA"**
- Sotto, link secondari: `Chiama lo 06 4544 5587` · `Scrivici su WhatsApp`

### 4.12 Footer (fondo `--flex-black`)
- Logo
- `Flex Fitness Casilina`
- `Morex S.S.D. a r.l. — P.IVA 17130881004`
- `Via Raffaele de Ferrari 88, 00133 Roma (RM)`
- `Tel. 06 4544 5587 · WhatsApp 351 454 6263 · flexfitnesscasilina@gmail.com`
- Icona Instagram → @flexfitness_casilina
- Link: `Privacy Policy` · `Cookie Policy` · `Preferenze cookie` (riapre il banner)
- `© 2026 Flex Fitness Casilina. Tutti i diritti riservati.` (anno dinamico)
- Credito piccolo: `Sito realizzato da TP Agency` → https://www.tpagency.it

### 4.13 Barra fissa mobile (solo < 768px, in basso, sopra il footer)
Tre pulsanti affiancati, altezza 60px, sfondo nero:
`📞 CHIAMA` (tel fisso) · `💬 WHATSAPP` (verde WhatsApp `#25D366`) · `🔥 PROVA GRATIS` (rosso, scroll al modulo).
La barra si nasconde quando il modulo è visibile a schermo (IntersectionObserver), per non coprire il bottone di invio.

---

## 5. LOGICA DELL'OFFERTA (offer stack — metodo Hormozi)

Riferimenti: Value Equation, Grand Slam Offer, Trim & Stack, Bonus Stacking, Risk Reversal, MAGIC naming ($100M Offers / $100M Money Models).

- **Money model:** la landing vende un'**Attraction Offer gratuita** (Flex Start, 7 giorni). L'iscrizione vera (abbonamento = continuity) si chiude in palestra/telefono. Il bonus n.5 "iscriviti entro la prova" è una **waived fee / bonus continuity** che dà un motivo reale per decidere entro 7 giorni.
- **Dream outcome (vendi la "vacanza", non la sala pesi):** rimettersi in forma senza mollare dopo un mese, con qualcuno che ti segue.
- **Leve della Value Equation coperte dallo stack:**
  - *Probabilità di riuscita* ↑ → check-up + scheda su misura + primo allenamento affiancato.
  - *Tempo* ↓ → scheda pronta dal giorno 1, niente settimane perse a capire cosa fare.
  - *Sforzo/rischio* ↓ → gratis, vicino a casa, garanzia "Zero Pressione".
- **Ogni bonus risponde a un'obiezione:** "non so da dove partire" → check-up; "non so cosa fare in sala" → scheda; "ho paura di fare male gli esercizi / di sentirmi a disagio" → primo allenamento affiancato; "ci penso" → bonus iscrizione entro la prova.
- **Nome (MAGIC):** "Flex Start" (G = partire) + "7 giorni" (I = intervallo) + "pass" (C = contenitore).
- **Scarsità/urgenza solo se vere:** niente countdown che si ricarica, niente "ultimi 3 posti" fissi. La deadline reale è la fine dei 7 giorni di prova.

---

## 6. MODULO DI CONTATTO — SPECIFICA TECNICA (CRITICO)

### 6.1 Campi

| Campo | Tipo | Obbligatorio | Validazione / note |
|---|---|---|---|
| Nome | text | ✅ | min 2 caratteri, `autocomplete="given-name"` |
| Cognome | text | ✅ | min 2 caratteri, `autocomplete="family-name"` |
| Telefono / WhatsApp | tel | ✅ | numero italiano: accetta `+39`, spazi e trattini; dopo la normalizzazione 9–11 cifre (cellulare che inizia con 3 o fisso che inizia con 0). `inputmode="tel"`, `autocomplete="tel"` |
| Email | email | ✅ | regex email standard, `autocomplete="email"` |
| Obiettivo principale | select | ✅ | `Dimagrire` · `Tonificare` · `Aumentare la massa muscolare` · `Rimettermi in forma` · `Corsi di gruppo` · `Altro` |
| Quando preferisci essere richiamato? | radio (chip) | ❌ | `Mattina` · `Pomeriggio` · `Sera` |
| Messaggio | textarea | ❌ | max 500 caratteri |
| Consenso privacy | checkbox | ✅ | **non pre-spuntata**. Testo: `Ho letto l'<a href="/privacy">informativa privacy</a> e acconsento al trattamento dei miei dati per essere ricontattato da Flex Fitness in merito alla mia richiesta.` |
| Consenso marketing | checkbox | ❌ | **non pre-spuntata**. Testo: `Acconsento a ricevere offerte e novità di Flex Fitness via email, telefono o WhatsApp (facoltativo).` |
| `botcheck` | hidden honeypot | — | campo invisibile; se compilato, l'invio viene scartato in silenzio |

Campi nascosti aggiunti automaticamente: `fonte` (utm_source), `campagna` (utm_campaign), `annuncio` (utm_content), `gclid`, `fbclid`, `pagina` (URL), `data_ora` (ISO, fuso Europe/Rome). Leggi gli UTM dall'URL al primo caricamento e salvali in `sessionStorage`.

- Bottone di invio: **"ATTIVA IL MIO PASS GRATUITO"**, larghezza piena, rosso.
- Sotto il bottone: `🔒 I tuoi dati sono al sicuro. Niente spam, promesso.`

### 6.2 Invio (doppio canale)
1. **Email alla palestra — Web3Forms** (gratuito, funziona da sito statico):
   - Il cliente crea la chiave su https://web3forms.com inserendo `flexfitnesscasilina@gmail.com` → incolla la chiave in `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
   - `POST https://api.web3forms.com/submit` (JSON), con:
     - `subject`: `🔥 Nuovo contatto Flex Start — {Nome} {Cognome}`
     - `from_name`: `Landing Flex Fitness`
     - `replyto`: email del contatto
     - tutti i campi in chiaro e in italiano (es. `Telefono`, `Obiettivo`, `Fascia oraria`...).
   - Nel corpo email aggiungi il link cliccabile WhatsApp diretto al contatto: `https://wa.me/39{telefono_normalizzato}` per richiamarlo in un tap.
2. **Backup su Google Sheets** (registro di tutti i contatti, anche se l'email finisce in spam):
   - Invio in parallelo a `NEXT_PUBLIC_SHEETS_WEBHOOK_URL` (Google Apps Script pubblicato come Web App). Usa `fetch` con `mode: "no-cors"` e `Content-Type: text/plain`.
   - Crea nel repo il file `docs/google-apps-script.js` con questo codice da incollare nel foglio (Estensioni → Apps Script → Distribuisci come app web, accesso "Chiunque"):
     ```js
     function doPost(e) {
       const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Contatti');
       const d = JSON.parse(e.postData.contents);
       sheet.appendRow([
         new Date(), d.nome, d.cognome, d.telefono, d.email, d.obiettivo,
         d.fascia_oraria, d.messaggio, d.consenso_marketing ? 'SI' : 'NO',
         d.fonte, d.campagna, d.annuncio, d.gclid, d.fbclid, d.pagina
       ]);
       return ContentService.createTextOutput('ok');
     }
     ```
     Intestazioni riga 1 del foglio "Contatti": `Data | Nome | Cognome | Telefono | Email | Obiettivo | Fascia oraria | Messaggio | Marketing | Fonte | Campagna | Annuncio | gclid | fbclid | Pagina`

### 6.3 Stati del modulo
- **Validazione live** al blur di ogni campo, messaggi di errore in italiano sotto il campo, in rosso, con `aria-live="polite"`. Esempi: `Inserisci un numero di telefono valido`, `Serve il consenso privacy per poterti ricontattare`.
- **Invio in corso:** bottone disabilitato + spinner + testo `Invio in corso...` (blocca doppi click).
- **Successo:** redirect a `/grazie?n={Nome}`.
- **Errore** (rete o Web3Forms non risponde `success: true`): messaggio sopra il bottone:
  `Ops, qualcosa non ha funzionato. Riprova oppure scrivici direttamente su WhatsApp.` + bottone verde WhatsApp precompilato con i dati inseriti. **I dati inseriti non devono andare persi** (il form non si svuota).
- Timeout richiesta: 10 secondi → stato errore.

### 6.4 Pagina `/grazie`
- Sfondo nero, logo, icona spunta rossa grande.
- Titolo: `GRAZIE {NOME}, CI SIAMO!` (se `n` manca: `GRAZIE, CI SIAMO!`)
- Testo: `Abbiamo ricevuto la tua richiesta per il Flex Start. Ti richiamiamo entro 24 ore lavorative dallo 06 4544 5587 o dal 351 454 6263: salva i numeri così riconosci la chiamata.`
- Bottone: **"VUOI FARE PRIMA? SCRIVICI SU WHATSAPP"**
- Box "Cosa portare il primo giorno" (stesso testo della FAQ 6).
- Link `Seguici su Instagram`.
- `<meta name="robots" content="noindex">`.

### 6.5 Tracciamento conversioni
- **Meta Pixel** (`NEXT_PUBLIC_META_PIXEL_ID`): `PageView` su tutte le pagine; evento **`Lead`** solo su `/grazie` (una volta per sessione, deduplicato con `sessionStorage`); evento `Contact` al click su WhatsApp e telefono.
- **GA4** (`NEXT_PUBLIC_GA4_ID`): evento `generate_lead` su `/grazie`; `click_whatsapp`, `click_phone`.
- **Google Ads** (`NEXT_PUBLIC_GOOGLE_ADS_ID` + label): conversione su `/grazie`.
- Tutti gli script di tracciamento partono **solo dopo il consenso** nel banner cookie (Google Consent Mode v2 per GA4/Ads). Se una variabile d'ambiente è vuota, quello script semplicemente non viene caricato (nessun errore in console).

---

## 7. PRIVACY, COOKIE E OBBLIGHI DI LEGGE

- **Banner cookie** conforme GDPR/Garante: bottoni "Accetta tutti", "Rifiuta" (stessa evidenza) e "Personalizza"; nessun cookie di marketing prima del consenso; scelta salvata 6 mesi; link "Preferenze cookie" nel footer per cambiarla.
- **`/privacy`**: informativa ex art. 13 GDPR con titolare **Morex S.S.D. a r.l., P.IVA 17130881004, Via Raffaele de Ferrari 88, 00133 Roma, email flexfitnesscasilina@gmail.com**. Contenuto minimo: dati raccolti (quelli del modulo), finalità (ricontatto su richiesta; marketing solo con consenso), base giuridica, conservazione `[DA CONFERMARE, es. 24 mesi]`, fornitori (Web3Forms, Google, Vercel, Meta), diritti dell'interessato, reclamo al Garante. Inserisci in cima alla pagina il banner interno `Bozza — da far verificare al titolare prima della pubblicazione` (da togliere dopo l'ok).
- **`/cookie`**: elenco cookie tecnici e di terze parti (Meta Pixel, GA4, Google Ads, Google Maps).
- P.IVA e ragione sociale visibili nel footer di ogni pagina.

---

## 8. SEO E META

- `<title>`: `Palestra Casilina Roma | Prova Gratuita 7 Giorni – Flex Fitness`
- `meta description`: `Palestra in zona Casilina, Roma: prova gratis Flex Fitness per 7 giorni con check-up e scheda su misura. Via Raffaele de Ferrari 88. Lascia i tuoi dati, ti richiamiamo noi.`
- `lang="it"`, favicon dal monogramma "FF" del logo, Open Graph (1200×630, fondo nero + logo + "Prova gratuita 7 giorni").
- **JSON-LD** tipo `ExerciseGym`: name `Flex Fitness Casilina`, legalName `Morex S.S.D. a r.l.`, vatID `IT17130881004`, address (Via Raffaele de Ferrari 88, 00133, Roma, RM, IT), telephone `+39 06 4544 5587`, email, sameAs (Instagram + scheda Google Maps), `openingHoursSpecification` (Lun–Ven 07:30–22:30, Sab 10:00–18:00, Dom 09:00–13:00). **Non** inserire `aggregateRating` o `review` nel JSON-LD: Google non accetta le recensioni pubblicate sul sito dell'attività stessa.
- `sitemap.xml` e `robots.txt` (escludi `/grazie`).

---

## 9. ACCESSIBILITÀ E QUALITÀ

- Tutte le immagini con `alt` in italiano.
- Navigabile da tastiera, focus visibile (outline rosso 2px).
- Label vere su ogni campo (non solo placeholder).
- Font minimo 16px negli input (evita lo zoom automatico su iPhone).
- Nessun testo dentro le immagini.
- Testato su: iPhone Safari (375px), Android Chrome (360px), tablet (768px), desktop (1440px).

---

## 10. COSA NON FARE

- ❌ Non inventare recensioni, numeri di iscritti, anni di attività, premi, nomi di istruttori, corsi, orari o prezzi.
- ❌ Non usare foto stock di persone o immagini generate con l'AI al posto delle foto della palestra.
- ❌ Non mettere countdown finti o scarsità non reale.
- ❌ Non pre-spuntare le caselle di consenso.
- ❌ Non caricare Pixel/GA4/Maps prima del consenso cookie.
- ❌ Non aggiungere menu di navigazione con link che portano fuori dalla pagina (unica eccezione: privacy/cookie nel footer e Instagram).
- ❌ Non creare un secondo modulo: ce n'è uno solo, tutte le CTA ci portano lì.

---

## 11. CHECKLIST DI COLLAUDO (obbligatoria prima di dire "fatto")

Esegui e riporta l'esito di ognuno:

- [ ] Invio di test completo → l'email arriva a **flexfitnesscasilina@gmail.com** con tutti i campi leggibili e il link WhatsApp funzionante (controllare anche la cartella Spam).
- [ ] Lo stesso invio compare come nuova riga nel Google Sheet "Contatti".
- [ ] Dopo l'invio si arriva su `/grazie` con il nome corretto.
- [ ] Invio con un campo obbligatorio vuoto → bloccato con messaggio in italiano.
- [ ] Telefono non valido (es. `123`) → bloccato.
- [ ] Senza consenso privacy → bloccato.
- [ ] Honeypot compilato → nessuna email inviata.
- [ ] Doppio click sul bottone → un solo invio.
- [ ] Rete disattivata (DevTools offline) → messaggio di errore + bottone WhatsApp, dati non persi.
- [ ] Gli UTM di un URL tipo `/?utm_source=meta&utm_campaign=flexstart&utm_content=reel1` arrivano nell'email e nel foglio.
- [ ] Link WhatsApp apre la chat con **351 454 6263** e il messaggio precompilato.
- [ ] Link telefono chiama **06 4544 5587**.
- [ ] Link email apre una mail a **flexfitnesscasilina@gmail.com**.
- [ ] Il click su qualsiasi punto della mappa (sia l'immagine statica sia l'iframe dopo il consenso) apre le **indicazioni stradali** verso Flex Fitness Casilina, Via Raffaele De Ferrari 88, in una nuova scheda. Da provare su desktop e su telefono, dove deve aprirsi l'app Google Maps.
- [ ] Il bottone "OTTIENI INDICAZIONI" sopra la mappa e il bottone "PORTAMI IN PALESTRA" portano allo stesso percorso.
- [ ] Prima del consenso si vede l'immagine statica con il pin rosso e l'attribuzione OpenStreetMap, senza nessuna richiesta di rete a google.com/maps.
- [ ] Footer con **Morex S.S.D. a r.l. – P.IVA 17130881004** su tutte le pagine.
- [ ] Le 8 recensioni Google sono visibili con il testo identico a `content.ts`, il carosello scorre su mobile e "Leggi tutto" espande il testo.
- [ ] Il badge mostra **4,1 ★ · 166 recensioni** e il link apre la scheda Google Maps di Flex Fitness Casilina.
- [ ] La tabella orari mostra Lun–Ven 07:30–22:30, Sab 10–18, Dom 9–13, e "Aperto ora/Chiuso ora" è corretto.
- [ ] Prima del consenso cookie: nessuna richiesta di rete verso facebook.net, google-analytics, googletagmanager, maps.
- [ ] Dopo il consenso: `PageView` e, su `/grazie`, `Lead` visibili in Meta Pixel Helper; `generate_lead` in GA4 DebugView.
- [ ] Barra fissa mobile visibile, si nasconde quando il modulo è a schermo.
- [ ] Lighthouse mobile ≥ 90 / 95 / 95 (Performance / Accessibility / SEO).
- [ ] Nessun errore in console.
- [ ] Nessun testo `[DA CONFERMARE]` o `TODO` visibile nella pagina pubblicata.

---

## 12. DATI DA FAR COMPILARE AL CLIENTE (`content.ts`)

Riepilogo per TP Agency — da chiedere a Flex Fitness prima di andare online:

1. ~~Orari di apertura~~ → presi dalla scheda Google. Da confermare solo gli orari dei festivi.
2. Conferma dei servizi (dalle recensioni risultano sala pesi, corsi tra cui pilates e kickboxing, personal trainer, nutrizionista e area ristoro), l'elenco completo dei corsi e se ci sono area cardio e docce.
3. Valori reali (€ di listino) delle voci dello stack Flex Start, o ok a mostrare solo "GRATIS".
4. Bonus per chi si iscrive entro i 7 giorni (es. quota d'iscrizione omaggiata).
5. Numero reale di pass prova al mese (solo se vogliono la scarsità).
6. Conferma del richiamo entro 24 ore lavorative.
7. Certificato medico richiesto per la prova? Si può portare un amico?
8. 6–10 foto reali della palestra (sala, attrezzi, ingresso, staff) + eventuale video verticale.
9. ~~Recensioni~~ → 8 recensioni Google a 5 stelle già inserite (sezione 4.8). Al cliente serve solo un ok sulla scelta.
10. Durata di conservazione dei dati per l'informativa privacy.
11. Chiave Web3Forms, URL del webhook Google Sheets, ID Meta Pixel, ID GA4 e Google Ads.

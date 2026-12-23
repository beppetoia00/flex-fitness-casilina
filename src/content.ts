/**
 * FLEX FITNESS CASILINA — tutti i contenuti della landing (§1, §4, §6, §7, §8 del brief).
 *
 * Regole:
 * - Nessun numero, indirizzo o testo è scritto a mano nei componenti: si cambia tutto da qui.
 * - Il copy è quello definitivo del brief: non riscriverlo.
 * - `TODO` = dato [DA CONFERMARE] con il cliente. Finché un valore è `TODO` il blocco che lo usa
 *   NON viene mostrato (oppure usa il ripiego indicato nel brief). Cerca "TODO" in questo file per
 *   avere la lista completa (corrisponde al §12 del brief).
 */

/** Segnaposto per i dati da confermare: il blocco che lo usa resta nascosto. */
export const TODO = null;
export type Todo = typeof TODO;

/** Titolo con (al massimo) una parola chiave evidenziata in rosso (§2.2). Il testo resta identico. */
export type Title = { text: string; highlight?: string };

/* ------------------------------------------------------------------------------------------------
 * §1 DATI AZIENDALI
 * ---------------------------------------------------------------------------------------------- */

export const site = {
  name: "Flex Fitness Casilina",
  // TODO [DA CONFERMARE]: dominio definitivo (es. "https://www.flexfitnesscasilina.it").
  // Finché è TODO si usa in automatico l'URL di produzione di Vercel (o localhost in sviluppo).
  url: TODO as string | Todo,
  lang: "it",
  locale: "it_IT",
  timeZone: "Europe/Rome",
};

export const business = {
  brand: "Flex Fitness",
  name: "Flex Fitness Casilina",
  legalName: "Morex S.S.D. a r.l.",
  vatNumber: "17130881004",
  address: {
    street: "Via Raffaele de Ferrari 88",
    postalCode: "00133",
    city: "Roma",
    province: "RM",
    country: "IT",
    full: "Via Raffaele de Ferrari 88, 00133 Roma (RM)",
  },
  geo: { lat: 41.8637017, lng: 12.650545 },
};

export const contacts = {
  whatsapp: {
    display: "351 454 6263",
    /** Numero in formato internazionale senza "+" (per i link wa.me). */
    number: "393514546263",
    url: "https://wa.me/393514546263",
    prefilledMessage:
      "Ciao Flex Fitness! Vengo dal vostro sito e vorrei info sulla prova gratuita di 7 giorni.",
    prefilledUrl:
      "https://wa.me/393514546263?text=Ciao%20Flex%20Fitness!%20Vengo%20dal%20vostro%20sito%20e%20vorrei%20info%20sulla%20prova%20gratuita%20di%207%20giorni.",
  },
  phone: {
    display: "06 4544 5587",
    href: "tel:+390645445587",
    international: "+39 06 4544 5587",
  },
  email: {
    display: "flexfitnesscasilina@gmail.com",
    href: "mailto:flexfitnesscasilina@gmail.com",
  },
  instagram: {
    handle: "@flexfitness_casilina",
    url: "https://www.instagram.com/flexfitness_casilina/",
  },
  googleMaps: {
    listing: "https://maps.google.com/?cid=9843368897693455147",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=Flex+Fitness+Casilina%2C+Via+Raffaele+De+Ferrari+88%2C+00133+Roma+RM",
    embed:
      "https://www.google.com/maps?q=Flex+Fitness+Casilina,+Via+Raffaele+De+Ferrari+88,+00133+Roma&z=16&output=embed",
  },
};

/** Orari (da scheda Google). `days`: 0 = domenica … 6 = sabato. */
export const openingHours = [
  {
    label: "Lunedì – Venerdì",
    days: [1, 2, 3, 4, 5],
    opens: "07:30",
    closes: "22:30",
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
  { label: "Sabato", days: [6], opens: "10:00", closes: "18:00", schemaDays: ["Saturday"] },
  { label: "Domenica", days: [0], opens: "09:00", closes: "13:00", schemaDays: ["Sunday"] },
];
// TODO [DA CONFERMARE]: orari dei giorni festivi (per ora si rimanda a telefono/WhatsApp).

/** Valutazione Google rilevata il 16/12/2026 — aggiornabile a mano. */
export const googleRating = { value: 4.1, count: 166 };

/**
 * Promessa di richiamo entro 24 ore lavorative.
 * TODO [DA CONFERMARE]: la palestra garantisce il richiamo entro 24h? Metti `true` solo se confermato.
 * Finché non è confermato si usa il ripiego del brief: "il prima possibile".
 */
export const callbackWithin24h: boolean | Todo = TODO;
const richiamo = callbackWithin24h === true ? "entro 24 ore lavorative" : "il prima possibile";

/** Schermata di caricamento con il logo (richiesta del 16/12/2026): solo alla prima pagina della sessione. */
export const splash = {
  enabled: true,
  durationMs: 1200,
};

/* ------------------------------------------------------------------------------------------------
 * §4.1 HEADER e §4.2 HERO
 * ---------------------------------------------------------------------------------------------- */

export const header = {
  cta: "PROVA GRATIS",
  logoAlt: "Flex Fitness Casilina",
  phoneAriaLabel: `Chiama Flex Fitness Casilina allo ${contacts.phone.display}`,
  whatsappAriaLabel: "Scrivi a Flex Fitness Casilina su WhatsApp",
};

export const hero = {
  badge: "PALESTRA IN ZONA CASILINA · ROMA",
  title: {
    text: "LA TUA PRIMA SETTIMANA IN PALESTRA LA OFFRIAMO NOI",
    highlight: "PRIMA SETTIMANA",
  } satisfies Title,
  subtitle:
    "7 giorni di prova gratuita da Flex Fitness, con valutazione iniziale e scheda di allenamento costruita sul tuo obiettivo. Lascia i tuoi dati: ti richiamiamo noi per fissare il primo ingresso.",
  bullets: [
    "Nessun costo e nessun obbligo di iscrizione",
    "Un istruttore ti segue dal primo giorno",
    `In ${business.address.street}, aperti dalle 7:30 alle 22:30`,
  ],
  ratingSuffix: "recensioni su Google",
  mobileCta: "VOGLIO LA MIA PROVA GRATUITA",
  whatsappLink: "Preferisci scriverci? Apri WhatsApp →",
};

/* ------------------------------------------------------------------------------------------------
 * §4.3 TI RICONOSCI?
 * ---------------------------------------------------------------------------------------------- */

export const painPoints = {
  title: { text: "TI RICONOSCI IN UNA DI QUESTE?", highlight: "TI RICONOSCI" } satisfies Title,
  items: [
    { icon: "repeat", text: "Ti sei iscritto in palestra altre volte, ma dopo un mese hai mollato." },
    {
      icon: "help",
      text: "Entri in sala e non sai da dove partire, né se stai facendo gli esercizi nel modo giusto.",
    },
    {
      icon: "clock",
      text: "Vuoi rimetterti in forma ma hai poco tempo e ti serve un posto vicino a casa.",
    },
    {
      icon: "user-x",
      text: "Ti senti a disagio nelle palestre enormi, dove nessuno ti conosce per nome.",
    },
  ],
  // Il brief chiede in rosso "da soli", ma il copy definitivo dice "da solo": si evidenzia "da solo".
  closing: {
    text: "Il problema non sei tu. È che nessuno ti ha mai seguito davvero. Da Flex Fitness non ti alleni da solo.",
    highlight: "da solo",
  } satisfies Title,
};

/* ------------------------------------------------------------------------------------------------
 * §4.4 COSA TROVI DA FLEX FITNESS
 * ---------------------------------------------------------------------------------------------- */

export type ServiceIcon =
  | "dumbbell"
  | "instructor"
  | "group"
  | "personal"
  | "nutrition"
  | "coffee"
  | "cardio"
  | "shower";

export const services = {
  title: {
    text: "TUTTO QUELLO CHE TI SERVE PER ALLENARTI SUL SERIO",
    highlight: "SUL SERIO",
  } satisfies Title,
  // enabled: true = servizi citati dai clienti nelle recensioni Google; false = da confermare (nascosti).
  items: [
    {
      name: "Sala pesi",
      icon: "dumbbell" as ServiceIcon,
      text: "Spazi grandi, attrezzi e pesi liberi per allenare forza e massa muscolare.",
      enabled: true,
    },
    {
      name: "Istruttori in sala",
      icon: "instructor" as ServiceIcon,
      text: "Istruttori presenti in sala tutto il giorno: ti correggono la tecnica e ti consigliano.",
      enabled: true,
    },
    {
      name: "Corsi di gruppo",
      icon: "group" as ServiceIcon,
      text: "Tanti corsi diversi, dal pilates al kickboxing: trovi quello giusto per te e ti alleni in gruppo.",
      enabled: true,
    },
    {
      name: "Personal trainer",
      icon: "personal" as ServiceIcon,
      text: "Percorsi 1 a 1 per chi vuole risultati più rapidi e un controllo totale.",
      enabled: true,
    },
    {
      name: "Percorsi con nutrizionista",
      icon: "nutrition" as ServiceIcon,
      text: "Programmi di dimagrimento e massa affiancati da un nutrizionista.",
      enabled: true,
    },
    {
      name: "Area ristoro",
      icon: "coffee" as ServiceIcon,
      text: "Un angolo dove fare una pausa con un caffè o uno snack.",
      enabled: true,
    },
    {
      // TODO [DA CONFERMARE]: c'è un'area cardio? Se sì → enabled: true
      name: "Area cardio",
      icon: "cardio" as ServiceIcon,
      text: "Tapis roulant, bike ed ellittiche per resistenza e dimagrimento.",
      enabled: false,
    },
    {
      // TODO [DA CONFERMARE]: ci sono spogliatoi e docce? Se sì → enabled: true
      name: "Spogliatoi e docce",
      icon: "shower" as ServiceIcon,
      text: "Spogliatoi per allenarti prima o dopo il lavoro.",
      enabled: false,
    },
  ],
  // TODO [DA CONFERMARE]: elenco completo dei corsi (non mostrato finché manca).
  courses: TODO as string[] | Todo,
  cta: "PROVALA GRATIS PER 7 GIORNI",
};

/**
 * Galleria: SOLO foto reali della palestra, salvate in /public/foto/ (§2.4).
 * Finché la lista è vuota la galleria è nascosta (§4.4).
 * TODO [DA CONFERMARE]: 6–10 foto reali (sala, attrezzi, ingresso, staff). Esempio di voce:
 *   { src: "/foto/sala-pesi.jpg", alt: "La sala pesi di Flex Fitness Casilina" }
 */
export const gallery = {
  title: "Foto della palestra",
  photos: [] as { src: string; alt: string }[],
};

/* ------------------------------------------------------------------------------------------------
 * §4.5 OFFERTA "FLEX START" (§5 logica dell'offerta)
 * ---------------------------------------------------------------------------------------------- */

export type StackItem = {
  name: string;
  /** Descrizione completa. `null` = voce non ancora definita → nascosta. */
  text: string | Todo;
  /** Valore € di listino (Codice del Consumo). `TODO` = non confermato. */
  value: number | Todo;
};

// TODO [DA CONFERMARE]: bonus per chi si iscrive entro i 7 giorni
// (es. "quota di iscrizione omaggiata" / "primo mese a prezzo ridotto"). Finché manca la voce 5 è nascosta.
const bonusIscrizione: string | Todo = TODO;

export const offer = {
  badge: "OFFERTA DI BENVENUTO",
  title: {
    text: "FLEX START: 7 GIORNI PER PARTIRE COL PIEDE GIUSTO",
    highlight: "7 GIORNI",
  } satisfies Title,
  subtitle: "Ecco cosa ricevi, gratis, quando attivi il tuo pass prova:",
  // Se anche un solo valore è TODO si nascondono colonna valore e totale e resta solo "GRATIS" (nota legale §4.5).
  stack: [
    {
      name: "PASS 7 GIORNI ACCESSO LIBERO",
      text: "Una settimana intera per allenarti quando vuoi, negli orari di apertura.",
      value: TODO, // TODO [DA CONFERMARE]: valore € di listino
    },
    {
      name: "CHECK-UP INIZIALE CON ISTRUTTORE",
      text: "Parliamo del tuo obiettivo, del tuo livello e di eventuali limiti. Partiamo da dove sei tu.",
      value: TODO, // TODO [DA CONFERMARE]: valore € di listino
    },
    {
      name: 'SCHEDA "PRIMO MESE" SU MISURA',
      text: "Un programma costruito sul tuo obiettivo: sai sempre cosa fare appena entri in sala.",
      value: TODO, // TODO [DA CONFERMARE]: valore € di listino
    },
    {
      name: "PRIMO ALLENAMENTO AFFIANCATO",
      text: "Il primo giorno un istruttore ti mostra gli esercizi e ti corregge la tecnica.",
      value: TODO, // TODO [DA CONFERMARE]: valore € di listino
    },
    {
      name: 'BONUS "ISCRIVITI ENTRO LA PROVA"',
      text:
        bonusIscrizione === TODO
          ? TODO
          : `Se decidi di iscriverti entro la fine dei 7 giorni: ${bonusIscrizione}.`,
      value: TODO, // TODO [DA CONFERMARE]: valore € di listino
    },
  ] satisfies StackItem[] as StackItem[],
  totalLabel: "VALORE TOTALE:",
  priceLabel: "PER TE OGGI: €0",
  freeLabel: "GRATIS",
  scarcity: {
    // Mostrare SOLO se il numero è reale (niente scarsità finta, §5 e §10).
    enabled: false,
    perMonth: TODO as number | Todo, // TODO [DA CONFERMARE]: numero reale di pass prova al mese
    text: (n: number) =>
      `Per seguire bene ogni nuovo iscritto attiviamo solo ${n} pass prova al mese.`,
  },
  cta: "ATTIVA IL MIO FLEX START GRATIS",
};

/* ------------------------------------------------------------------------------------------------
 * §4.6 COME FUNZIONA · §4.7 GARANZIA
 * ---------------------------------------------------------------------------------------------- */

export const howItWorks = {
  title: {
    text: "COME FUNZIONA (È PIÙ SEMPLICE DI QUANTO PENSI)",
    highlight: "È PIÙ SEMPLICE",
  } satisfies Title,
  steps: [
    {
      title: "Lasci i tuoi dati",
      text: "Compili il modulo in 30 secondi. Nessun pagamento, nessuna carta.",
    },
    {
      title: "Ti richiamiamo noi",
      text: "Ti contattiamo per telefono o WhatsApp e fissiamo insieme giorno e ora del primo ingresso.",
    },
    {
      title: "Inizi ad allenarti",
      text: "Vieni in palestra, fai il check-up e parti con la tua scheda. Hai 7 giorni per capire se Flex fa per te.",
    },
  ],
  cta: "INIZIO DAL PASSO 1",
};

export const guarantee = {
  title: { text: 'LA GARANZIA "ZERO PRESSIONE"', highlight: '"ZERO PRESSIONE"' } satisfies Title,
  text: "Se dopo i 7 giorni Flex Fitness non fa per te, ci salutiamo e basta. Nessun costo, nessun contratto firmato, nessuna telefonata insistente. La decisione è solo tua.",
};

/* ------------------------------------------------------------------------------------------------
 * §4.8 RECENSIONI GOOGLE — reali, copiate dalla scheda Google il 16/12/2026.
 * Testo ESATTAMENTE com'è (refusi compresi). Non aggiungere recensioni, non cambiare stelle o numeri.
 * ---------------------------------------------------------------------------------------------- */

/**
 * Il campo `when` ("x mesi fa") è riferito al 16/12/2026. Il brief chiede di NON mostrarlo se il sito va
 * online dopo gennaio 2027: in quel caso metti `showReviewDates = false`. Per sicurezza le date si
 * nascondono comunque da sole dopo `reviewDatesHideAfter`.
 */
export const showReviewDates = true;
export const reviewDatesHideAfter = "2027-01-31T23:59:59+01:00";

export const reviews = [
  {
    name: "Danilo B.",
    stars: 5,
    when: "11 mesi fa",
    text: "Sono un po' scettico quando si tratta di palestre, ma devo dire che questa è davvero un'ottima scelta. I prezzi sono molto competitivi e la nuova gestione ha fatto un buon lavoro nel riprendere questa palestra storica della zona. Il personale è sempre disponibile e cordiale, anche gli istruttori di sala sempre molto presenti",
  },
  {
    name: "Martina G.",
    stars: 5,
    when: "11 mesi fa",
    text: "staff sempre disponibile e cordiale, tutti giovanissimi e si nota che sono appassionati di ciò che fanno. Mi hanno aiutato a scegliere il piano di allenamento giusto per me e mi hanno sempre dato consigli utili. Sono davvero felice di aver scelto questa palestra, 5 stelle!",
  },
  {
    name: "Alex",
    stars: 5,
    when: "10 mesi fa",
    text: "Palestra che negli ultimi mesi sta mostrando miglioramenti evidenti, con un’organizzazione decisamente più efficiente e un ambiente sempre più curato. Il punto di forza resta il supporto costante dei professionisti, sempre presenti e attenti a correggere gli esercizi e a dare consigli utili per migliorare. Ottimo anche il rapporto qualità-prezzo, assolutamente competitivo rispetto ai servizi offerti. Consigliata a chi cerca serietà e risultati",
  },
  {
    name: "Camilla G.",
    stars: 5,
    when: "10 mesi fa",
    text: "l’ambiente è pulito, attrezzature ben mantenute e funzionanti. il personale è accogliente e disponibile. gli istruttori seguono i clienti, oltre alla sala pesi la palestra offre una vastità di corsi di ogni tipologia, così da trovare quello più adatto a te. il rapporto qualità prezzo è ottimo",
  },
  {
    name: "Nicholas P.",
    stars: 5,
    when: "8 mesi fa",
    text: "Mi sono iscritto da poco a questa palestra e devo dire che è ben attrezzata con macchinari all'avanguardia. Il personale è gentilissimo e super disponibile. Gli spazi sono veramente grandi e puliti. Ci sono programmi su misura, personal trainer qualificati e percorsi di dimagrimento e massa con nutrizionista.",
  },
  {
    name: "Elisabetta P.",
    stars: 5,
    when: "11 mesi fa",
    text: "Sono un amante del fitness e devo dire che questa palestra offre una vasta gamma di corsi e attività. Dal pilates al kickboxing, c'è qualcosa per tutti. Istruttori gentili e si crea un bel gruppo nella maggior parte dei corsi!",
  },
  {
    name: "Tiziana M.",
    stars: 5,
    when: "11 mesi fa",
    text: "Sono davvero contenta dalla nuova gestione di questa palestra. Conosco la palestra da un bel po’ e per ora sono gli unici che vedo rimboccarsi le maniche e fare qualcosa per migliorare la palestra passo dopo passo, tra nuove aree e migliorare la pulizia e l'organizzazione. con l’area ristoro finalmente posso prendermi una pausa e godermi un caffè o uno snack mentre mi alleno senza dover stare in piedi! Contentissima",
  },
  {
    name: "Asia S.",
    stars: 5,
    when: "8 mesi fa",
    text: "Palestra grande e attrezzata benissimo, istruttori super disponibili, prezzi modici e accessibili a tutti, veramente una gioia allenarsi🥰",
  },
];

export const reviewsSection = {
  title: { text: "COSA DICONO DI NOI SU GOOGLE", highlight: "GOOGLE" } satisfies Title,
  countLabel: "recensioni su Google",
  sourceLabel: "Recensione Google",
  readMore: "Leggi tutto",
  /** Oltre questo numero di caratteri il testo viene troncato con "Leggi tutto". */
  truncateAt: 220,
  allReviewsCta: "LEGGI TUTTE LE RECENSIONI SU GOOGLE",
  cta: "PROVA ANCHE TU, GRATIS PER 7 GIORNI",
  carouselLabel: "Recensioni Google di Flex Fitness Casilina",
};

/* ------------------------------------------------------------------------------------------------
 * §4.9 DOVE SIAMO E ORARI
 * ---------------------------------------------------------------------------------------------- */

export const locationSection = {
  title: { text: "VIENI A TROVARCI", highlight: "TROVARCI" } satisfies Title,
  address: business.address.full,
  directionsCta: "PORTAMI IN PALESTRA",
  hours: {
    caption: "Orari di apertura",
    dayHeader: "Giorno",
    timeHeader: "Orario",
    openNow: "Aperto ora",
    closedNow: "Chiuso ora",
    holidaysNote: "Orari festivi: chiamaci o scrivici su WhatsApp.",
  },
  whatsappLabel: `WhatsApp ${contacts.whatsapp.display}`,
  map: {
    image: "/mappa-flex-fitness.webp",
    imageAlt:
      "Mappa della zona Casilina con il pin di Flex Fitness Casilina in Via Raffaele de Ferrari 88, Roma",
    iframeTitle: "Mappa Google di Flex Fitness Casilina",
    ariaLabel: "Apri le indicazioni stradali per Flex Fitness Casilina su Google Maps",
    cta: "OTTIENI INDICAZIONI",
    hint: "Tocca la mappa per il percorso da dove ti trovi.",
    attribution: "© OpenStreetMap contributors",
    /** Bottone sull'immagine statica: dà il consenso alle sole mappe e carica Google Maps (richiesta del 16/12/2026). */
    loadInteractive: "Mostra la mappa Google",
  },
};

/* ------------------------------------------------------------------------------------------------
 * §4.10 FAQ
 * ---------------------------------------------------------------------------------------------- */

const cosaPortare =
  "Abbigliamento comodo, scarpe da ginnastica pulite, un asciugamano e una bottiglietta d'acqua.";
// TODO [DA CONFERMARE]: serve il certificato medico per la prova? (non mostrato finché manca)
export const medicalCertificate: string | Todo = TODO;

export const faq = {
  title: { text: "DOMANDE FREQUENTI", highlight: "FREQUENTI" } satisfies Title,
  items: [
    {
      q: "La prova è davvero gratuita?",
      a: "Sì. I 7 giorni, il check-up e la scheda iniziale sono gratuiti. Non ti chiediamo carte né pagamenti per iniziare.",
    },
    {
      q: "Devo iscrivermi alla fine della prova?",
      a: "No. Alla fine dei 7 giorni decidi tu. Se vuoi continuare ti spieghiamo gli abbonamenti, se no ci salutiamo senza impegno.",
    },
    {
      q: "Non mi alleno da anni. Fa per me?",
      a: "Sì. Il check-up serve proprio a partire dal tuo livello attuale. La scheda è pensata per te, non per chi si allena da 10 anni.",
    },
    {
      q: "Quanto costa l'abbonamento?",
      a: "Abbiamo diverse formule. Te le spieghiamo nella chiamata, così ti consigliamo quella giusta per i tuoi orari e il tuo obiettivo.",
    },
    {
      q: "Ho poco tempo, posso allenarmi lo stesso?",
      a: "Sì. Costruiamo la scheda sul tempo che hai davvero, anche 3 allenamenti da 45 minuti a settimana.",
    },
    { q: "Cosa devo portare il primo giorno?", a: cosaPortare },
    {
      q: "Dove vi trovate?",
      a: `In ${business.address.street}, ${business.address.postalCode} ${business.address.city}, in zona Casilina.`,
    },
    {
      // TODO [DA CONFERMARE] con il cliente: si può portare un amico? Se non confermato la FAQ resta rimossa.
      q: "Posso venire con un amico?",
      a: TODO as string | Todo,
    },
  ] as { q: string; a: string | Todo }[],
};

/* ------------------------------------------------------------------------------------------------
 * §4.11 CTA FINALE · §4.12 FOOTER · §4.13 BARRA MOBILE
 * ---------------------------------------------------------------------------------------------- */

export const finalCta = {
  title: {
    text: "IL MOMENTO GIUSTO PER INIZIARE NON ARRIVA. SI SCEGLIE.",
    highlight: "SI SCEGLIE.",
  } satisfies Title,
  text: "Lascia i tuoi dati adesso: ti richiamiamo noi e la tua prima settimana da Flex Fitness è gratis.",
  cta: "SÌ, VOGLIO LA PROVA GRATUITA",
  callLabel: `Chiama lo ${contacts.phone.display}`,
  whatsappLabel: "Scrivici su WhatsApp",
};

export const footer = {
  name: business.name,
  legalLine: `${business.legalName} — P.IVA ${business.vatNumber}`,
  addressLine: business.address.full,
  contactLine: [
    `Tel. ${contacts.phone.display}`,
    `WhatsApp ${contacts.whatsapp.display}`,
    contacts.email.display,
  ],
  instagramLabel: `Instagram di Flex Fitness Casilina (${contacts.instagram.handle})`,
  privacy: "Privacy Policy",
  cookie: "Cookie Policy",
  cookiePreferences: "Preferenze cookie",
  copyright: (year: number) => `© ${year} Flex Fitness Casilina. Tutti i diritti riservati.`,
  credit: { text: "Sito realizzato da TP Agency", url: "https://www.tpagency.it" },
};

export const mobileBar = {
  call: "CHIAMA",
  whatsapp: "WHATSAPP",
  trial: "PROVA GRATIS",
  label: "Contatti rapidi",
};

/* ------------------------------------------------------------------------------------------------
 * §6 MODULO DI CONTATTO
 * ---------------------------------------------------------------------------------------------- */

export const form = {
  /** L'unico modulo della pagina: tutte le CTA portano qui. */
  anchor: "prova-gratuita",
  title: "ATTIVA IL TUO PASS PROVA",
  subtitle: `Compila in 30 secondi. Ti richiamiamo ${richiamo}.`,
  fields: {
    nome: { label: "Nome", placeholder: "Es. Mario" },
    cognome: { label: "Cognome", placeholder: "Es. Rossi" },
    telefono: { label: "Telefono / WhatsApp", placeholder: "Es. 351 123 4567" },
    email: { label: "Email", placeholder: "nome@esempio.it" },
    obiettivo: {
      label: "Obiettivo principale",
      placeholder: "Scegli il tuo obiettivo",
      options: [
        "Dimagrire",
        "Tonificare",
        "Aumentare la massa muscolare",
        "Rimettermi in forma",
        "Corsi di gruppo",
        "Altro",
      ],
    },
    fascia: {
      label: "Quando preferisci essere richiamato?",
      options: ["Mattina", "Pomeriggio", "Sera"],
    },
    messaggio: { label: "Messaggio", maxLength: 500 },
    privacy: {
      before: "Ho letto l'",
      link: "informativa privacy",
      after:
        " e acconsento al trattamento dei miei dati per essere ricontattato da Flex Fitness in merito alla mia richiesta.",
    },
    marketing:
      "Acconsento a ricevere offerte e novità di Flex Fitness via email, telefono o WhatsApp (facoltativo).",
  },
  optional: "(facoltativo)",
  requiredHint: "Campo obbligatorio",
  charactersLeft: (n: number) => `${n} caratteri rimasti`,
  submit: "ATTIVA IL MIO PASS GRATUITO",
  submitting: "Invio in corso...",
  reassurance: "I tuoi dati sono al sicuro. Niente spam, promesso.",
  /** Informativa breve GDPR sotto il modulo (richiesta del 17/12/2026); riprende l'informativa completa. */
  privacyNotice: {
    title: "Informativa breve (art. 13 GDPR)",
    text: `Titolare del trattamento: ${business.legalName} (${business.brand}), ${business.address.street}, ${business.address.postalCode} ${business.address.city}. Usiamo i tuoi dati solo per ricontattarti sulla prova gratuita e, se lo accetti, per inviarti offerte e novità. Puoi chiedere in ogni momento accesso, rettifica o cancellazione dei tuoi dati scrivendo a`,
    link: "Leggi l'informativa completa",
  },
  errors: {
    nome: "Inserisci il tuo nome (almeno 2 caratteri)",
    cognome: "Inserisci il tuo cognome (almeno 2 caratteri)",
    telefono: "Inserisci un numero di telefono valido",
    email: "Inserisci un indirizzo email valido",
    obiettivo: "Scegli il tuo obiettivo principale",
    messaggio: "Il messaggio può contenere al massimo 500 caratteri",
    privacy: "Serve il consenso privacy per poterti ricontattare",
  },
  sendError:
    "Ops, qualcosa non ha funzionato. Riprova oppure scrivici direttamente su WhatsApp.",
  sendErrorWhatsapp: "Scrivici su WhatsApp",
  /** Email ricevuta dalla palestra (Web3Forms). */
  email: {
    subject: (nome: string, cognome: string) => `🔥 Nuovo contatto Flex Start — ${nome} ${cognome}`,
    fromName: "Landing Flex Fitness",
  },
  timeoutMs: 10_000,
};

/* ------------------------------------------------------------------------------------------------
 * §6.4 PAGINA /grazie
 * ---------------------------------------------------------------------------------------------- */

export const thankYou = {
  title: (nome?: string) => (nome ? `GRAZIE ${nome}, CI SIAMO!` : "GRAZIE, CI SIAMO!"),
  text: `Abbiamo ricevuto la tua richiesta per il Flex Start. Ti richiamiamo ${richiamo} dallo ${contacts.phone.display} o dal ${contacts.whatsapp.display}: salva i numeri così riconosci la chiamata.`,
  whatsappCta: "VUOI FARE PRIMA? SCRIVICI SU WHATSAPP",
  firstDayTitle: "Cosa portare il primo giorno",
  firstDayText: cosaPortare,
  instagram: "Seguici su Instagram",
  backHome: "Torna alla pagina principale",
  metaTitle: "Grazie! – Flex Fitness Casilina",
};

/* ------------------------------------------------------------------------------------------------
 * §7 COOKIE E PRIVACY
 * ---------------------------------------------------------------------------------------------- */

export const cookieBanner = {
  title: "Rispettiamo la tua privacy",
  text: "Usiamo cookie tecnici necessari e, solo se acconsenti, strumenti di statistica e marketing (Google Analytics, Meta Pixel, Google Ads) e la mappa di Google Maps. Puoi cambiare scelta quando vuoi da «Preferenze cookie».",
  policyLink: "Cookie Policy",
  acceptAll: "Accetta tutti",
  rejectAll: "Rifiuta",
  customize: "Personalizza",
  save: "Salva le preferenze",
  alwaysOn: "Sempre attivi",
  categories: {
    necessari: {
      label: "Necessari",
      description:
        "Servono al funzionamento del sito, a ricordare la tua scelta sui cookie e ad associare alla tua richiesta la campagna da cui arrivi.",
    },
    statistiche: {
      label: "Statistiche",
      description: "Google Analytics 4: ci dice in forma aggregata come viene usata la pagina.",
    },
    marketing: {
      label: "Marketing",
      description:
        "Meta Pixel e Google Ads: misurano i risultati delle nostre pubblicità su Instagram, Facebook e Google.",
    },
    mappe: {
      label: "Mappe",
      description:
        "Google Maps: mostra la mappa interattiva al posto dell'immagine statica. Google può impostare propri cookie.",
    },
  },
  /** Durata della scelta (§7: 6 mesi). */
  validityMonths: 6,
};

export const legal = {
  /** Banner interno sulla privacy: togliere (false) dopo l'ok del titolare. */
  privacyIsDraft: true,
  draftBanner: "Bozza — da far verificare al titolare prima della pubblicazione",
  // TODO [DA CONFERMARE]: durata di conservazione dei dati dei contatti (es. 24 mesi).
  // Finché manca, l'informativa indica solo il criterio (tempo necessario a gestire la richiesta).
  retentionMonths: TODO as number | Todo,
  lastUpdated: "16 dicembre 2026",
};

/* ------------------------------------------------------------------------------------------------
 * §8 SEO
 * ---------------------------------------------------------------------------------------------- */

export const seo = {
  title: "Palestra Casilina Roma | Prova Gratuita 7 Giorni – Flex Fitness",
  description:
    "Palestra in zona Casilina, Roma: prova gratis Flex Fitness per 7 giorni con check-up e scheda su misura. Via Raffaele de Ferrari 88. Lascia i tuoi dati, ti richiamiamo noi.",
  ogText: "Prova gratuita 7 giorni",
  ogAlt: "Flex Fitness Casilina – Prova gratuita 7 giorni",
  privacyTitle: "Informativa privacy – Flex Fitness Casilina",
  cookieTitle: "Cookie policy – Flex Fitness Casilina",
};

/* ------------------------------------------------------------------------------------------------
 * PAGINA /qr — volantino di Natale "Inquadra il QR e vinci 2 mesi gratis"
 * Il QR stampato punta a https://flex-fitness-casilina.vercel.app/qr: NON cambiare il percorso.
 * ---------------------------------------------------------------------------------------------- */

export const qrPromo = {
  metaTitle: "Il tuo regalo: 2 mesi gratis – Flex Fitness Casilina",
  fonte: "volantino-qr",
  campagna: "natale-2026",
  /** Chiave localStorage: chi ha già ritirato il regalo rivede il suo codice. */
  storageKey: "flex_qr_regalo",
  gift: {
    title: "HAI INQUADRATO IL QR GIUSTO",
    subtitle: "Il tuo regalo di Natale ti aspetta. Toccalo per aprirlo.",
    hint: "👆 Tocca il regalo",
    ariaLabel: "Apri il regalo",
  },
  prize: {
    badge: "🎁 IL TUO REGALO",
    title: "2 MESI GRATIS",
    extraBefore: "+ SETTIMANA DI PROVA GRATUITA",
    extraHighlight: "INCLUSA",
    text: "Lascia i tuoi dati qui sotto: ti richiamiamo noi per attivare il tuo regalo e fissare il primo ingresso.",
    /** TODO [DA CONFERMARE]: condizioni del regalo (es. "Valido per nuove iscrizioni fino al 31/01/2027. Un regalo per persona."). Vuoto = riga nascosta. */
    conditions: "",
  },
  form: {
    title: "RITIRA IL TUO REGALO",
    alreadyMember: {
      label: "Sei già iscritto a Flex Fitness?",
      options: [
        { value: "NO", label: "No, sono nuovo" },
        { value: "SI", label: "Sì, sono già iscritto" },
      ],
      error: "Dicci se sei già iscritto",
    },
    submit: "🎁 RITIRA I MIEI 2 MESI GRATIS",
    reassurance: "I tuoi dati arrivano solo a Flex Fitness. Niente spam.",
    emailSubject: (nome: string, cognome: string, codice: string) =>
      `🎁 Volantino QR — ${nome} ${cognome} — ${codice}`,
  },
  already: {
    title: "HAI GIÀ RITIRATO IL TUO REGALO",
    text: "Ecco di nuovo il tuo codice: mostralo in reception o scrivici su WhatsApp.",
  },
  thanks: {
    metaTitle: "Regalo prenotato! – Flex Fitness Casilina",
    title: (nome?: string) =>
      nome ? `FATTO, ${nome}! IL TUO REGALO È PRENOTATO 🎄` : "FATTO! IL TUO REGALO È PRENOTATO 🎄",
    codeLabel: "IL TUO CODICE",
    codeCaption: "2 mesi gratis + settimana di prova inclusa",
    text: `Ti richiamiamo ${richiamo} per attivarlo. Fai uno screenshot di questa schermata e mostrala in reception.`,
    whatsappCta: "SCRIVICI SU WHATSAPP",
    whatsappMessage: (codice: string) =>
      `Ciao Flex Fitness! Ho inquadrato il QR del volantino, il mio codice regalo è ${codice}.`,
    directionsCta: "📍 PORTAMI IN PALESTRA",
    instagram: "Seguici su Instagram",
  },
};

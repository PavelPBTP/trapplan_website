import type { PartnerCopy } from "./en";

const it: PartnerCopy = {
  meta: {
    title: "TrapPlan | Marketing di lancio per una quota dei ricavi",
    description:
      "Paghiamo il marketing di lancio del tuo gioco e gestiamo la campagna con i creator. La tua IP resta tua. Prendiamo una quota dei ricavi che scende al 10% dopo aver recuperato il doppio della spesa.",
  },
  nav: { deal: "L'accordo", fit: "Cosa cerchiamo" },
  hero: {
    line1: "Noi paghiamo il marketing.",
    line2: "Il gioco resta tuo.",
    lede: "TrapPlan finanzia e gestisce campagne di lancio per piccoli giochi Steam. Prendiamo il 25% di ciò che gli store versano per il gioco, i DLC e i sequel che promuoviamo noi finché non recuperiamo il doppio della spesa. Poi il 10%, finché il gioco vende.",
    secondary: "Prova i tuoi numeri",
  },
  deal: {
    ourShare: "La nostra quota",
    youKeep: "A te resta",
    copiesSold: "copie vendute",
    title: "Quanto guadagnerebbe il tuo gioco?",
    price: "Prezzo del gioco",
    copies: "Copie vendute",
    spend: "Quanto spendiamo noi",
    studioTotal: "Tu ricevi",
    partnerTotal: "Noi riceviamo",
    drops: "La nostra quota scende al 10% dopo {n} copie e resta lì.",
    stays: "La nostra quota scenderebbe al 10% dopo {n} copie e resterebbe lì.",
    note: "È una stima, non un'offerta. Considera solo le vendite Steam del gioco base. Le quote si applicano a ciò che Steam versa. Ipotizziamo che il 20% delle vendite vada in IVA e rimborsi e che Steam trattenga il 30% del resto.",
  },
  home: {
    card: {
      title: "L'accordo in breve",
      rows: [
        ["La nostra quota", "25%"],
        ["Dopo aver recuperato il doppio della spesa", "10%"],
        ["Su Steam", "Siamo il publisher"],
        ["La tua IP", "Resta tua"],
      ],
    },
    figures: {
      title: "Risultati finora",
      note: "Da campagne per clienti con dati pubblicati",
      views: "visualizzazioni",
      players: "nuovi giocatori in due campagne",
      campaigns: "campagne",
    },
    catalog: { label: "Campagna per cliente", yours: "Il tuo gioco", yoursBody: "Parlacene e ti risponderemo via email." },
    covers: {
      title: "Cosa copriamo",
      note: "A nostre spese",
      rows: [
        ["Creator YouTube e Twitch", "incluso"],
        ["Brief e gestione dei creator", "incluso"],
        ["Annunci a pagamento", "incluso"],
        ["Piano per demo, Next Fest e uscita", "incluso"],
        ["Campagne per DLC e sequel", "budget separato"],
        ["Sviluppo del gioco", "non incluso"],
      ],
    },
    founder: { title: "Con chi parlerai", more: "Chi è TrapPlan" },
    tools: { title: "Strumenti gratuiti per il tuo lancio", intro: "Aperti a tutti, senza registrazione.", guides: "Leggi le guide" },
  },
  fit: {
    title: "I giochi che cerchiamo",
    intro: "Sosteniamo pochi giochi alla volta. I candidati migliori sono così.",
    rows: [
      ["Uscita", "Tra 2 e 6 mesi"],
      ["Wishlist", "Da 3.000 a 15.000, con la pagina Steam attiva"],
      ["Genere", "Co-op, horror, simulazione, roguelike o qualsiasi altro che piaccia ai creator"],
      ["Team", "Piccolo e senza publisher"],
      ["Build", "Quasi pronta, con una demo o un posto al Next Fest"],
    ],
  },
  steps: {
    title: "Come funziona",
    items: [
      ["Mandaci la tua pagina Steam", "Aggiungi la data di uscita e le wishlist."],
      ["Guardiamo il tuo gioco", "Controlliamo pagina, genere e tempi, e ti rispondiamo via email."],
      ["Concordiamo i termini", "Un breve accordo fissa il budget, la nostra quota e il punto in cui scende al 10%."],
      ["Facciamo la campagna", "La paghiamo e la gestiamo noi. La nostra quota viene dalle vendite."],
    ],
  },
  track: {
    title: "Campagne che abbiamo fatto",
    intro: "Il modello a ricavi condivisi per noi è nuovo. Le campagne con i creator no. Queste vengono da lavori precedenti per i clienti.",
  },
  faq: {
    title: "Cosa chiedono gli studi",
    items: [
      ["Siete un publisher?", "Su Steam risultiamo come publisher, ma non paghiamo anticipi per lo sviluppo e non prendiamo la tua IP. Paghiamo il marketing, lo gestiamo e condividiamo i ricavi."],
      ["E se il gioco non vende?", "Perdiamo i nostri soldi. Siamo pagati solo dalle vendite, quindi non ci devi il budget di marketing."],
      ["Quando scende la quota al 10%?", "Quando abbiamo recuperato il doppio della spesa. Per una campagna da 7.000 $ sono 14.000 $."],
    ],
    payQ: "Posso semplicemente pagare una campagna?",
    payA: "Sì, su {trapster}, un marketplace di creator nostro partner. Paghi le visualizzazioni verificate e tieni tutti i ricavi.",
  },
  form: {
    title: "Mandaci il tuo gioco",
    intro: "La pagina Steam ci dice quasi tutto quello che serve.",
    steam: "Pagina Steam",
    steamHint: "Incolla un link che inizi con https://store.steampowered.com/app/",
    name: "Il tuo nome",
    studio: "Studio",
    email: "Email",
    release: "Uscita prevista",
    wishlists: "Wishlist attuali",
    notes: "Altro (demo, festival, video dei creator)",
    send: "Invia il gioco",
    sending: "Invio…",
    success: "Ricevuto. Guarderemo la tua pagina Steam e ti risponderemo via email.",
    error: "Invio non riuscito. Riprova o scrivi a pb@trapplan.com.",
  },
  terms: {
    link: "Leggi i termini in parole semplici",
    title: "I termini in parole semplici",
    intro: "Questo è ciò che mettiamo nell'accordo. Ogni accordo si firma a parte, e conta la versione firmata.",
    rows: [
      ["Cosa paghiamo", "Creator, annunci e altro marketing di lancio, di solito 7.000–8.000 $ per gioco. Approvi budget e piano prima di firmare."],
      ["Modifiche al piano", "Non superiamo il budget e non aggiungiamo canali senza il tuo ok scritto."],
      ["La nostra quota", "Il 25% di ciò che gli store versano finché non recuperiamo il doppio della spesa. Poi il 10%, finché il gioco vende."],
      ["Cosa copre", "Il gioco su tutti gli store e le piattaforme, console comprese, più i DLC. I sequel contano solo se li promuoviamo noi. Ogni campagna per un DLC o un sequel ha un piano e un budget propri."],
      ["Se promuoviamo un DLC o un sequel", "Per quell'uscita la quota riparte dal 25%, finché non recuperiamo il doppio di quanto speso per promuoverla. Poi il 10%, finché vende. Un DLC che non promuoviamo ha la stessa quota del gioco."],
      ["Publisher su Steam", "Indichi TrapPlan come publisher nella pagina Steam del gioco. Non puoi rimuoverci finché vale la nostra quota."],
      ["Rendiconti", "Vedi ogni fattura. Tu ci mandi ogni mese i report delle vendite di Steam e degli altri store, e da lì calcoliamo la quota."],
      ["Se l'uscita slitta", "Mettiamo in pausa la spesa e concordiamo un nuovo piano. La quota non cambia."],
      ["Se il gioco non vende", "Non ci devi il budget di marketing."],
      ["Se cancelli il gioco o firmi con un altro publisher prima dell'uscita", "Ci restituisci quello che abbiamo già speso."],
      ["La tua IP", "Resta tua. Ci serve solo il permesso di usare trailer, screenshot e key art nella campagna."],
    ],
  },
  blogPicks: "Esci nei prossimi sei mesi? Inizia da qui.",
  about: {
    founder: { body: "Prima di creare TrapPlan, Pavel ha lavorato nei media gaming, negli esport e nell'ad tech. Ha gestito campagne con creator per Wargaming, Gaijin, Burger King e Adidas." },
    title: "Sosteniamo piccoli team con buoni giochi",
    body: [
      "TrapPlan è nata come team di marketing con i creator per i videogiochi. Abbiamo gestito campagne YouTube e Twitch per titoli Wargaming e Gaijin, tra cui War Thunder, World of Tanks ed Enlisted.",
      "Continuavamo a vedere buoni giochi di piccoli team senza budget di marketing. Una campagna a prezzo fisso non li aiuta, perché i soldi servono prima.",
      "Per questo paghiamo noi la campagna e guadagniamo dalle vendite. Se il gioco va male, va male anche a noi.",
    ],
  },
  footer: "Finanziamo e gestiamo il marketing di lancio di piccoli giochi Steam in cambio di una quota dei ricavi.",
};

export default it;

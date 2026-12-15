import type { PartnerCopy } from "./en";

const de: PartnerCopy = {
  meta: {
    title: "TrapPlan | Launch-Marketing gegen Umsatzbeteiligung",
    description:
      "Wir bezahlen das Launch-Marketing für dein Spiel und steuern die Creator-Kampagne. Du behältst deine IP. Unser Anteil am Umsatz sinkt auf 10 %, sobald wir das Doppelte unseres Einsatzes zurückhaben.",
  },
  nav: { deal: "Der Deal", fit: "Was wir suchen" },
  hero: {
    line1: "Wir zahlen das Marketing.",
    line2: "Das Spiel bleibt deins.",
    lede: "TrapPlan finanziert und steuert Launch-Kampagnen für kleine Steam-Spiele. Wir nehmen 25 % von dem, was Stores für das Spiel, seine DLCs und von uns beworbene Nachfolger auszahlen, bis wir das Doppelte unseres Einsatzes zurückhaben. Danach 10 %, solange sich das Spiel verkauft.",
    secondary: "Eigene Zahlen testen",
  },
  deal: {
    ourShare: "Unser Anteil",
    youKeep: "Du behältst",
    copiesSold: "verkaufte Kopien",
    title: "Was würde dein Spiel einbringen?",
    price: "Preis des Spiels",
    copies: "Verkaufte Kopien",
    spend: "Unser Einsatz",
    studioTotal: "Du bekommst",
    partnerTotal: "Wir bekommen",
    drops: "Unser Anteil sinkt nach {n} Kopien auf 10 % und bleibt dort.",
    stays: "Unser Anteil würde nach {n} Kopien auf 10 % sinken und dort bleiben.",
    note: "Eine Schätzung, kein Angebot. Sie umfasst nur die Steam-Verkäufe des Hauptspiels. Die Anteile gelten für das, was Steam auszahlt. Wir nehmen an, dass 20 % der Verkäufe auf Mehrwertsteuer und Erstattungen entfallen und Steam 30 % vom Rest behält.",
  },
  home: {
    card: {
      title: "Der Deal in Kürze",
      rows: [
        ["Unser Anteil", "25 %"],
        ["Sobald wir das Doppelte zurückhaben", "10 %"],
        ["Auf Steam", "Wir sind der Publisher"],
        ["Deine IP", "Bleibt bei dir"],
      ],
    },
    figures: {
      title: "Bisherige Ergebnisse",
      note: "Aus Kundenkampagnen mit veröffentlichten Zahlen",
      views: "Aufrufe",
      players: "neue Spieler in zwei Kampagnen",
      campaigns: "Kampagnen",
    },
    catalog: { label: "Kundenkampagne", yours: "Dein Spiel", yoursBody: "Erzähl uns davon, wir antworten per E-Mail." },
    covers: {
      title: "Was wir übernehmen",
      note: "Auf unsere Kosten",
      rows: [
        ["YouTube- und Twitch-Creator", "inklusive"],
        ["Briefings und Creator-Betreuung", "inklusive"],
        ["Bezahlte Werbung", "inklusive"],
        ["Plan für Demo, Next Fest und Release", "inklusive"],
        ["Kampagnen für DLCs und Nachfolger", "eigenes Budget"],
        ["Spieleentwicklung", "nicht enthalten"],
      ],
    },
    founder: { title: "Mit wem du sprichst", more: "Über TrapPlan" },
    tools: { title: "Kostenlose Tools für deinen Launch", intro: "Für alle offen, ohne Anmeldung.", guides: "Zu den Guides" },
  },
  fit: {
    title: "Spiele, die wir suchen",
    intro: "Wir unterstützen nur wenige Spiele gleichzeitig. Ideal sieht es so aus.",
    rows: [
      ["Release", "In 2 bis 6 Monaten"],
      ["Wishlists", "3.000 bis 15.000, mit aktiver Steam-Seite"],
      ["Genre", "Koop, Horror, Simulation, Roguelike oder alles andere, was Creator gern spielen"],
      ["Team", "Klein und ohne Publisher"],
      ["Build", "Fast fertig, mit Demo oder Platz beim Next Fest"],
    ],
  },
  steps: {
    title: "So läuft es ab",
    items: [
      ["Schick uns deine Steam-Seite", "Dazu Release-Termin und Wishlist-Zahl."],
      ["Wir sehen uns dein Spiel an", "Wir prüfen Seite, Genre und Zeitplan und antworten per E-Mail."],
      ["Wir vereinbaren die Bedingungen", "Ein kurzer Vertrag regelt Budget, Anteil und den Punkt, ab dem er auf 10 % sinkt."],
      ["Wir machen die Kampagne", "Wir bezahlen und steuern sie. Unser Anteil kommt aus den Verkäufen."],
    ],
  },
  track: {
    title: "Unsere Kampagnen",
    intro: "Das Umsatzmodell ist neu für uns. Creator-Kampagnen sind es nicht. Diese stammen aus früheren Kundenprojekten.",
  },
  faq: {
    title: "Was Studios fragen",
    items: [
      ["Seid ihr ein Publisher?", "Wir stehen auf Steam als Publisher, zahlen aber keine Entwicklungsvorschüsse und nehmen deine IP nicht. Wir bezahlen das Marketing, steuern es und teilen den Umsatz."],
      ["Was, wenn sich das Spiel nicht verkauft?", "Dann verlieren wir unser Geld. Wir verdienen nur an Verkäufen, das Marketingbudget schuldest du uns also nicht."],
      ["Wann sinkt der Anteil auf 10 %?", "Sobald wir das Doppelte unseres Einsatzes zurückhaben. Bei einer Kampagne für 7.000 $ sind das 14.000 $."],
    ],
    payQ: "Kann ich eine Kampagne einfach bezahlen?",
    payA: "Ja, auf {trapster}, dem Creator-Marktplatz unseres Partners. Du zahlst für verifizierte Aufrufe und behältst deinen ganzen Umsatz.",
  },
  form: {
    title: "Schick uns dein Spiel",
    intro: "Deine Steam-Seite verrät uns fast alles, was wir brauchen.",
    steam: "Steam-Seite",
    steamHint: "Füge einen Link ein, der mit https://store.steampowered.com/app/ beginnt",
    name: "Dein Name",
    studio: "Studio",
    email: "E-Mail",
    release: "Geplanter Release",
    wishlists: "Wishlists aktuell",
    notes: "Sonst noch etwas (Demo, Festivals, Creator-Videos)",
    send: "Spiel einreichen",
    sending: "Wird gesendet…",
    success: "Angekommen. Wir sehen uns deine Steam-Seite an und antworten per E-Mail.",
    error: "Das Senden hat nicht geklappt. Versuch es noch einmal oder schreib an pb@trapplan.com.",
  },
  terms: {
    link: "Die Bedingungen in klaren Worten",
    title: "Die Bedingungen in klaren Worten",
    intro: "Das steht bei uns im Vertrag. Jeder Deal wird einzeln unterschrieben, und es gilt die unterschriebene Fassung.",
    rows: [
      ["Was wir bezahlen", "Creator, Werbung und anderes Launch-Marketing, meist 7.000–8.000 $ pro Spiel. Du gibst Budget und Plan frei, bevor du unterschreibst."],
      ["Änderungen am Plan", "Wir überziehen das Budget nicht und nehmen keinen Kanal dazu ohne dein schriftliches Okay."],
      ["Unser Anteil", "25 % von dem, was die Stores auszahlen, bis wir das Doppelte unseres Einsatzes zurückhaben. Danach 10 %, solange sich das Spiel verkauft."],
      ["Was er umfasst", "Das Spiel in allen Stores und auf allen Plattformen, auch Konsolen, dazu seine DLCs. Nachfolger zählen nur, wenn wir sie bewerben. Jede Kampagne für einen DLC oder Nachfolger bekommt einen eigenen Plan und ein eigenes Budget."],
      ["Wenn wir einen DLC oder Nachfolger bewerben", "Für diesen Titel beginnt der Anteil wieder bei 25 %, bis wir das Doppelte unseres Einsatzes dafür zurückhaben. Danach 10 %, solange er sich verkauft. Für einen DLC, den wir nicht bewerben, gilt derselbe Anteil wie für das Spiel."],
      ["Publisher auf Steam", "Du trägst TrapPlan auf der Steam-Seite des Spiels als Publisher ein. Solange unser Anteil gilt, darfst du uns nicht entfernen."],
      ["Abrechnung", "Du siehst jede Rechnung. Du schickst uns jeden Monat die Verkaufsberichte von Steam und allen anderen Stores, und danach berechnen wir den Anteil."],
      ["Wenn sich der Release verschiebt", "Wir pausieren die Ausgaben und vereinbaren einen neuen Plan. Der Anteil bleibt gleich."],
      ["Wenn sich das Spiel nicht verkauft", "Du schuldest uns das Marketingbudget nicht."],
      ["Wenn du das Spiel vor dem Release einstellst oder bei einem anderen Publisher unterschreibst", "Du zahlst zurück, was wir schon ausgegeben haben."],
      ["Deine IP", "Sie bleibt bei dir. Wir brauchen nur die Erlaubnis, Trailer, Screenshots und Key Art in der Kampagne zu nutzen."],
    ],
  },
  blogPicks: "Release in den nächsten sechs Monaten? Fang hier an.",
  about: {
    founder: { body: "Vor TrapPlan arbeitete Pavel in Gaming-Medien, E-Sport und Ad-Tech. Seitdem kamen Creator-Kampagnen für Wargaming, Gaijin, Burger King und Adidas dazu." },
    title: "Wir unterstützen kleine Teams mit guten Spielen",
    body: [
      "TrapPlan begann als Creator-Marketing-Team für Spiele. Wir haben YouTube- und Twitch-Kampagnen für Titel von Wargaming und Gaijin umgesetzt, darunter War Thunder, World of Tanks und Enlisted.",
      "Wir sahen immer wieder gute Spiele von kleinen Teams ohne Marketingbudget. Eine Kampagne zum Festpreis hilft ihnen nicht, weil das Geld zuerst da sein muss.",
      "Deshalb bezahlen wir die Kampagne selbst und verdienen an den Verkäufen. Läuft das Spiel schlecht, gilt das auch für uns.",
    ],
  },
  footer: "Wir finanzieren und steuern das Launch-Marketing kleiner Steam-Spiele gegen einen Anteil am Umsatz.",
};

export default de;

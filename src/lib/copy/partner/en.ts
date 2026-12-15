const en = {
  meta: {
    title: "TrapPlan | Launch marketing for a share of Steam revenue",
    description:
      "We pay for your game's launch marketing and run the creator campaign. You keep your IP. We take a share of Steam revenue that drops to 10% once we've earned back twice our spend.",
  },
  nav: { deal: "The deal", fit: "What we look for" },
  hero: {
    line1: "We pay for the marketing.",
    line2: "You keep the game.",
    lede: "TrapPlan funds and runs launch campaigns for small Steam games. We take 15–30% of Steam revenue until we've earned back twice what we spent. After that, 10%.",
    secondary: "Try your numbers",
  },
  deal: {
    ourShare: "Our share",
    youKeep: "You keep",
    copiesSold: "copies sold",
    title: "What would your game earn?",
    price: "Game price",
    copies: "Copies sold",
    spend: "What we spend",
    share: "Our starting share",
    studioTotal: "You receive",
    partnerTotal: "We receive",
    drops: "Our share drops to 10% after {n} copies.",
    stays: "Our share would drop to 10% after {n} copies.",
    note: "An estimate, not an offer. Shares apply to what Steam pays out. We assume 20% of sales go to VAT and refunds, and Steam takes 30% of the rest.",
  },
  sides: {
    title: "Who brings what",
    us: "We bring",
    usItems: [
      ["The budget", "Usually $7,000–8,000 per game, all of it spent on marketing."],
      ["The creators", "We choose, brief and manage YouTube and Twitch creators who already play your genre."],
      ["The launch plan", "One schedule for your demo, Next Fest, creator videos and release day."],
    ],
    you: "You bring",
    youItems: [
      ["A nearly finished game", "We don't fund development, so the build has to be close."],
      ["A live Steam page", "That's where the campaign sends people."],
      ["A share of sales", "It comes out of Steam revenue. Your IP stays with you."],
    ],
  },
  fit: {
    title: "Games we look for",
    intro: "We back a few games at a time. The best candidates look like this.",
    rows: [
      ["Release", "2 to 6 months away"],
      ["Wishlists", "3,000 to 15,000, on a live Steam page"],
      ["Genre", "Co-op, horror, simulation, roguelike, or anything else creators love to play"],
      ["Creator demand", "At least five creators have asked for it. We check this ourselves."],
      ["Team", "Small, with no publisher"],
      ["Build", "Almost done, with a demo or a Next Fest slot"],
    ],
  },
  steps: {
    title: "How it works",
    items: [
      ["Send us your Steam page", "Add a release date and your wishlist count."],
      ["We check creator demand", "We look at whether creators are already asking for your game."],
      ["We agree the terms", "A short agreement sets the budget, our share and the point where it drops to 10%."],
      ["We run the campaign", "We pay for it and manage it. Our share comes out of sales."],
    ],
  },
  track: {
    title: "Campaigns we've run",
    intro: "The revenue-share model is new for us. Creator campaigns aren't. These are from our earlier client work.",
    views: "views",
    creators: "creators",
    players: "new players",
    streams: "streams",
  },
  faq: {
    title: "Questions studios ask",
    items: [
      ["Are you a publisher?", "Not in the usual sense. We don't pay development advances and we don't take your IP. We pay for marketing, run it, and share the revenue."],
      ["What if the game doesn't sell?", "Then we lose our money. We're paid only from sales, so you don't owe us the marketing budget."],
      ["What decides the share?", "Mostly how much we spend and how ready the game is. We agree the number before anything starts."],
    ],
  },
  form: {
    title: "Send us your game",
    intro: "Your Steam page tells us most of what we need.",
    steam: "Steam page",
    steamHint: "Paste a link that starts with https://store.steampowered.com/app/",
    name: "Your name",
    studio: "Studio",
    email: "Email",
    release: "Planned release",
    wishlists: "Wishlists today",
    notes: "Anything else (demo link, festivals, creator coverage)",
    send: "Send your game",
    sending: "Sending…",
    success: "Got it. We'll look at your Steam page and reply by email.",
    error: "That didn't send. Try again, or email hello@trapplan.com.",
  },
  about: {
    title: "We back the games creators want to play",
    body: [
      "TrapPlan started as a creator marketing team for games. We've run YouTube and Twitch campaigns for Wargaming and Gaijin titles, including War Thunder, World of Tanks and Enlisted.",
      "That work shows us which games creators ask for, often before the rest of the market notices. Many come from small teams with a good game and no marketing budget.",
      "So we pay for the campaign ourselves and earn from sales. If the game does badly, so do we.",
    ],
  },
  footer: "We fund and run launch marketing for small Steam games, for a share of revenue.",
};

export type PartnerCopy = typeof en;
export default en;

import type { PartnerCopy } from "./en";

const fr: PartnerCopy = {
  meta: {
    title: "TrapPlan | Marketing de lancement contre une part des revenus Steam",
    description:
      "Nous payons le marketing de lancement de votre jeu et gérons la campagne avec les créateurs. Vous gardez votre IP. Notre part des revenus Steam est limitée : elle s'arrête quand nous avons gagné cinq fois notre mise.",
  },
  nav: { deal: "L'accord", fit: "Ce que nous cherchons" },
  hero: {
    line1: "Nous payons le marketing.",
    line2: "Le jeu reste à vous.",
    lede: "TrapPlan finance et gère les campagnes de lancement de petits jeux Steam. Nous prenons 15 à 30 % des revenus Steam jusqu'à récupérer le double de notre mise. Ensuite 10 %, jusqu'à atteindre cinq fois la mise. Après, nous ne prenons plus rien.",
    secondary: "Tester vos chiffres",
  },
  deal: {
    ourShare: "Notre part",
    youKeep: "Vous gardez",
    copiesSold: "copies vendues",
    title: "Combien rapporterait votre jeu ?",
    price: "Prix du jeu",
    copies: "Copies vendues",
    spend: "Notre mise",
    share: "Notre part de départ",
    studioTotal: "Vous recevez",
    partnerTotal: "Nous recevons",
    drops: "Notre part passe à 10 % après {n} copies et s'arrête après {m}.",
    stays: "Notre part passerait à 10 % après {n} copies et s'arrêterait après {m}.",
    note: "Une estimation, pas une offre. Les parts s'appliquent à ce que Steam verse. Nous supposons que 20 % des ventes partent en TVA et remboursements, et que Steam prélève 30 % du reste.",
  },
  sides: {
    title: "Qui apporte quoi",
    us: "Nous apportons",
    usItems: [
      ["Le budget", "En général 7 000 à 8 000 $ par jeu, entièrement dépensés en marketing."],
      ["Les créateurs", "Nous choisissons, briefons et gérons des créateurs YouTube et Twitch qui jouent déjà à votre genre."],
      ["Le plan de lancement", "Un seul calendrier pour la démo, le Next Fest, les vidéos et le jour de sortie."],
    ],
    you: "Vous apportez",
    youItems: [
      ["Un jeu presque fini", "Nous ne finançons pas le développement, le build doit donc être bien avancé."],
      ["Une page Steam en ligne", "C'est là que la campagne envoie les joueurs."],
      ["Une part des ventes", "Elle vient des revenus Steam. Votre IP reste à vous."],
    ],
  },
  fit: {
    title: "Les jeux que nous cherchons",
    intro: "Nous soutenons peu de jeux à la fois. Voici le profil idéal.",
    rows: [
      ["Sortie", "Dans 2 à 6 mois"],
      ["Wishlists", "3 000 à 15 000, avec une page Steam en ligne"],
      ["Genre", "Coop, horreur, simulation, roguelike ou tout autre genre que les créateurs adorent"],
      ["Équipe", "Petite, sans éditeur"],
      ["Build", "Presque terminé, avec une démo ou une place au Next Fest"],
    ],
  },
  steps: {
    title: "Comment ça marche",
    items: [
      ["Envoyez votre page Steam", "Ajoutez la date de sortie et vos wishlists."],
      ["Nous regardons votre jeu", "Nous vérifions la page, le genre et le calendrier, puis nous répondons par e-mail."],
      ["Nous fixons les conditions", "Un accord court précise le budget, notre part et le moment où elle s'arrête."],
      ["Nous menons la campagne", "Nous la payons et la gérons. Notre part vient des ventes."],
    ],
  },
  track: {
    title: "Nos campagnes",
    intro: "Le partage de revenus est nouveau pour nous. Les campagnes avec des créateurs, non. Celles-ci viennent de missions précédentes pour des clients.",
    views: "vues",
    creators: "créateurs",
    players: "nouveaux joueurs",
    streams: "streams",
  },
  faq: {
    title: "Les questions des studios",
    items: [
      ["Êtes-vous un éditeur ?", "Pas au sens habituel. Nous ne versons pas d'avance de développement et ne prenons pas votre IP. Nous payons le marketing, le gérons et partageons les revenus."],
      ["Et si le jeu ne se vend pas ?", "Nous perdons notre argent. Nous sommes payés uniquement sur les ventes, vous ne nous devez donc pas le budget marketing."],
      ["De quoi dépend la part ?", "Surtout de notre mise et de l'avancement du jeu. Nous fixons le chiffre avant de commencer."],
    ],
    payQ: "Puis-je simplement payer une campagne ?",
    payA: "Oui, sur {trapster}, une place de marché de créateurs partenaire. Vous payez les vues vérifiées et gardez tous vos revenus.",
  },
  form: {
    title: "Envoyez-nous votre jeu",
    intro: "Votre page Steam nous dit presque tout.",
    steam: "Page Steam",
    steamHint: "Collez un lien qui commence par https://store.steampowered.com/app/",
    name: "Votre nom",
    studio: "Studio",
    email: "E-mail",
    release: "Sortie prévue",
    wishlists: "Wishlists actuelles",
    notes: "Autre chose (démo, festivals, vidéos de créateurs)",
    send: "Envoyer le jeu",
    sending: "Envoi…",
    success: "Bien reçu. Nous regarderons votre page Steam et répondrons par e-mail.",
    error: "L'envoi a échoué. Réessayez ou écrivez à pb@trapplan.com.",
  },
  terms: {
    link: "Lire les conditions en clair",
    title: "Les conditions en clair",
    intro: "Voici ce que nous mettons dans l'accord. Chaque accord est signé séparément, et seule la version signée fait foi.",
    rows: [
      ["Ce que nous payons", "Créateurs, publicité et autre marketing de lancement, en général 7 000 à 8 000 $ par jeu. Vous validez le budget et le plan avant de signer."],
      ["Changements de plan", "Nous ne dépassons pas le budget et n'ajoutons pas de canal sans votre accord écrit."],
      ["Notre part", "15 à 30 % de ce que Steam verse jusqu'à récupérer le double de notre mise. Puis 10 % jusqu'à atteindre cinq fois la mise. Ensuite, elle s'arrête."],
      ["Ce qu'elle couvre", "Le jeu de base sur Steam. DLC, suites, consoles et autres boutiques restent entièrement à vous."],
      ["Suivi", "Vous voyez chaque facture. Vous nous envoyez le rapport mensuel des ventes Steam, qui sert à calculer notre part."],
      ["Si la sortie est repoussée", "Nous suspendons les dépenses et convenons d'un nouveau plan. La part ne change pas."],
      ["Si le jeu ne se vend pas", "Vous ne nous devez pas le budget marketing."],
      ["Si vous annulez le jeu ou signez avec un éditeur avant la sortie", "Vous remboursez ce que nous avons déjà dépensé."],
      ["Votre IP", "Elle reste à vous. Il nous faut seulement l'autorisation d'utiliser la bande-annonce, les captures et le key art pour la campagne."],
    ],
  },
  blogPicks: "Vous sortez dans les six prochains mois ? Commencez ici.",
  about: {
    founder: { body: "Avant de créer TrapPlan, Pavel a travaillé dans les médias gaming, l'esport et l'ad tech, et a mené des campagnes avec des créateurs pour Wargaming, Gaijin, Burger King et Adidas." },
    title: "Nous soutenons les petites équipes avec de bons jeux",
    body: [
      "TrapPlan a commencé comme une équipe de marketing avec des créateurs pour le jeu vidéo. Nous avons mené des campagnes YouTube et Twitch pour des titres Wargaming et Gaijin, dont War Thunder, World of Tanks et Enlisted.",
      "Nous voyions sans cesse de bons jeux de petites équipes sans budget marketing. Une campagne à prix fixe ne les aide pas, car il faut payer d'abord.",
      "Nous payons donc la campagne et gagnons sur les ventes. Si le jeu marche mal, nous aussi.",
    ],
  },
  footer: "Nous finançons et gérons le marketing de lancement de petits jeux Steam contre une part des revenus.",
};

export default fr;

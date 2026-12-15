import { GAME_ART } from "@/lib/data/gameArt";

export interface Campaign {
  slug: string;
  game: string;
  client: string;
  cover: string;
  views: number;
}

/** Client campaigns with published view counts. Figures match lib/data/cases.ts. */
export const CAMPAIGNS: Campaign[] = [
  { slug: "youtube-ad-campaigns-for-warthunder-in-europe", game: "War Thunder", client: "Gaijin", cover: GAME_ART.warthunder.landscape, views: 4109000 },
  { slug: "twitch-ad-campaigns-for-enlisted", game: "Enlisted", client: "Gaijin", cover: GAME_ART.enlisted.landscape, views: 1183000 },
  { slug: "performance-based-campaigns-for-warthunder", game: "War Thunder, Twitch", client: "Gaijin", cover: "/games/warthunder.jpg", views: 788000 },
  { slug: "youtube-ad-campaigns-for-world-of-tanks-in-usa", game: "World of Tanks", client: "Wargaming", cover: GAME_ART.wot.landscape, views: 657000 },
  { slug: "dedicated-ad-campaign-for-the-czech-audience", game: "World of Warships", client: "Wargaming", cover: GAME_ART.warships.landscape, views: 312000 },
  { slug: "twitch-ad-campaigns-for-crossout", game: "Crossout", client: "Gaijin", cover: GAME_ART.crossout.landscape, views: 183000 },
];

/** World of Warships 320, Crossout 951. The other cases don't report new players. */
export const NEW_PLAYERS = 320 + 951;

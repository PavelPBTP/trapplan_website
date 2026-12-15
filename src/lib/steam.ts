export interface SteamGame {
  name: string;
  developers: string[];
  publishers: string[];
  genres: string[];
  comingSoon: boolean;
  releaseDate: string;
}

type RawGame = {
  name?: unknown;
  developers?: unknown;
  publishers?: unknown;
  genres?: unknown;
  release_date?: { coming_soon?: unknown; date?: unknown };
};

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((x): x is string => typeof x === "string") : [];

export function parseAppId(steamUrl: string): string | null {
  return steamUrl.match(/^https:\/\/store\.steampowered\.com\/app\/(\d{1,10})(?:[/?#]|$)/)?.[1] ?? null;
}

/** Raw store data for an app, or null when Steam doesn't know it. Throws when Steam is unreachable. */
export async function fetchSteamApp(appId: string, signal?: AbortSignal): Promise<unknown | null> {
  const res = await fetch(`https://store.steampowered.com/api/appdetails?appids=${appId}&l=english`, {
    headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" },
    next: { revalidate: 3600 },
    signal,
  });
  if (!res.ok) throw new Error(`Steam API error: ${res.status}`);
  const json = (await res.json()) as Record<string, { success?: boolean; data?: unknown } | undefined> | null;
  const entry = json?.[appId];
  return entry?.success && entry.data ? entry.data : null;
}

export function toSteamGame(data: unknown): SteamGame {
  const raw = (data ?? {}) as RawGame;
  const genres = Array.isArray(raw.genres) ? raw.genres.map((g: { description?: unknown }) => g?.description) : [];
  return {
    name: typeof raw.name === "string" ? raw.name : "Unknown",
    developers: strings(raw.developers),
    publishers: strings(raw.publishers),
    genres: strings(genres),
    comingSoon: raw.release_date?.coming_soon === true,
    releaseDate: typeof raw.release_date?.date === "string" ? raw.release_date.date : "",
  };
}

const MONTH_MS = 30.44 * 24 * 60 * 60 * 1000;

/**
 * Checks a submission against the criteria on the home page.
 * Each line starts with ✅ (fits), ⚠️ (doesn't) or ❔ (can't tell).
 */
export function assessGame(game: SteamGame, wishlists: string, now: Date): string[] {
  const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
  const outside = game.publishers.filter((p) => !game.developers.some((d) => same(d, p)));

  const release = (() => {
    if (!game.comingSoon) return `⚠️ Already released (${game.releaseDate || "no date"})`;
    // Steam also returns "Q3 2026", "2027" or "Coming soon", which aren't exact enough to judge.
    const exact = /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b.*\d{4}/i.test(game.releaseDate);
    const time = exact ? Date.parse(game.releaseDate) : NaN;
    if (Number.isNaN(time)) return `❔ Release: ${game.releaseDate || "no date"}`;
    const months = (time - now.getTime()) / MONTH_MS;
    return `${months >= 2 && months <= 6 ? "✅" : "⚠️"} Release: ${game.releaseDate} (${months.toFixed(1)} months)`;
  })();

  const count = parseWishlists(wishlists);
  const wishlistLine =
    count === null
      ? `❔ Wishlists: ${wishlists || "not given"}`
      : `${count >= 3000 && count <= 15000 ? "✅" : "⚠️"} Wishlists: ${count.toLocaleString("en-US")}`;

  return [
    release,
    wishlistLine,
    outside.length ? `⚠️ Publisher: ${outside.join(", ")}` : "✅ No outside publisher",
  ];
}

/** Reads "8,500", "8 500", "8.5k" or "8500". Returns null when there isn't one clear number. */
export function parseWishlists(text: string): number | null {
  const t = text.trim().toLowerCase();
  const short = t.match(/^~?(\d+(?:[.,]\d+)?)\s*k$/);
  if (short) return Math.round(Number(short[1].replace(",", ".")) * 1000);
  return /^~?\d{1,3}(?:[ ,. ]\d{3})+$|^~?\d+$/.test(t) ? Number(t.replace(/\D/g, "")) : null;
}

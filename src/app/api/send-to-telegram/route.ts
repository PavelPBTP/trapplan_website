import { NextResponse } from "next/server";
import { assessGame, fetchSteamApp, parseAppId, toSteamGame } from "@/lib/steam";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

// Best-effort, per-instance rate limit. On serverless (Vercel) this is reset on
// cold start and is not shared across function instances — it deters casual abuse
// but is not a hard guarantee. For durable limiting, back this with KV/Upstash or
// rely on Vercel's edge rate limiting.
type RateLimitEntry = { readonly count: number; readonly resetAt: number };
const rateLimitMap = new Map<string, RateLimitEntry>();

setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap) {
    if (entry.resetAt <= now) rateLimitMap.delete(ip);
  }
}, WINDOW_MS);

// Telegram HTML parse_mode requires escaping these in user-supplied text,
// otherwise messages containing <, > or & are rejected with a 400.
function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS) return true;
  rateLimitMap.set(ip, { ...entry, count: entry.count + 1 });
  return false;
}

/** Steam facts and fit checks for a submitted game. A failed lookup never blocks the lead. */
async function describeGame(steamUrl: string, wishlists: string, requestId: string): Promise<string[]> {
  const appId = parseAppId(steamUrl);
  if (!appId) return [];
  try {
    const data = await fetchSteamApp(appId, AbortSignal.timeout(4000));
    if (!data) return ["❔ Steam has no public data for this game"];
    const game = toSteamGame(data);
    return [`${game.name} (${game.genres.join(", ") || "no genres"})`, ...assessGame(game, wishlists, new Date())];
  } catch (error) {
    console.error("Steam lookup failed", { requestId, appId, error });
    return ["❔ Steam lookup failed, check the page by hand"];
  }
}

export async function POST(request: Request) {
  const requestId =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many requests", requestId },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const { name, company, email, source, budget, message: leadMessage, steamUrl, wishlists, release } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required", requestId },
        { status: 400 }
      );
    }

    // Server-side validation: client checks can be bypassed.
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const within = (v: unknown, max: number) =>
      v === undefined || v === null || (typeof v === "string" && v.length <= max);
    const valid =
      typeof name === "string" && name.trim().length > 0 && name.length <= 120 &&
      typeof email === "string" && emailRe.test(email) && email.length <= 200 &&
      within(company, 200) && within(source, 300) && within(budget, 80) && within(leadMessage, 3000) &&
      within(wishlists, 40) && within(release, 80) && within(steamUrl, 300) &&
      (!steamUrl || parseAppId(steamUrl) !== null);
    if (!valid) {
      return NextResponse.json({ error: "Invalid input", requestId }, { status: 400 });
    }

    const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      console.error("Telegram credentials not configured", {
        requestId,
        hasToken: Boolean(TELEGRAM_BOT_TOKEN),
        hasChatId: Boolean(TELEGRAM_CHAT_ID),
      });
      return NextResponse.json(
        { error: "Telegram not configured", requestId },
        { status: 500 }
      );
    }

    const gameLines = steamUrl ? await describeGame(steamUrl, wishlists ?? "", requestId) : [];
    const receivedAt = new Date().toISOString();
    const optionalLines = [
      steamUrl ? `🕹 <b>Steam:</b> ${escapeHtml(steamUrl)}` : null,
      release ? `📅 <b>Release (from form):</b> ${escapeHtml(release)}` : null,
      wishlists && gameLines.length === 1 ? `⭐ <b>Wishlists:</b> ${escapeHtml(wishlists)}` : null,
      ...gameLines.map(escapeHtml),
      budget ? `💰 <b>Budget:</b> ${escapeHtml(budget)}` : null,
      leadMessage ? `📝 <b>Message:</b> ${escapeHtml(leadMessage)}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    const message = `
🎮 <b>New Lead from TrapPlan</b>

👤 <b>Name:</b> ${escapeHtml(name)}
🏢 <b>Company:</b> ${company ? escapeHtml(company) : "Not provided"}
📧 <b>Email:</b> ${escapeHtml(email)}
📍 <b>Source:</b> ${source ? escapeHtml(source) : "Website"}${optionalLines ? `\n${optionalLines}` : ""}

<i>Received at ${receivedAt}</i>
    `.trim();

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    const response = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "HTML",
      }),
    });

    if (!response.ok) {
      let errorData: unknown = null;
      try {
        errorData = await response.json();
      } catch {
        errorData = null;
      }

      console.error("Telegram API error", {
        requestId,
        status: response.status,
        errorData,
      });

      // Telegram's error description is logged server-side only — never returned
      // to the client, to avoid leaking provider/configuration details.
      return NextResponse.json(
        { error: "Failed to send to Telegram", requestId },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, requestId });
  } catch (error) {
    console.error("Error sending to Telegram", { requestId, error });
    return NextResponse.json(
      { error: "Internal server error", requestId },
      { status: 500 }
    );
  }
}

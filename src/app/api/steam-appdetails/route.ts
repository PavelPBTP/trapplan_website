import { NextResponse } from "next/server";
import { fetchSteamApp } from "@/lib/steam";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const appid = url.searchParams.get("appid")?.trim();

  if (!appid || !/^\d{1,10}$/.test(appid)) {
    return NextResponse.json({ error: "Invalid appid" }, { status: 400 });
  }

  try {
    const data = await fetchSteamApp(appid);
    if (!data) {
      return NextResponse.json({ error: "Game not found" }, { status: 404 });
    }

    return NextResponse.json(
      { data },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch (error) {
    console.error("Steam lookup failed", { appid, error });
    return NextResponse.json({ error: "Steam is unavailable" }, { status: 502 });
  }
}

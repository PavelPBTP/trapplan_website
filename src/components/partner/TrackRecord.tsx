import Image from "next/image";
import Link from "next/link";
import { t } from "@/lib/copy";
import type { PartnerCopy } from "@/lib/copy/partner";
import { GAME_ART } from "@/lib/data/gameArt";
import { withLocale, type Locale } from "@/lib/i18n.shared";

type Unit = "views" | "creators" | "players" | "streams";

/** Figures come from the matching case studies in lib/data/cases.ts. */
const CAMPAIGNS: { slug: string; name: string; cover: string; stats: [number, Unit][] }[] = [
  {
    slug: "youtube-ad-campaigns-for-warthunder-in-europe",
    name: "War Thunder",
    cover: GAME_ART.warthunder.landscape,
    stats: [[4109000, "views"], [20, "creators"]],
  },
  {
    slug: "twitch-ad-campaigns-for-enlisted",
    name: "Enlisted",
    cover: GAME_ART.enlisted.landscape,
    stats: [[1183000, "views"], [11, "creators"]],
  },
  {
    slug: "youtube-ad-campaigns-for-world-of-tanks-in-usa",
    name: "World of Tanks",
    cover: GAME_ART.wot.landscape,
    stats: [[657000, "views"], [10, "creators"]],
  },
  {
    slug: "twitch-ad-campaigns-for-crossout",
    name: "Crossout",
    cover: GAME_ART.crossout.landscape,
    stats: [[951, "players"], [15, "streams"]],
  },
];

export default function TrackRecord({ locale, copy }: { locale: Locale; copy: PartnerCopy["track"] }) {
  const number = new Intl.NumberFormat(locale);
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-20 lg:px-8 lg:py-28">
      <div className="mb-12 grid gap-5 lg:grid-cols-2 lg:items-end">
        <h2 className="font-display text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-bone md:text-[44px]">
          {copy.title}
        </h2>
        <p className="max-w-[52ch] text-[17px] leading-[1.6] text-[#b6b0a6]">{copy.intro}</p>
      </div>
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {CAMPAIGNS.map((c) => (
          <li key={c.slug}>
            <Link href={withLocale(locale, `/studios-cases/${c.slug}`)} className="group block no-underline">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[6px] bg-card">
                <Image
                  src={c.cover}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-4 font-display text-[22px] font-semibold text-bone group-hover:underline">{c.name}</h3>
              <p className="mt-1 text-[16px] tabular-nums text-[#b6b0a6]">
                {c.stats.map(([value, unit]) => `${number.format(value)} ${copy[unit]}`).join(", ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={withLocale(locale, "/our-cases")}
        className="mt-12 inline-block text-[16px] font-medium text-bone underline underline-offset-4 hover:text-brand"
      >
        {t(locale, "cases.cta_view_all")}
      </Link>
    </section>
  );
}

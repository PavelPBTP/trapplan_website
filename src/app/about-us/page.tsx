import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/sections/Footer";
import Button from "@/components/ui/Button";
import { t } from "@/lib/copy";
import { PARTNER_COPY } from "@/lib/copy/partner";
import { FOUNDER } from "@/lib/data/founder";
import { GAME_ART } from "@/lib/data/gameArt";
import { getRequestLocale, withLocale } from "@/lib/i18n.server";
import { pageMetadata } from "@/lib/seo";

const COVERS = [GAME_ART.warthunder, GAME_ART.wot, GAME_ART.enlisted];

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { about, meta } = PARTNER_COPY[locale];
  return pageMetadata(locale, "/about-us", `${about.title} | TrapPlan`, meta.description);
}

export default async function AboutUsPage() {
  const locale = await getRequestLocale();
  const { about } = PARTNER_COPY[locale];

  return (
    <>
      <main className="mx-auto max-w-[1280px] px-6 pb-24 pt-16 md:pt-24 lg:px-8">
        <h1 className="max-w-[16ch] font-anton text-[clamp(44px,7.4vw,104px)] font-normal uppercase leading-[1.04] text-balance text-bone">
          {about.title}
        </h1>
        <div className="mt-14 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <div className="max-w-[60ch] space-y-6 text-[19px] leading-[1.6] text-[#c9c3b8]">
              {about.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <section className="mt-12 border-t border-[rgba(244,241,234,0.22)] pt-8">
              <h2 className="font-display text-[26px] font-semibold text-bone">{FOUNDER.name}</h2>
              <p className="mt-1 text-[16px] text-secondary">{FOUNDER.role}</p>
              <p className="mt-4 max-w-[60ch] text-[18px] leading-[1.6] text-[#c9c3b8]">{about.founder.body}</p>
              <a
                href={FOUNDER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-[16px] font-semibold text-bone underline underline-offset-4 hover:text-brand"
              >
                LinkedIn
              </a>
            </section>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={withLocale(locale, "/#submit")}>{t(locale, "cta.submit_game")}</Button>
            </div>
          </div>
          <div className="grid grid-cols-3 items-start gap-3">
            {COVERS.map((game) => (
              <div key={game.id} className="relative aspect-[2/3] overflow-hidden rounded-[6px] bg-card">
                <Image src={game.portrait} alt={game.ghostName} fill sizes="(max-width: 1024px) 33vw, 180px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

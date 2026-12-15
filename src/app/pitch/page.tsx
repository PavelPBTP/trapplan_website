import type { Metadata } from "next";
import Link from "next/link";
import SubmitGameForm from "@/components/partner/SubmitGameForm";
import Footer from "@/components/sections/Footer";
import { PARTNER_COPY } from "@/lib/copy/partner";
import { FOUNDER } from "@/lib/data/founder";
import { getRequestLocale, withLocale } from "@/lib/i18n.server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { form, hero } = PARTNER_COPY[locale];
  return pageMetadata(locale, "/pitch", `${form.title} | TrapPlan`, hero.lede);
}

export default async function PitchPage() {
  const locale = await getRequestLocale();
  const { form, fit, terms } = PARTNER_COPY[locale];

  return (
    <>
      <main className="mx-auto grid max-w-[1280px] gap-12 px-6 pb-24 pt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8 lg:pt-20">
        <div>
          <h1 className="font-anton text-[clamp(46px,5.6vw,80px)] font-normal uppercase leading-[1.14] text-balance text-bone">{form.title}</h1>
          <p className="mt-5 max-w-[40ch] text-[18px] leading-[1.55] text-[#b6b0a6]">{form.intro}</p>
          <h2 className="mt-10 font-display text-[19px] font-semibold text-bone">{fit.title}</h2>
          <dl className="mt-3">
            {fit.rows.map(([name, value]) => (
              <div key={name} className="grid gap-0.5 border-t border-[rgba(244,241,234,0.16)] py-3 sm:grid-cols-[120px_1fr] sm:gap-4">
                <dt className="text-[15px] text-[#b6b0a6]">{name}</dt>
                <dd className="text-[15px] leading-[1.45] text-bone">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-[16px] font-semibold text-bone">
            <Link href={withLocale(locale, "/deal-terms")} className="underline underline-offset-4">{terms.link}</Link>
            <a href={`mailto:${FOUNDER.email}`} className="underline underline-offset-4">{FOUNDER.email}</a>
          </p>
        </div>
        <SubmitGameForm copy={form} />
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import DealCalculator from "@/components/partner/DealCalculator";
import SubmitGameForm from "@/components/partner/SubmitGameForm";
import TrackRecord from "@/components/partner/TrackRecord";
import Footer from "@/components/sections/Footer";
import { t } from "@/lib/copy";
import { PARTNER_COPY } from "@/lib/copy/partner";
import { TRAPSTER_STUDIOS_URL } from "@/lib/data/trapster";
import { FOUNDER } from "@/lib/data/founder";
import { getRequestLocale } from "@/lib/i18n.server";
import { withLocale } from "@/lib/i18n.shared";

const h2 = "font-display text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-balance md:text-[44px]";
const wrap = "mx-auto max-w-[1280px] px-6 lg:px-8";

function ItemList({ title, items }: { title: string; items: string[][] }) {
  return (
    <div>
      <h3 className="mb-6 font-display text-[22px] font-semibold text-bone">{title}</h3>
      <dl className="space-y-7 border-t border-[rgba(244,241,234,0.22)] pt-7">
        {items.map(([name, body]) => (
          <div key={name}>
            <dt className="text-[18px] font-semibold text-bone">{name}</dt>
            <dd className="mt-1 max-w-[46ch] text-[17px] leading-[1.55] text-[#b6b0a6]">{body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default async function Home() {
  const locale = await getRequestLocale();
  const copy = PARTNER_COPY[locale];
  const [payBefore, payAfter] = copy.faq.payA.split("{trapster}");

  return (
    <>
      <main className="overflow-x-clip">
        <section className="bg-brand text-void">
          <div className={`${wrap} pb-14 pt-16 md:pb-20 md:pt-24`}>
            <h1 className="font-anton text-[clamp(46px,7.6vw,106px)] font-normal uppercase leading-[1.14]">
              <span className="block text-balance">{copy.hero.line1}</span>{" "}
              <span className="block text-balance text-white">{copy.hero.line2}</span>
            </h1>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <p className="max-w-[58ch] text-[19px] font-medium leading-[1.5] md:text-[21px]">{copy.hero.lede}</p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4 lg:justify-end">
                <a
                  href="#submit"
                  className="inline-flex h-[56px] items-center rounded-[6px] bg-void px-8 font-display text-[17px] font-bold text-bone no-underline transition-colors hover:bg-[#2a2522]"
                >
                  {t(locale, "cta.submit_game")}
                </a>
                <a href="#deal" className="text-[17px] font-semibold underline underline-offset-4 hover:decoration-2">
                  {copy.hero.secondary}
                </a>
              </div>
            </div>
          </div>
        </section>

        <DealCalculator locale={locale} copy={copy.deal} termsLabel={copy.terms.link} />

        <section className={`${wrap} py-20 lg:py-28`}>
          <h2 className={`${h2} mb-12 text-bone`}>{copy.sides.title}</h2>
          <div className="grid gap-14 md:grid-cols-2 md:gap-16">
            <ItemList title={copy.sides.us} items={copy.sides.usItems} />
            <ItemList title={copy.sides.you} items={copy.sides.youItems} />
          </div>
        </section>

        <section id="fit" className="bg-bone text-void">
          <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28`}>
            <div>
              <h2 className={h2}>{copy.fit.title}</h2>
              <p className="mt-5 max-w-[40ch] text-[18px] leading-[1.55] text-[#4a453e]">{copy.fit.intro}</p>
            </div>
            <dl className="border-t-2 border-void">
              {copy.fit.rows.map(([name, value]) => (
                <div key={name} className="grid gap-1 border-b border-[rgba(12,11,10,0.2)] py-5 sm:grid-cols-[190px_1fr] sm:gap-6">
                  <dt className="text-[17px] text-[#4a453e]">{name}</dt>
                  <dd className="text-[18px] font-semibold leading-[1.45]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={`${wrap} pt-20 lg:pt-28`}>
          <h2 className={`${h2} mb-12 text-bone`}>{copy.steps.title}</h2>
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {copy.steps.items.map(([name, body], i) => (
              <li key={name}>
                <span className="font-anton text-[44px] leading-none text-bone" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-4 font-display text-[19px] font-semibold leading-[1.25] text-bone">{name}</h3>
                <p className="mt-2 max-w-[38ch] text-[16px] leading-[1.55] text-[#b6b0a6]">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <TrackRecord locale={locale} copy={copy.track} />

        <section className="border-t border-[rgba(244,241,234,0.1)]">
          <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28`}>
            <div>
              <h2 className={`${h2} text-bone`}>{copy.faq.title}</h2>
              <Link
                href={withLocale(locale, "/deal-terms")}
                className="mt-5 inline-block text-[17px] font-semibold text-bone underline underline-offset-4 hover:text-brand"
              >
                {copy.terms.link}
              </Link>
            </div>
            <dl className="space-y-9">
              {copy.faq.items.map(([q, a]) => (
                <div key={q}>
                  <dt className="font-display text-[20px] font-semibold text-bone">{q}</dt>
                  <dd className="mt-2 max-w-[62ch] text-[17px] leading-[1.6] text-[#b6b0a6]">{a}</dd>
                </div>
              ))}
              <div>
                <dt className="font-display text-[20px] font-semibold text-bone">{copy.faq.payQ}</dt>
                <dd className="mt-2 max-w-[62ch] text-[17px] leading-[1.6] text-[#b6b0a6]">
                  {payBefore}
                  <a
                    href={TRAPSTER_STUDIOS_URL}
                    target="_blank"
                    rel="noopener"
                    className="font-semibold text-bone underline underline-offset-4 hover:text-brand"
                  >
                    Trapster
                  </a>
                  {payAfter}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="submit" className="border-t border-[rgba(244,241,234,0.1)] bg-card">
          <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28`}>
            <div>
              <h2 className="font-anton text-[48px] uppercase leading-[1.04] text-balance text-bone md:text-[72px]">{copy.form.title}</h2>
              <p className="mt-5 max-w-[40ch] text-[18px] leading-[1.55] text-[#b6b0a6]">{copy.form.intro}</p>
              <p className="mt-8 font-display text-[19px] font-semibold text-bone">{FOUNDER.name}</p>
              <p className="text-[16px] text-secondary">{FOUNDER.role}</p>
              <a href={`mailto:${FOUNDER.email}`} className="mt-3 inline-block text-[17px] text-bone underline underline-offset-4">
                {FOUNDER.email}
              </a>
            </div>
            <SubmitGameForm copy={copy.form} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

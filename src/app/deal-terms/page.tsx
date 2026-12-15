import type { Metadata } from "next";
import DealCalculator from "@/components/partner/DealCalculator";
import SubmitCta from "@/components/partner/SubmitCta";
import Footer from "@/components/sections/Footer";
import { PARTNER_COPY } from "@/lib/copy/partner";
import { TRAPSTER_STUDIOS_URL } from "@/lib/data/trapster";
import { getRequestLocale } from "@/lib/i18n.server";
import { pageMetadata } from "@/lib/seo";

const wrap = "mx-auto max-w-[1280px] px-6 lg:px-8";
const h2 = "font-display text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-balance md:text-[40px]";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { nav, meta } = PARTNER_COPY[locale];
  return pageMetadata(locale, "/deal-terms", `${nav.deal} | TrapPlan`, meta.description);
}

export default async function DealTermsPage() {
  const locale = await getRequestLocale();
  const { nav, hero, deal, terms, faq } = PARTNER_COPY[locale];
  const [payBefore, payAfter] = faq.payA.split("{trapster}");

  return (
    <>
      <main className="overflow-x-clip">
        <section className="bg-brand text-void">
          <div className={`${wrap} pb-12 pt-14 md:pt-20`}>
            <h1 className="font-anton text-[clamp(46px,6.6vw,92px)] font-normal uppercase leading-[1.14] text-balance">{nav.deal}</h1>
            <p className="mt-5 max-w-[60ch] text-[18px] font-medium leading-[1.5] md:text-[20px]">{hero.lede}</p>
          </div>
        </section>

        <DealCalculator locale={locale} copy={deal} />

        <section className="bg-bone text-void">
          <div className={`${wrap} py-16 lg:py-24`}>
            <h2 className={h2}>{terms.title}</h2>
            <p className="mt-4 max-w-[60ch] text-[18px] leading-[1.55] text-[#4a453e]">{terms.intro}</p>
            <dl className="mt-10 border-t-2 border-void">
              {terms.rows.map(([name, body]) => (
                <div key={name} className="grid gap-2 border-b border-[rgba(12,11,10,0.2)] py-6 md:grid-cols-[340px_1fr] md:gap-10">
                  <dt className="font-display text-[19px] font-semibold leading-[1.3]">{name}</dt>
                  <dd className="max-w-[62ch] text-[18px] leading-[1.55]">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={`${wrap} grid gap-12 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-24`}>
          <h2 className={`${h2} text-bone`}>{faq.title}</h2>
          <dl className="space-y-9">
            {faq.items.map(([q, a]) => (
              <div key={q}>
                <dt className="font-display text-[20px] font-semibold text-bone">{q}</dt>
                <dd className="mt-2 max-w-[62ch] text-[17px] leading-[1.6] text-[#b6b0a6]">{a}</dd>
              </div>
            ))}
            <div>
              <dt className="font-display text-[20px] font-semibold text-bone">{faq.payQ}</dt>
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
        </section>

        <SubmitCta locale={locale} />
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import Button from "@/components/ui/Button";
import { t } from "@/lib/copy";
import { PARTNER_COPY } from "@/lib/copy/partner";
import { getRequestLocale, withLocale } from "@/lib/i18n.server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { terms, meta } = PARTNER_COPY[locale];
  return pageMetadata(locale, "/deal-terms", `${terms.title} | TrapPlan`, meta.description);
}

export default async function DealTermsPage() {
  const locale = await getRequestLocale();
  const { terms, hero } = PARTNER_COPY[locale];

  return (
    <>
      <main className="bg-bone text-void">
        <div className="mx-auto max-w-[1080px] px-6 pb-24 pt-16 md:pt-24 lg:px-8">
          <h1 className="font-anton text-[clamp(42px,6.6vw,88px)] font-normal uppercase leading-[1.12] text-balance">
            {terms.title}
          </h1>
          <p className="mt-6 max-w-[56ch] text-[19px] leading-[1.55] text-[#4a453e]">{terms.intro}</p>
          <dl className="mt-14 border-t-2 border-void">
            {terms.rows.map(([name, body]) => (
              <div key={name} className="grid gap-2 border-b border-[rgba(12,11,10,0.2)] py-6 md:grid-cols-[300px_1fr] md:gap-10">
                <dt className="font-display text-[19px] font-semibold leading-[1.3]">{name}</dt>
                <dd className="max-w-[60ch] text-[18px] leading-[1.55]">{body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href={withLocale(locale, "/#submit")} size="lg">{t(locale, "cta.submit_game")}</Button>
            <a href={withLocale(locale, "/#deal")} className="text-[17px] font-semibold underline underline-offset-4">
              {hero.secondary}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import CampaignGrid from "@/components/partner/CampaignGrid";
import Footer from "@/components/sections/Footer";
import { t } from "@/lib/copy";
import { PARTNER_COPY } from "@/lib/copy/partner";
import { CAMPAIGNS, NEW_PLAYERS } from "@/lib/data/campaigns";
import { FOUNDER } from "@/lib/data/founder";
import { TOOLS } from "@/lib/data/tools";
import { getRequestLocale } from "@/lib/i18n.server";
import { withLocale } from "@/lib/i18n.shared";

const wrap = "mx-auto max-w-[1280px] px-6 lg:px-8";
const h2 = "font-display text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-balance md:text-[40px]";
const textLink = "font-semibold underline underline-offset-4 hover:decoration-2";

export default async function Home() {
  const locale = await getRequestLocale();
  const copy = PARTNER_COPY[locale];
  const { home } = copy;
  const number = new Intl.NumberFormat(locale);
  const dealHref = withLocale(locale, "/deal-terms");

  const figures = [
    [CAMPAIGNS.reduce((sum, c) => sum + c.views, 0), home.figures.views],
    [NEW_PLAYERS, home.figures.players],
    [CAMPAIGNS.length, home.figures.campaigns],
  ] as const;

  return (
    <>
      <main className="overflow-x-clip">
        <section className="bg-brand text-void">
          <div className={`${wrap} grid gap-12 pb-16 pt-14 lg:grid-cols-[1.45fr_0.85fr] lg:items-end lg:gap-16 lg:pb-20 lg:pt-20`}>
            <div>
              <h1 className="font-anton text-[clamp(46px,6.6vw,92px)] font-normal uppercase leading-[1.14]">
                <span className="block text-balance">{copy.hero.line1}</span>{" "}
                <span className="block text-balance text-white">{copy.hero.line2}</span>
              </h1>
              <p className="mt-7 max-w-[56ch] text-[18px] font-medium leading-[1.5] md:text-[20px]">{copy.hero.lede}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link
                  href={withLocale(locale, "/pitch")}
                  className="inline-flex h-[56px] items-center rounded-[6px] bg-void px-8 font-display text-[17px] font-bold text-bone no-underline transition-colors hover:bg-[#2a2522]"
                >
                  {t(locale, "cta.submit_game")}
                </Link>
                <Link href={dealHref} className={`text-[17px] ${textLink}`}>{copy.hero.secondary}</Link>
              </div>
            </div>

            <div className="rounded-[6px] bg-void p-7 text-bone">
              <h2 className="font-display text-[21px] font-semibold">{home.card.title}</h2>
              <dl className="mt-4">
                {home.card.rows.map(([name, value], i) => (
                  <div key={name} className="flex items-baseline justify-between gap-5 border-t border-[rgba(244,241,234,0.2)] py-3">
                    <dt className="text-[15px] leading-[1.4] text-[#c9c3b8]">{name}</dt>
                    <dd className={i < 2 ? "whitespace-nowrap font-anton text-[34px] leading-none" : "text-right text-[16px] font-semibold"}>{value}</dd>
                  </div>
                ))}
              </dl>
              <Link href={dealHref} className={`mt-3 inline-block text-[16px] ${textLink}`}>{copy.terms.link}</Link>
            </div>
          </div>
        </section>

        <section className="border-b border-[rgba(244,241,234,0.14)]">
          <div className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-7 py-10 sm:grid-cols-3 lg:grid-cols-[1.1fr_1.3fr_1fr_0.7fr] lg:items-center`}>
            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <h2 className="font-display text-[21px] font-semibold text-bone">{home.figures.title}</h2>
              <p className="mt-1 max-w-[34ch] text-[14px] leading-[1.45] text-[#b6b0a6]">{home.figures.note}</p>
            </div>
            {figures.map(([value, label], i) => (
              <p key={label} className={`text-[15px] leading-[1.4] text-[#b6b0a6] ${i === 0 ? "col-span-2 sm:col-span-1" : ""}`}>
                <span className="block font-anton text-[44px] leading-[1.1] tabular-nums text-bone lg:text-[52px]">{number.format(value)}</span>
                {label}
              </p>
            ))}
          </div>
        </section>

        <section className={`${wrap} py-16 lg:py-20`}>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <h2 className={`${h2} text-bone`}>{copy.track.title}</h2>
              <p className="mt-3 max-w-[64ch] text-[16px] leading-[1.55] text-[#b6b0a6]">{copy.track.intro}</p>
            </div>
            <Link href={withLocale(locale, "/our-cases")} className={`text-[16px] text-bone ${textLink}`}>
              {t(locale, "cases.cta_view_all")}
            </Link>
          </div>
          <CampaignGrid locale={locale} copy={home.catalog} viewsLabel={home.figures.views} />
        </section>

        <div className="bg-bone text-void">
          <section id="fit" className={`${wrap} grid gap-14 pb-16 pt-16 lg:grid-cols-2 lg:gap-20 lg:pt-20`}>
            <div>
              <h2 className={h2}>{copy.fit.title}</h2>
              <p className="mt-3 text-[16px] text-[#4a453e]">{copy.fit.intro}</p>
              <dl className="mt-7 border-t-2 border-void">
                {copy.fit.rows.map(([name, value]) => (
                  <div key={name} className="grid gap-1 border-b border-[rgba(12,11,10,0.2)] py-4 sm:grid-cols-[130px_1fr] sm:gap-5">
                    <dt className="text-[16px] text-[#4a453e]">{name}</dt>
                    <dd className="text-[16px] font-semibold leading-[1.45]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className={h2}>{home.covers.title}</h2>
              <p className="mt-3 text-[16px] text-[#4a453e]">{home.covers.note}</p>
              <dl className="mt-7 border-t-2 border-void">
                {home.covers.rows.map(([name, value], i) => (
                  <div key={name} className="flex items-baseline justify-between gap-5 border-b border-[rgba(12,11,10,0.2)] py-4">
                    <dt className="text-[16px] font-semibold leading-[1.45]">{name}</dt>
                    <dd className={`shrink-0 text-[15px] ${i < 4 ? "font-semibold" : "text-[#4a453e]"}`}>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className={`${wrap} pb-20 lg:pb-24`}>
            <h2 className={h2}>{copy.steps.title}</h2>
            <ol className="mt-8 grid border-2 border-void sm:grid-cols-2 lg:grid-cols-4">
              {copy.steps.items.map(([name, body], i) => (
                <li
                  key={name}
                  className={`p-6 lg:p-7 ${
                    ["", "border-t-2 sm:border-l-2 sm:border-t-0", "border-t-2 lg:border-l-2 lg:border-t-0", "border-t-2 sm:border-l-2 lg:border-t-0"][i]
                  } border-void`}
                >
                  <span className="font-anton text-[44px] leading-none text-[#c9153d]" aria-hidden="true">{i + 1}</span>
                  <h3 className="mt-4 font-display text-[19px] font-semibold leading-[1.25]">{name}</h3>
                  <p className="mt-2 text-[16px] leading-[1.5] text-[#4a453e]">{body}</p>
                </li>
              ))}
            </ol>
            <Link
              href={withLocale(locale, "/pitch")}
              className="mt-9 inline-flex h-[56px] items-center rounded-[6px] bg-void px-8 font-display text-[17px] font-bold text-bone no-underline transition-colors hover:bg-[#2a2522]"
            >
              {t(locale, "cta.submit_game")}
            </Link>
          </section>
        </div>

        <section className={`${wrap} grid gap-8 py-16 lg:grid-cols-2 lg:gap-20 lg:py-20`}>
          <h2 className={`${h2} text-bone`}>{home.founder.title}</h2>
          <div>
            <h3 className="font-display text-[24px] font-semibold text-bone">{FOUNDER.name}</h3>
            <p className="mt-1 text-[16px] text-[#b6b0a6]">{FOUNDER.role}</p>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-[1.6] text-[#c9c3b8]">{copy.about.founder.body}</p>
            <p className="mt-5 flex flex-wrap gap-x-7 gap-y-3 text-[16px] text-bone">
              <a href={`mailto:${FOUNDER.email}`} className={textLink}>{FOUNDER.email}</a>
              <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className={textLink}>LinkedIn</a>
              <Link href={withLocale(locale, "/about-us")} className={textLink}>{home.founder.more}</Link>
            </p>
          </div>
        </section>

        <section className="bg-brand text-void">
          <div className={`${wrap} grid gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-20`}>
            <div>
              <h2 className="font-anton text-[clamp(38px,4.6vw,64px)] uppercase leading-[1.14] text-balance">{home.tools.title}</h2>
              <p className="mt-4 text-[18px] font-medium">{home.tools.intro}</p>
              <Link href={withLocale(locale, "/blog")} className={`mt-6 inline-block text-[17px] ${textLink}`}>{home.tools.guides}</Link>
            </div>
            <ul className="border-t-2 border-void">
              {TOOLS.map((tool) => (
                <li key={tool.href} className="border-b border-[rgba(12,11,10,0.4)]">
                  <Link
                    href={withLocale(locale, tool.href)}
                    className="block py-5 font-display text-[21px] font-semibold no-underline hover:underline hover:underline-offset-4"
                  >
                    {t(locale, tool.nameKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

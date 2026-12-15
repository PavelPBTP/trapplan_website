import Link from "next/link";
import { t } from "@/lib/copy";
import { PARTNER_COPY } from "@/lib/copy/partner";
import { withLocale, type Locale } from "@/lib/i18n.shared";

/** Says what TrapPlan does at the end of every blog article. */
export default function ArticleOffer({ locale }: { locale: Locale }) {
  const { hero } = PARTNER_COPY[locale];
  return (
    <aside className="mt-14 border-t-4 border-brand pt-7">
      <p className="font-display text-[22px] font-semibold leading-[1.25] text-bone">
        {hero.line1} {hero.line2}
      </p>
      <p className="mt-3 max-w-[60ch] text-[16px] leading-[1.6] text-[#b6b0a6]">{hero.lede}</p>
      <Link
        href={withLocale(locale, "/#submit")}
        className="mt-5 inline-block text-[16px] font-semibold text-bone underline underline-offset-4 hover:text-brand"
      >
        {t(locale, "cta.submit_game")}
      </Link>
    </aside>
  );
}

import Button from "@/components/ui/Button";
import { t } from "@/lib/copy";
import { PARTNER_COPY } from "@/lib/copy/partner";
import { withLocale, type Locale } from "@/lib/i18n.shared";

/** Closing call to action for tools and case studies. */
export default function SubmitCta({ locale }: { locale: Locale }) {
  const { hero, footer } = PARTNER_COPY[locale];
  return (
    <section className="border-t border-[rgba(244,241,234,0.07)]">
      <div className="mx-auto max-w-[1240px] px-6 py-20 text-center lg:px-8">
        <h2 className="mx-auto mb-4 max-w-[20ch] font-display text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-bone text-balance md:text-[42px]">
          {hero.line1} {hero.line2}
        </h2>
        <p className="mx-auto mb-8 max-w-[520px] text-[17px] leading-[1.6] text-[#b6b0a6]">{footer}</p>
        <Button href={withLocale(locale, "/#submit")}>{t(locale, "cta.submit_game")}</Button>
      </div>
    </section>
  );
}

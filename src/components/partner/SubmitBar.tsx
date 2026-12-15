import Button from "@/components/ui/Button";
import { t } from "@/lib/copy";
import { PARTNER_COPY } from "@/lib/copy/partner";
import { withLocale, type Locale } from "@/lib/i18n.shared";

/** Bar fixed to the bottom of blog articles. */
export default function SubmitBar({ locale }: { locale: Locale }) {
  const { hero } = PARTNER_COPY[locale];
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(244,241,234,0.08)] bg-[rgba(12,11,10,0.94)]">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-6 py-3 lg:px-8">
        <p className="font-display text-[14px] font-semibold leading-tight text-bone">
          {hero.line1} {hero.line2}
        </p>
        <Button href={withLocale(locale, "/#submit")} size="sm" className="shrink-0">
          {t(locale, "cta.submit_game")}
        </Button>
      </div>
    </div>
  );
}

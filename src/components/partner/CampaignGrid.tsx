import Image from "next/image";
import Link from "next/link";
import type { PartnerCopy } from "@/lib/copy/partner";
import { CAMPAIGNS } from "@/lib/data/campaigns";
import { withLocale, type Locale } from "@/lib/i18n.shared";

interface CampaignGridProps {
  locale: Locale;
  copy: PartnerCopy["home"]["catalog"];
  viewsLabel: string;
}

const card = "group flex h-full flex-col overflow-hidden rounded-[6px] no-underline";

export default function CampaignGrid({ locale, copy, viewsLabel }: CampaignGridProps) {
  const number = new Intl.NumberFormat(locale);
  // Six campaigns plus the visitor's own slot; the widest campaign takes two columns so rows stay full.
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {CAMPAIGNS.map((c, i) => (
        <li key={c.slug} className={i === 0 ? "col-span-2" : ""}>
          <Link href={withLocale(locale, `/studios-cases/${c.slug}`)} className={`${card} bg-card-hover`}>
            <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/9] sm:aspect-auto sm:min-h-[180px] sm:flex-1" : "aspect-[16/9]"}`}>
              <Image
                src={c.cover}
                alt=""
                fill
                priority={i < 2}
                sizes={i === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4 sm:p-5">
              <h3 className="font-display text-[17px] font-semibold leading-[1.25] text-bone sm:text-[19px] group-hover:underline">{c.game}</h3>
              <p className="mt-1 text-[14px] text-[#b6b0a6]">{copy.label}, {c.client}</p>
              <p className="mt-4 font-anton text-[24px] leading-none sm:text-[30px] tabular-nums text-bone">
                {number.format(c.views)}{" "}
                <span className="font-body text-[14px] tracking-normal text-[#b6b0a6]">{viewsLabel}</span>
              </p>
            </div>
          </Link>
        </li>
      ))}
      <li>
        <Link
          href={withLocale(locale, "/pitch")}
          className={`${card} min-h-[200px] justify-end border-2 border-dashed border-[rgba(244,241,234,0.35)] p-4 transition-colors sm:p-5 hover:border-brand`}
        >
          <h3 className="font-anton text-[27px] uppercase leading-[1.1] sm:text-[34px] text-brand">{copy.yours}</h3>
          <p className="mt-2 text-[15px] leading-[1.5] text-[#c9c3b8]">{copy.yoursBody}</p>
        </Link>
      </li>
    </ul>
  );
}

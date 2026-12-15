"use client";

import { useState } from "react";
import Link from "next/link";
import { DEAL, calculateDeal, type DealInput } from "@/lib/deal";
import type { PartnerCopy } from "@/lib/copy/partner";
import { trackOnce } from "@/lib/track";
import { withLocale, type Locale } from "@/lib/i18n.shared";

const START: DealInput = { price: 15, copies: 12000, spend: 7000, share: 25 };
/** Columns narrower than this (percent) can't hold their label. */
const MIN_LABEL_WIDTH = 22;
/** Lines the chart's first column up with the page container. */
const CONTAINER_INSET = "max(24px, calc((100vw - 1280px) / 2 + 32px))";

interface SliderProps {
  id: keyof DealInput;
  label: string;
  value: number;
  shown: string;
  min: number;
  max: number;
  step: number;
  onChange: (id: keyof DealInput, value: number) => void;
}

function Slider({ id, label, value, shown, min, max, step, onChange }: SliderProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={`deal-${id}`} className="text-[15px] text-[#b6b0a6]">
          {label}
        </label>
        <output htmlFor={`deal-${id}`} className="font-display text-[20px] font-semibold tabular-nums text-bone">
          {shown}
        </output>
      </div>
      <input
        id={`deal-${id}`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={shown}
        onChange={(e) => onChange(id, Number(e.target.value))}
        className="mt-2 h-8 w-full cursor-pointer accent-[var(--accent)]"
      />
    </div>
  );
}

/**
 * The pink block hanging from the hero is TrapPlan's share of Steam revenue,
 * drawn to scale: depth is the percentage, width is copies sold.
 */
export default function DealCalculator({
  locale,
  copy,
  termsLabel,
}: {
  locale: Locale;
  copy: PartnerCopy["deal"];
  termsLabel: string;
}) {
  const [input, setInput] = useState<DealInput>(START);
  const result = calculateDeal(input);

  const number = new Intl.NumberFormat(locale);
  const money = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const set = (id: keyof DealInput, value: number) => {
    trackOnce("calculator_used");
    setInput((prev) => ({ ...prev, [id]: value }));
  };

  const hasSwitched = result.switchCopies < input.copies;
  const columns = [
    { share: input.share, from: 0, until: Math.min(result.switchCopies, input.copies) },
    { share: DEAL.shareAfter, from: result.switchCopies, until: Math.min(result.endCopies, input.copies) },
    { share: 0, from: result.endCopies, until: input.copies },
  ]
    .filter((col) => col.until > col.from)
    .map((col) => ({ ...col, width: ((col.until - col.from) / input.copies) * 100 }));

  return (
    <section id="deal" className="border-b border-[rgba(244,241,234,0.1)]">
      <div className="-mt-px flex h-[300px] md:h-[380px]" aria-hidden="true">
        {columns.map((col, i) => (
          <div
            key={i}
            className="relative flex min-w-0 flex-col transition-[width] duration-200"
            style={{ width: `${col.width}%` }}
          >
            <div
              className="flex items-end overflow-hidden bg-brand px-4 pb-1 transition-[height] duration-200 md:px-8"
              style={{ height: `${col.share}%`, paddingLeft: i === 0 ? CONTAINER_INSET : undefined, marginLeft: i > 0 ? -1 : undefined }}
            >
              {col.width >= MIN_LABEL_WIDTH ? (
                <span className="whitespace-nowrap font-display text-[14px] font-bold leading-tight text-void md:text-[18px]">
                  {i === 0 ? `${copy.ourShare} ` : ""}
                  {col.share > 0 ? `${col.share}%` : null}
                </span>
              ) : null}
            </div>
            <div
              className={`flex flex-1 flex-col justify-between overflow-hidden px-4 py-4 md:px-8 md:py-6 ${
                i > 0 ? "border-l border-dashed border-[rgba(244,241,234,0.3)]" : ""
              }`}
              style={{ paddingLeft: i === 0 ? CONTAINER_INSET : undefined }}
            >
              {col.width >= MIN_LABEL_WIDTH ? (
                <>
                  <div>
                    <div className="text-[14px] text-[#b6b0a6] md:text-[16px]">{copy.youKeep}</div>
                    <div className="font-anton text-[52px] leading-none text-bone md:text-[104px]">
                      {100 - col.share}%
                    </div>
                  </div>
                  <div className="text-right text-[13px] leading-tight tabular-nums text-[#b6b0a6] md:text-[15px]">
                    {number.format(col.until)} {copy.copiesSold}
                  </div>
                </>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-[rgba(244,241,234,0.1)]">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-8 lg:py-24">
          <div>
            <h2 className="mb-10 font-display text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-balance text-bone md:text-[44px]">
              {copy.title}
            </h2>
            <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
              <Slider id="price" label={copy.price} value={input.price} shown={money.format(input.price)} min={5} max={40} step={1} onChange={set} />
              <Slider id="copies" label={copy.copies} value={input.copies} shown={number.format(input.copies)} min={500} max={50000} step={500} onChange={set} />
              <Slider id="spend" label={copy.spend} value={input.spend} shown={money.format(input.spend)} min={3000} max={15000} step={500} onChange={set} />
              <Slider id="share" label={copy.share} value={input.share} shown={`${input.share}%`} min={DEAL.shareMin} max={DEAL.shareMax} step={1} onChange={set} />
            </div>
          </div>

          <div className="flex flex-col justify-end">
            <dl>
              <dt className="text-[16px] text-[#b6b0a6]">{copy.studioTotal}</dt>
              <dd className="font-anton text-[64px] leading-[1.05] tabular-nums text-bone md:text-[88px]">
                {money.format(result.studio)}
              </dd>
              <dt className="mt-5 text-[16px] text-[#b6b0a6]">{copy.partnerTotal}</dt>
              <dd className="font-anton text-[36px] leading-[1.1] tabular-nums text-brand">
                {money.format(result.partner)}
              </dd>
            </dl>
            <p className="mt-6 text-[16px] text-bone">
              {(hasSwitched ? copy.drops : copy.stays)
                .replace("{n}", number.format(result.switchCopies))
                .replace("{m}", number.format(result.endCopies))}
            </p>
            <p className="mt-3 max-w-[56ch] text-[14px] leading-[1.55] text-secondary">{copy.note}</p>
            <Link
              href={withLocale(locale, "/deal-terms")}
              className="mt-5 self-start text-[16px] font-semibold text-bone underline underline-offset-4 hover:text-brand"
            >
              {termsLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

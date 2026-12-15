/** Deal terms shown on the site. Change them here and every page follows. */
export const DEAL = {
  /** Our share of Steam revenue until recoup, in percent. */
  shareStart: 25,
  shareAfter: 10,
  /** The share drops to shareAfter once we've earned this many times our spend. */
  recoupMultiple: 2,
  /** Assumed part of gross sales lost to VAT and refunds. */
  taxAndRefunds: 0.2,
  steamCut: 0.3,
} as const;

export interface DealInput {
  price: number;
  copies: number;
  /** What TrapPlan spends on the campaign. */
  spend: number;
}

export interface DealResult {
  studio: number;
  partner: number;
  /** Copies sold when the share drops to DEAL.shareAfter. */
  switchCopies: number;
}

export function calculateDeal({ price, copies, spend }: DealInput): DealResult {
  const payoutPerCopy = price * (1 - DEAL.taxAndRefunds) * (1 - DEAL.steamCut);
  const payout = payoutPerCopy * copies;
  const firstRate = DEAL.shareStart / 100;
  const secondRate = DEAL.shareAfter / 100;

  const switchPayout = (spend * DEAL.recoupMultiple) / firstRate;
  const first = Math.min(payout, switchPayout);
  const second = payout - first;
  const partner = first * firstRate + second * secondRate;
  return {
    studio: payout - partner,
    partner,
    switchCopies: Math.ceil(switchPayout / payoutPerCopy),
  };
}

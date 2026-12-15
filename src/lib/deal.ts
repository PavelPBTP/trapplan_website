/** Deal terms shown on the site. Change them here and every page follows. */
export const DEAL = {
  shareMin: 15,
  shareMax: 30,
  shareAfter: 10,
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
  /** TrapPlan's share before recoup, in percent. */
  share: number;
}

export interface DealResult {
  studio: number;
  partner: number;
  /** Copies sold when the share drops to DEAL.shareAfter. */
  switchCopies: number;
}

export function calculateDeal({ price, copies, spend, share }: DealInput): DealResult {
  const payoutPerCopy = price * (1 - DEAL.taxAndRefunds) * (1 - DEAL.steamCut);
  const payout = payoutPerCopy * copies;
  const payoutBeforeSwitch = (spend * DEAL.recoupMultiple) / (share / 100);
  const before = Math.min(payout, payoutBeforeSwitch);
  const partner = before * (share / 100) + (payout - before) * (DEAL.shareAfter / 100);
  return {
    studio: payout - partner,
    partner,
    switchCopies: Math.ceil(payoutBeforeSwitch / payoutPerCopy),
  };
}

/** Public marketing prices.
    A seat is per person. On that seat you recharge credits, bring your own keys,
    or use an existing Claude or ChatGPT subscription.
    Self install is a one-time lifetime purchase on a machine you own. */
export const PRICING_USD = {
  seatMonthly: 25,
  selfInstallLifetime: 149,
} as const;

export function formatUsd(amount: number) {
  return `$${amount}`;
}

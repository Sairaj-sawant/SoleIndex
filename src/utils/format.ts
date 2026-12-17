export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getDiscountPercent(priceInr: number, mrpInr: number): number {
  if (mrpInr <= priceInr) return 0;
  return Math.round(((mrpInr - priceInr) / mrpInr) * 100);
}

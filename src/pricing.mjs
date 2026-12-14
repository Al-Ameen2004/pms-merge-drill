export function quote(rules, nights) {
  const subtotal = rules.baseRateCents * nights
  const discount = Math.round((subtotal * (rules.loyaltyDiscountPercent ?? 0)) / 100)
  const taxable = subtotal - discount
  if (nights === 0) return 0
  const nightlyTax = Math.round(((taxable / nights) * rules.taxPercent) / 100)
  return taxable + nightlyTax * nights
}
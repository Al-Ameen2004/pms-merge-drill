export function quote(rules, nights) {
  const subtotal = rules.basePriceCents * nights
  const discount = Math.round((subtotal * rules.loyaltyDiscountPercent) / 100)
  const taxable = subtotal - discount
  const tax = Math.round((taxable * rules.taxPercent) / 100)
  return taxable + tax
}

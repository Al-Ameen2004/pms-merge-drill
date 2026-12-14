export function quote(rules, nights) {
  const subtotal = rules.basePriceCents * nights
  const tax = Math.round((subtotal * rules.taxPercent) / 100)
  return subtotal + tax
}

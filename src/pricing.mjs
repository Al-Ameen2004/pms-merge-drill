export function quote(rules, nights) {
  const nightlyTax = Math.round((rules.baseRateCents * rules.taxPercent) / 100)
  return (rules.baseRateCents + nightlyTax) * nights
}

export function roundCents(value) {
  return Math.round(value)
}

export function formatTotal(cents) {
  return `INR ${(cents / 100).toFixed(2)}`
}

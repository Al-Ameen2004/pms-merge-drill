/** A stay is the half-open range [from, to). */

export function toDay(iso) {
  return Date.parse(`${iso}T00:00:00Z`) / 86_400_000
}

export function overlaps(a, b) {
  return a.from < b.to && b.from < a.to
}

export function isSameDayTurnaround(a, b) {
  return a.to === b.from || b.to === a.from
}

export function nights(stay) {
  return Math.round(toDay(stay.to) - toDay(stay.from))
}

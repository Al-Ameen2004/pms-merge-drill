import test from "node:test"
import assert from "node:assert/strict"
import { formatTotal, roundCents } from "../src/report.mjs"

test("rounds to the nearest cent", () => {
  assert.equal(roundCents(3000.4), 3000)
})

test("formats totals", () => {
  assert.equal(formatTotal(123450), "INR 1234.50")
})

import test from "node:test"
import assert from "node:assert/strict"
import { quote } from "../src/pricing.mjs"

test("quote adds tax to the subtotal", () => {
  assert.equal(quote({ basePriceCents: 10000, taxPercent: 18 }, 2), 23600)
})

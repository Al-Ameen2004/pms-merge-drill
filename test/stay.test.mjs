import test from "node:test"
import assert from "node:assert/strict"
import { nights, overlaps } from "../src/stay.mjs"

test("stays that touch do not overlap", () => {
  const a = { from: "2026-02-10", to: "2026-02-12" }
  const b = { from: "2026-02-12", to: "2026-02-14" }
  assert.equal(overlaps(a, b), false)
})

test("overlapping stays are detected", () => {
  const a = { from: "2026-02-10", to: "2026-02-13" }
  const b = { from: "2026-02-12", to: "2026-02-14" }
  assert.equal(overlaps(a, b), true)
})

test("nights counts calendar nights", () => {
  assert.equal(nights({ from: "2026-02-10", to: "2026-02-13" }), 3)
})

import { describe, it } from "node:test"
import assert from "node:assert/strict"
import { addDays, toDateKey, diffDays } from "./date.ts"

describe("addDays", () => {
  it("crosses the end of the month", () => {
    assert.equal(addDays("2026-11-30", 1), "2026-12-01")
  });
  it("crosses the end of the year", () => {
    assert.equal(addDays("2026-12-31", 1), "2027-01-01")
  });
  it("advances to leap day", () => {
    assert.equal(addDays("2028-02-28", 1), "2028-02-29")
  });
  it("skips Feb 29 in a non-leap year", () => {
    assert.equal(addDays("2027-02-28", 1), "2027-03-01")
  });
  it("subtracts days", () => {
    assert.equal(addDays("2026-11-25", -2), "2026-11-23")
  });
})

describe("toDateKey", () => {
  it("does not shift to the previous day just after midnight", () => {
    assert.equal(toDateKey(new Date(2026, 10, 25, 0, 30)), "2026-11-25")
  });
})

describe("diffDays", () => {
  it("counts days between two keys", () => {
    assert.equal(diffDays( "2026-11-23","2026-11-25"), 2)
  });
})
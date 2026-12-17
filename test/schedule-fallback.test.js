const test = require("node:test");
const assert = require("node:assert/strict");
const { opportunities, calculateSummary, formatDate } = require("../app.js");

test("Keep the schedule visible when a date is invalid", () => {
  for (const date of [undefined, null, "", "2026-02-29", "2026-13-01"]) {
    assert.equal(formatDate(date), "Date unavailable");
  }
  assert.equal(formatDate("2028-02-29"), "29 Feb 2028");
});

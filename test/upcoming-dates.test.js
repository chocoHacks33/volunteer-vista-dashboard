const test = require("node:test");
const assert = require("node:assert/strict");
const { opportunities, calculateSummary, formatDate } = require("../app.js");

test("Exclude past commitments from upcoming totals", () => {
  const count = (day) => calculateSummary(opportunities, new Date(2026, 11, day, 23)).upcomingCount;
  assert.equal(count(6), 4);
  assert.equal(count(7), 3);
  assert.equal(count(18), 0);
  assert.equal(calculateSummary(opportunities, new Date(2026, 10, 1)).upcomingCount, 4);
});

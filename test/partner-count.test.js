const test = require("node:test");
const assert = require("node:assert/strict");
const { opportunities, calculateSummary, formatDate } = require("../app.js");

test("Deduplicate partner names and skip missing organizations", () => {
  const names = [" Food Hub ", "food  HUB", "Food Hub East", " ", null, undefined];
  const items = names.map((organization) => ({ ...opportunities[0], organization }));
  assert.equal(calculateSummary(items).partnerCount, 2);
  assert.equal(items[0].organization, " Food Hub ");
});

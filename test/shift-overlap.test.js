const test = require("node:test");
const assert = require("node:assert/strict");
const { opportunities, calculateSummary, formatDate, sharedDays } = require("../app.js");

test("Flag multiple open shifts on the same day", () => {
  const first = opportunities[0];
  const second = { ...opportunities[1], date: first.date };
  assert.deepEqual([...sharedDays([first, second])], [first.date]);
  assert.equal(sharedDays([first, { ...second, status: "Completed" }]).size, 0);
  assert.equal(sharedDays([]).size, 0);
});

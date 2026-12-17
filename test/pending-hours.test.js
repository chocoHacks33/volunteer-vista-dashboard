const test = require("node:test");
const assert = require("node:assert/strict");
const { opportunities, calculateSummary, formatDate, pendingHours } = require("../app.js");

test("Break down outstanding hours by confirmation status", () => {
  assert.deepEqual(pendingHours(opportunities), { Confirmed: 5, Planned: 5 });
  assert.deepEqual(pendingHours([
    { status: "Confirmed", hours: 3, completedHours: 1.5 },
    { status: "Planned", hours: 2, completedHours: 3 },
    { status: "Completed", hours: 4, completedHours: 1 },
  ]), { Confirmed: 1.5, Planned: 0 });
});

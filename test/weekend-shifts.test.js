const test = require("node:test");
const assert = require("node:assert/strict");
const { weekendShifts } = require("../app.js");

test("Surface weekend commitments in the schedule header", () => {
  const sat = { date: "2026-12-05", status: "Planned" };
  assert.equal(weekendShifts([sat, { ...sat, status: "Completed" }]), "1 open weekend shift");
  assert.equal(weekendShifts([sat, { ...sat, date: "2026-12-06" }, { ...sat, date: "2026-12-07" }]), "2 open weekend shifts");
});

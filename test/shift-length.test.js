const test = require("node:test");
const assert = require("node:assert/strict");
const { medianShift } = require("../app.js");

test("Estimate typical scheduled shift length with the median", () => {
  const shifts = [10, 2, 3, 1].map((hours) => ({ hours }));
  assert.equal(medianShift(shifts), "Median shift · 2.5 h");
  assert.equal(medianShift(shifts.slice(0, 3)), "Median shift · 3 h");
  assert.equal(medianShift([{ hours: -1 }]), "No shift durations");
});

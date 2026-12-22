const test = require("node:test");
const assert = require("node:assert/strict");
const { planRange } = require("../app.js");

test("Derive the planning window from schedule dates", () => {
  const jan = { date: "2027-01-01" };
  assert.equal(planRange([jan, { date: "2026-12-31" }]), "Dec 2026 – Jan 2027");
  assert.equal(planRange([jan, jan]), "Jan 2027");
  assert.equal(planRange([]), "No dates scheduled");
});

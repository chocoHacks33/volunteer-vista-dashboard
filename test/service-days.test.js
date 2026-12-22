const test = require("node:test");
const assert = require("node:assert/strict");
const { serviceDays } = require("../app.js");

test("Count distinct days of logged service", () => {
  const shift = { date: "2026-12-01", completedHours: 1 };
  assert.equal(serviceDays([shift, shift, { ...shift, date: "2026-02-30" }]), "1 service day");
  assert.equal(serviceDays([{ ...shift, completedHours: 0 }]), "0 service days");
});

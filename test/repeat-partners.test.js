const test = require("node:test");
const assert = require("node:assert/strict");
const { repeatPartners } = require("../app.js");

test("Identify returning community partners", () => {
  const partner = { organization: "Hub" };
  assert.equal(repeatPartners([partner, partner, partner, {}]), "1 with multiple opportunities");
  assert.equal(repeatPartners([partner, { organization: " hub " }]), "1 with multiple opportunities");
  assert.equal(repeatPartners([{}, {}]), "0 with multiple opportunities");
});

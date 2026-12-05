const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const { opportunities, calculateSummary, formatDate } = require("../app.js");

test("starter data contains distinct reviewable volunteer commitments", () => {
  assert.ok(opportunities.length >= 6);
  assert.equal(new Set(opportunities.map((item) => item.id)).size, opportunities.length);
  assert.ok(opportunities.every((item) => item.hours > 0));
});

test("summary reports completed hours, upcoming work, and partners", () => {
  assert.deepEqual(calculateSummary(opportunities), {
    completedHours: 6,
    upcomingCount: 4,
    partnerCount: 4,
  });
});

test("date formatting is stable across host time zones", () => {
  assert.equal(formatDate("2026-12-06"), "6 Dec 2026");
});

test("page exposes the dashboard regions and script hooks", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /<main id="main-content"/);
  assert.match(html, /aria-label="Volunteer summary"/);
  assert.match(html, /id="opportunityRows"/);
  assert.match(html, /<script src="app\.js" defer><\/script>/);
});

test("stylesheet includes responsive and reduced-motion support", () => {
  const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
  assert.match(css, /@media \(max-width: 720px\)/);
  assert.match(css, /@media \(max-width: 640px\)/);
  assert.match(css, /content: attr\(data-label\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});

test("rendering assigns mobile labels to every schedule column", () => {
  const source = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  for (const label of ["Opportunity", "Cause", "Date", "Commitment", "Status"]) {
    assert.match(source, new RegExp(`["']${label}["']`));
  }
  assert.match(source, /cell\.dataset\.label = label/);
});

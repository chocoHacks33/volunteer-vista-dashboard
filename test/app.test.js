const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const {
  opportunities,
  calculateSummary,
  filterOpportunities,
  formatDate,
} = require("../app.js");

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

test("search matches titles, organizations, and causes case-insensitively", () => {
  assert.deepEqual(
    filterOpportunities(opportunities, "bright start").map((item) => item.id),
    ["reading-buddies", "book-drive"],
  );
  assert.deepEqual(
    filterOpportunities(opportunities, "FOOD SECURITY").map((item) => item.id),
    ["food-hub", "community-kitchen"],
  );
  assert.equal(filterOpportunities(opportunities, "wildlife").length, 0);
  assert.equal(filterOpportunities(opportunities, "   ").length, opportunities.length);
});

test("page exposes the dashboard regions and script hooks", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /<main id="main-content"/);
  assert.match(html, /aria-label="Volunteer summary"/);
  assert.match(html, /id="opportunityRows"/);
  assert.match(html, /id="opportunitySearch"/);
  assert.match(html, /id="emptyState"/);
  assert.match(html, /<script src="app\.js" defer><\/script>/);
});

test("stylesheet includes responsive and reduced-motion support", () => {
  const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
  assert.match(css, /@media \(max-width: 720px\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});

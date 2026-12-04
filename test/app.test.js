const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const {
  opportunities,
  calculateSummary,
  formatDate,
  normalizeHoursGoal,
  readHoursGoal,
  saveHoursGoal,
  calculateGoalProgress,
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

test("goal values are normalized to a useful bounded integer", () => {
  assert.equal(normalizeHoursGoal("24.4"), 24);
  assert.equal(normalizeHoursGoal("0"), 12);
  assert.equal(normalizeHoursGoal("not a number"), 12);
  assert.equal(normalizeHoursGoal("1001"), 12);
});

test("hours goal is persisted and restored from browser-like storage", () => {
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  assert.equal(readHoursGoal(storage), 12);
  assert.equal(saveHoursGoal(storage, 20), 20);
  assert.equal(readHoursGoal(storage), 20);
});

test("goal progress reports both remaining work and completion percentage", () => {
  assert.deepEqual(calculateGoalProgress(6, 20), {
    goal: 20,
    completedHours: 6,
    remainingHours: 14,
    percentage: 30,
  });
  assert.equal(calculateGoalProgress(24, 20).percentage, 100);
});

test("page exposes the dashboard regions and script hooks", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /<main id="main-content"/);
  assert.match(html, /aria-label="Volunteer summary"/);
  assert.match(html, /id="opportunityRows"/);
  assert.match(html, /id="hoursGoalForm"/);
  assert.match(html, /<script src="app\.js" defer><\/script>/);
});

test("stylesheet includes responsive and reduced-motion support", () => {
  const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
  assert.match(css, /@media \(max-width: 720px\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});

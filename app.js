const opportunities = [
  {
    id: "food-hub",
    title: "Food parcel packing",
    organization: "Neighbourhood Food Hub",
    cause: "Food security",
    date: "2026-12-06",
    hours: 3,
    completedHours: 0,
    status: "Confirmed",
  },
  {
    id: "park-care",
    title: "Riverside litter walk",
    organization: "Green Streets Collective",
    cause: "Environment",
    date: "2026-12-10",
    hours: 2,
    completedHours: 0,
    status: "Planned",
  },
  {
    id: "reading-buddies",
    title: "Reading buddies session",
    organization: "Bright Start Library",
    cause: "Education",
    date: "2026-12-13",
    hours: 2,
    completedHours: 0,
    status: "Confirmed",
  },
  {
    id: "senior-tech",
    title: "Smartphone help desk",
    organization: "Silver Connections",
    cause: "Digital inclusion",
    date: "2026-12-17",
    hours: 3,
    completedHours: 0,
    status: "Planned",
  },
  {
    id: "community-kitchen",
    title: "Community meal service",
    organization: "Neighbourhood Food Hub",
    cause: "Food security",
    date: "2026-11-29",
    hours: 4,
    completedHours: 4,
    status: "Completed",
  },
  {
    id: "book-drive",
    title: "Book drive sorting",
    organization: "Bright Start Library",
    cause: "Education",
    date: "2026-11-22",
    hours: 2,
    completedHours: 2,
    status: "Completed",
  },
];

const hoursGoalStorageKey = "volunteer-vista-hours-goal";

function calculateSummary(items) {
  return {
    completedHours: items.reduce((total, item) => total + item.completedHours, 0),
    upcomingCount: items.filter((item) => item.status !== "Completed").length,
    partnerCount: new Set(items.map((item) => item.organization)).size,
  };
}

function formatDate(dateValue) {
  return new Intl.DateTimeFormat("en-SG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${dateValue}T00:00:00Z`));
}

function normalizeHoursGoal(value, fallback = 12) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 1 && parsed <= 1000
    ? Math.round(parsed)
    : fallback;
}

function readHoursGoal(storage) {
  try {
    return normalizeHoursGoal(storage.getItem(hoursGoalStorageKey));
  } catch {
    return 12;
  }
}

function saveHoursGoal(storage, value) {
  const goal = normalizeHoursGoal(value);
  try {
    storage.setItem(hoursGoalStorageKey, String(goal));
  } catch {
    // Keep the configured goal for this session when browser storage is unavailable.
  }
  return goal;
}

function calculateGoalProgress(completedHours, goal) {
  const normalizedGoal = normalizeHoursGoal(goal);
  return {
    goal: normalizedGoal,
    completedHours,
    remainingHours: Math.max(0, normalizedGoal - completedHours),
    percentage: Math.min(100, Math.round((completedHours / normalizedGoal) * 100)),
  };
}

function buildCell(text, className) {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  cell.textContent = text;
  return cell;
}

function renderSummary(items) {
  const summary = calculateSummary(items);
  document.querySelector("#completedHours").textContent = summary.completedHours;
  document.querySelector("#upcomingCount").textContent = summary.upcomingCount;
  document.querySelector("#partnerCount").textContent = summary.partnerCount;
}

function renderOpportunities(items) {
  const rows = document.querySelector("#opportunityRows");
  rows.replaceChildren();

  items.forEach((item) => {
    const row = document.createElement("tr");
    const opportunityCell = document.createElement("td");
    const title = document.createElement("span");
    const organization = document.createElement("span");
    const statusCell = document.createElement("td");
    const status = document.createElement("span");

    title.className = "opportunity-title";
    title.textContent = item.title;
    organization.className = "organization";
    organization.textContent = item.organization;
    opportunityCell.append(title, organization);

    status.className = `status status--${item.status.toLowerCase()}`;
    status.textContent = item.status;
    statusCell.append(status);

    row.append(
      opportunityCell,
      buildCell(item.cause),
      buildCell(formatDate(item.date)),
      buildCell(`${item.hours} ${item.hours === 1 ? "hour" : "hours"}`),
      statusCell,
    );
    rows.append(row);
  });

  document.querySelector("#opportunityCount").textContent =
    `${items.length} ${items.length === 1 ? "opportunity" : "opportunities"}`;
}

function renderHoursGoal(goal) {
  const completedHours = calculateSummary(opportunities).completedHours;
  const progress = calculateGoalProgress(completedHours, goal);
  const meter = document.querySelector("#hoursGoalProgress");

  document.querySelector("#hoursGoal").value = progress.goal;
  meter.max = progress.goal;
  meter.value = Math.min(progress.completedHours, progress.goal);
  meter.textContent = `${progress.percentage}%`;
  document.querySelector("#hoursGoalStatus").textContent = progress.remainingHours
    ? `${progress.completedHours} of ${progress.goal} hours complete · ${progress.remainingHours} to go`
    : `${progress.completedHours} hours complete · goal reached`;
}

function initializeHoursGoal() {
  const form = document.querySelector("#hoursGoalForm");
  const input = document.querySelector("#hoursGoal");
  renderHoursGoal(readHoursGoal(window.localStorage));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    renderHoursGoal(saveHoursGoal(window.localStorage, input.value));
  });
}

function initializeDashboard() {
  renderSummary(opportunities);
  renderOpportunities(opportunities);
  initializeHoursGoal();
}

if (typeof document !== "undefined") {
  initializeDashboard();
}

if (typeof module !== "undefined") {
  module.exports = {
    opportunities,
    calculateSummary,
    formatDate,
    normalizeHoursGoal,
    readHoursGoal,
    saveHoursGoal,
    calculateGoalProgress,
  };
}

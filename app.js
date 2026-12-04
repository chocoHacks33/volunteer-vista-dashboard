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

function getUpcomingCommitments(items, todayValue, windowDays = 14) {
  const start = Date.parse(`${todayValue}T00:00:00Z`);
  const dayMilliseconds = 24 * 60 * 60 * 1000;

  return items
    .filter((item) => item.status !== "Completed")
    .map((item) => ({
      ...item,
      daysAway: Math.round((Date.parse(`${item.date}T00:00:00Z`) - start) / dayMilliseconds),
    }))
    .filter((item) => item.daysAway >= 0 && item.daysAway < windowDays)
    .sort((left, right) => left.daysAway - right.daysAway || left.title.localeCompare(right.title));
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

function renderDeadlinePlanner(items, todayValue) {
  const list = document.querySelector("#deadlineList");
  const upcoming = getUpcomingCommitments(items, todayValue);
  list.replaceChildren();

  if (upcoming.length === 0) {
    const empty = document.createElement("li");
    empty.className = "deadline-empty";
    empty.textContent = "No commitments fall in this two-week window.";
    list.append(empty);
    return;
  }

  upcoming.forEach((item) => {
    const entry = document.createElement("li");
    const timing = document.createElement("span");
    const name = document.createElement("span");
    const hours = document.createElement("span");

    entry.className = "deadline-item";
    timing.className = "deadline-days";
    timing.textContent = item.daysAway === 0 ? "Today" : `In ${item.daysAway} days`;
    name.className = "deadline-name";
    name.textContent = item.title;
    hours.className = "deadline-hours";
    hours.textContent = `${item.hours}h · ${formatDate(item.date)}`;
    entry.append(timing, name, hours);
    list.append(entry);
  });
}

function initializeDashboard() {
  renderSummary(opportunities);
  renderOpportunities(opportunities);
  renderDeadlinePlanner(opportunities, new Date().toISOString().slice(0, 10));
}

if (typeof document !== "undefined") {
  initializeDashboard();
}

if (typeof module !== "undefined") {
  module.exports = { opportunities, calculateSummary, formatDate, getUpcomingCommitments };
}

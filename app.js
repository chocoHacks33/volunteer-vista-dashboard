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

function calculateProgress(item) {
  if (item.hours <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((item.completedHours / item.hours) * 100)));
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
    const progressCell = document.createElement("td");
    const progress = document.createElement("div");
    const progressFill = document.createElement("span");
    const progressText = document.createElement("small");
    const progressValue = calculateProgress(item);

    title.className = "opportunity-title";
    title.textContent = item.title;
    organization.className = "organization";
    organization.textContent = item.organization;
    opportunityCell.append(title, organization);

    status.className = `status status--${item.status.toLowerCase()}`;
    status.textContent = item.status;
    statusCell.append(status);

    progress.className = "service-progress";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", `${item.title} service progress`);
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "100");
    progress.setAttribute("aria-valuenow", String(progressValue));
    progressFill.className = "service-progress__fill";
    progressFill.style.width = `${progressValue}%`;
    progress.append(progressFill);
    progressText.textContent = `${item.completedHours} of ${item.hours} hours`;
    progressCell.className = "progress-cell";
    progressCell.append(progress, progressText);

    row.append(
      opportunityCell,
      buildCell(item.cause),
      buildCell(formatDate(item.date)),
      buildCell(`${item.hours} ${item.hours === 1 ? "hour" : "hours"}`),
      progressCell,
      statusCell,
    );
    rows.append(row);
  });

  document.querySelector("#opportunityCount").textContent =
    `${items.length} ${items.length === 1 ? "opportunity" : "opportunities"}`;
}

function initializeDashboard() {
  renderSummary(opportunities);
  renderOpportunities(opportunities);
}

if (typeof document !== "undefined") {
  initializeDashboard();
}

if (typeof module !== "undefined") {
  module.exports = { opportunities, calculateProgress, calculateSummary, formatDate };
}

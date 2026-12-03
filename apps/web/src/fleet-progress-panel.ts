import type { SessionStatistics } from "./session-statistics";

export function formatFleetProgress(statistics: SessionStatistics): string {
  return `${statistics.shipsSunk}/${statistics.shipsToWin} ships sunk · ${statistics.shipsRemaining} remaining`;
}

export function renderFleetProgressPanel(statistics: SessionStatistics): HTMLElement {
  const section = document.createElement("section");
  section.className = "fleet-progress-panel";
  section.setAttribute("aria-labelledby", "fleet-progress-heading");

  const heading = document.createElement("h2");
  heading.id = "fleet-progress-heading";
  heading.textContent = "Fleet progress";
  section.appendChild(heading);

  const progress = document.createElement("progress");
  progress.max = statistics.shipsToWin;
  progress.value = Math.min(statistics.shipsSunk, statistics.shipsToWin);
  progress.setAttribute("aria-label", `${formatFleetProgress(statistics)}`);
  section.appendChild(progress);

  const detail = document.createElement("p");
  detail.textContent = formatFleetProgress(statistics);
  section.appendChild(detail);
  return section;
}

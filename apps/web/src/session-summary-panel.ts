import type { SessionStatistics } from "./session-statistics";

function phaseLabel(phase: SessionStatistics["phase"]): string {
  switch (phase) {
    case "won":
      return "Victory";
    case "lost":
      return "Defeat";
    default:
      return "In progress";
  }
}

export function formatSessionSummary(statistics: SessionStatistics): string {
  const accuracy = Math.round(statistics.accuracy * 100);
  return `${phaseLabel(statistics.phase)} · ${statistics.totalShots} shots · ${statistics.hits} hits · ${statistics.misses} misses · ${accuracy}% accuracy · ${statistics.shipsSunk}/${statistics.shipsToWin} ships sunk · ${statistics.shipsRemaining} remaining`;
}

export function renderSessionSummaryPanel(statistics: SessionStatistics): HTMLElement {
  const section = document.createElement("section");
  section.className = "session-summary-panel";
  section.setAttribute("aria-labelledby", "session-summary-heading");
  section.setAttribute("aria-live", "polite");

  const heading = document.createElement("h2");
  heading.id = "session-summary-heading";
  heading.textContent = "Current game";
  section.appendChild(heading);

  const content = document.createElement("p");
  content.textContent = formatSessionSummary(statistics);
  section.appendChild(content);
  return section;
}

import type { SessionStatistics } from "./session-statistics";

export function formatTacticalStatus(statistics: SessionStatistics): string {
  const mission = statistics.phase === "won" ? "VICTORY" : statistics.phase === "lost" ? "DEFEAT" : "IN PROGRESS";
  return `RADAR ACTIVE · CONTACTS ${statistics.hits} · TARGETS REMAINING ${statistics.shipsRemaining} · ACCURACY ${Math.round(statistics.accuracy * 100)}% · MISSION ${mission}`;
}

export function renderTacticalStatusPanel(statistics: SessionStatistics): HTMLElement {
  const panel = document.createElement("section");
  panel.className = "tactical-status-panel";
  panel.setAttribute("aria-labelledby", "tactical-status-heading");
  const heading = document.createElement("h2");
  heading.id = "tactical-status-heading";
  heading.textContent = "Tactical status";
  panel.appendChild(heading);
  const readout = document.createElement("p");
  readout.textContent = formatTacticalStatus(statistics);
  panel.appendChild(readout);
  return panel;
}

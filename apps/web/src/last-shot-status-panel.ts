import { columnLabel, rowLabel } from "./board-coordinates";
import type { ShotHistoryEntry } from "./shot-history";

function outcomeLabel(entry: ShotHistoryEntry): string {
  switch (entry.outcome) {
    case "hit":
      return entry.sunkShipId ? `Sunk ${entry.sunkShipId}` : "Hit";
    case "miss":
      return "Miss";
    case "repeat":
      return "Already selected";
    case "blocked":
      return "Blocked — game over";
  }
}

export function formatLastShotStatus(history: readonly ShotHistoryEntry[]): string {
  const latest = history.at(-1);
  if (!latest) return "No shots fired yet.";
  const coordinate = `${rowLabel(latest.coordinate.row)}${columnLabel(latest.coordinate.column)}`;
  return `Shot ${latest.index} · ${coordinate} · ${outcomeLabel(latest)}`;
}

export function renderLastShotStatusPanel(history: readonly ShotHistoryEntry[]): HTMLElement {
  const section = document.createElement("section");
  section.className = "last-shot-panel";
  section.setAttribute("aria-labelledby", "last-shot-heading");
  section.setAttribute("aria-live", "polite");
  section.dataset.contact = history.at(-1)?.outcome ?? "none";

  const heading = document.createElement("h2");
  heading.id = "last-shot-heading";
  heading.textContent = "Last shot";
  section.appendChild(heading);

  const content = document.createElement("p");
  content.textContent = formatLastShotStatus(history);
  section.appendChild(content);
  return section;
}

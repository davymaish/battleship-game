import type { Coordinate } from "@battleship/game-core";
import type { GameSession } from "./game-controller";
import { coordinateKey } from "./board-shot-state";
import { extractShotHistory } from "./shot-history";
import type { SessionStatistics } from "./session-statistics";
import { renderShipSilhouette, type ShipSilhouetteClass } from "./ship-silhouettes";

export type FleetShipCardState = "remaining" | "damaged" | "sunk";

export interface FleetShipCard {
  readonly id: string;
  readonly state: FleetShipCardState;
  readonly silhouette: ShipSilhouetteClass;
}

const silhouetteClasses: readonly ShipSilhouetteClass[] = [
  "patrol",
  "destroyer",
  "submarine",
  "cruiser",
  "battleship",
];

export function formatFleetProgress(statistics: SessionStatistics): string {
  return `${statistics.shipsSunk}/${statistics.shipsToWin} ships sunk · ${statistics.shipsRemaining} remaining`;
}

export function fleetShipCards(session: GameSession): readonly FleetShipCard[] {
  const shotCoordinates = new Set(extractShotHistory(session).map((entry) => coordinateKey(entry.coordinate)));
  return session.game.ships.map((ship, index) => {
    const hits = ship.cells.filter((cell) => shotCoordinates.has(coordinateKey(cell))).length;
    return {
      id: ship.id,
      state: hits === ship.cells.length ? "sunk" : hits > 0 ? "damaged" : "remaining",
      silhouette: silhouetteClasses[index % silhouetteClasses.length] ?? "patrol",
    };
  });
}

function cardLabel(card: FleetShipCard): string {
  return `${card.id}: ${card.state}`;
}

export function renderFleetProgressPanel(session: GameSession, statistics: SessionStatistics): HTMLElement {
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
  progress.setAttribute("aria-label", formatFleetProgress(statistics));
  section.appendChild(progress);

  const detail = document.createElement("p");
  detail.textContent = formatFleetProgress(statistics);
  section.appendChild(detail);

  const cards = document.createElement("ul");
  cards.className = "fleet-ship-cards";
  for (const card of fleetShipCards(session)) {
    const item = document.createElement("li");
    item.dataset.state = card.state;
    item.setAttribute("aria-label", cardLabel(card));
    item.appendChild(renderShipSilhouette(card.silhouette));
    const label = document.createElement("span");
    label.textContent = cardLabel(card);
    item.appendChild(label);
    cards.appendChild(item);
  }
  section.appendChild(cards);
  return section;
}

export function coordinateSet(coordinates: readonly Coordinate[]): ReadonlySet<string> {
  return new Set(coordinates.map(coordinateKey));
}

import type { Coordinate, ShotOutcome } from "@battleship/game-core";
import type { GameSession } from "./game-controller";
import { extractShotHistory } from "./shot-history";

export type BoardShotState = "hit" | "miss" | "repeat" | "blocked" | "sunk";

export function coordinateKey(coordinate: Coordinate): string {
  return `${coordinate.row}:${coordinate.column}`;
}

function presentationState(outcome: ShotOutcome, sunkShipId: string | null): BoardShotState {
  if (sunkShipId) return "sunk";
  return outcome;
}

export function boardShotStates(session: GameSession): ReadonlyMap<string, BoardShotState> {
  const states = new Map<string, BoardShotState>();
  extractShotHistory(session).forEach((entry) => {
    states.set(coordinateKey(entry.coordinate), presentationState(entry.outcome, entry.sunkShipId));
  });
  return states;
}

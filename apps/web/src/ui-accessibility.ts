import type { BoardShotState } from "./board-shot-state";

export function cellAriaLabel(
  row: number,
  column: number,
  shotState: BoardShotState | null,
): string {
  const state = shotState ?? "available";
  const label = state === "sunk" ? "sunk ship" : state;
  return `Row ${row + 1}, column ${column + 1}, ${label}`;
}

export function cellDataState(
  shotState: BoardShotState | null,
  terminal: boolean,
): BoardShotState | "terminal" | "available" {
  if (shotState) return shotState;
  return terminal ? "terminal" : "available";
}

export function shotMarker(shotState: BoardShotState | null): string {
  switch (shotState) {
    case "hit":
      return "✦";
    case "miss":
      return "•";
    case "sunk":
      return "✹";
    case "repeat":
      return "!";
    case "blocked":
      return "×";
    default:
      return "";
  }
}

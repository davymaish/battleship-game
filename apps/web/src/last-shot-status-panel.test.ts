import { describe, expect, it } from "vitest";
import type { ShotHistoryEntry } from "./shot-history";
import { formatLastShotStatus } from "./last-shot-status-panel";

function entry(overrides: Partial<ShotHistoryEntry>): ShotHistoryEntry {
  return {
    index: 1,
    coordinate: { row: 0, column: 2 },
    outcome: "hit",
    phase: "playing",
    sunkShipId: null,
    shipsSunk: 0,
    shipsRemaining: 3,
    ...overrides,
  };
}

describe("latest shot status formatting", () => {
  it("describes an untouched board", () => {
    expect(formatLastShotStatus([])).toBe("No shots fired yet.");
  });

  it("uses the latest event and coordinate labels", () => {
    expect(formatLastShotStatus([
      entry({ index: 1, outcome: "miss" }),
      entry({ index: 2, coordinate: { row: 3, column: 1 }, outcome: "hit" }),
    ])).toBe("Shot 2 · D1 · Hit");
  });

  it("distinguishes sunk, repeat, and blocked outcomes", () => {
    expect(formatLastShotStatus([entry({ outcome: "hit", sunkShipId: "cruiser" })])).toContain("Sunk cruiser");
    expect(formatLastShotStatus([entry({ outcome: "repeat" })])).toContain("Already selected");
    expect(formatLastShotStatus([entry({ outcome: "blocked" })])).toContain("Blocked — game over");
  });
});

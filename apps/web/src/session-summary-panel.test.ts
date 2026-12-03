import { describe, expect, it } from "vitest";
import { formatSessionSummary } from "./session-summary-panel";

const baseStatistics = {
  totalShots: 3,
  hits: 2,
  misses: 1,
  repeats: 0,
  blockedShots: 0,
  accuracy: 2 / 3,
  shipsSunk: 1,
  shipsRemaining: 2,
  shipsToWin: 3,
};

describe("current game summary formatting", () => {
  it("formats an active session using its calculated statistics", () => {
    expect(formatSessionSummary({ ...baseStatistics, phase: "playing" })).toBe(
      "In progress · 3 shots · 2 hits · 1 misses · 67% accuracy · 1/3 ships sunk · 2 remaining",
    );
  });

  it("uses a terminal label when the game is complete", () => {
    expect(formatSessionSummary({ ...baseStatistics, phase: "won", shipsSunk: 3, shipsRemaining: 0 })).toContain(
      "Victory · 3 shots",
    );
  });
});

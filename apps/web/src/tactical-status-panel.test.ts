import { describe, expect, it } from "vitest";
import { formatTacticalStatus } from "./tactical-status-panel";

describe("tactical status", () => {
  it("formats live mission readouts", () => {
    expect(formatTacticalStatus({ totalShots: 2, hits: 1, misses: 1, repeats: 0, blockedShots: 0, accuracy: 0.5, shipsSunk: 0, shipsRemaining: 3, shipsToWin: 2, phase: "playing" })).toContain("MISSION IN PROGRESS");
  });
});

import { describe, expect, it } from "vitest";
import { createSession, fireAt } from "./game-controller";
import { fleetShipCards, formatFleetProgress } from "./fleet-progress-panel";

const statistics = {
  totalShots: 5,
  hits: 4,
  misses: 1,
  repeats: 0,
  blockedShots: 0,
  accuracy: 0.8,
  shipsSunk: 2,
  shipsRemaining: 1,
  shipsToWin: 3,
  phase: "playing" as const,
};

describe("fleet progress formatting", () => {
  it("summarizes sunk and remaining ships", () => {
    expect(formatFleetProgress(statistics)).toBe("2/3 ships sunk · 1 remaining");
  });

  it("supports a completed fleet", () => {
    expect(formatFleetProgress({ ...statistics, shipsSunk: 3, shipsRemaining: 0, phase: "won" })).toBe(
      "3/3 ships sunk · 0 remaining",
    );
  });

  it("maps real fleet cards to remaining, damaged, and sunk states", () => {
    const initial = createSession(new Date("2026-11-23T07:00:00Z"));
    const firstShip = initial.game.ships[0];
    expect(firstShip).toBeDefined();
    if (!firstShip) throw new Error("Expected a deterministic ship.");

    const damaged = fleetShipCards(fireAt(initial, firstShip.cells[0]!));
    expect(damaged[0]?.state).toBe("damaged");

    let sunkSession = initial;
    for (const cell of firstShip.cells) sunkSession = fireAt(sunkSession, cell);
    expect(fleetShipCards(sunkSession)[0]?.state).toBe("sunk");
    expect(fleetShipCards(initial)[1]?.state).toBe("remaining");
  });
});

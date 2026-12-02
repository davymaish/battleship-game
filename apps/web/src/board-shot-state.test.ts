import { describe, expect, it } from "vitest";
import { createSession, fireAt, loadChallenge } from "./game-controller";
import { boardShotStates, coordinateKey } from "./board-shot-state";

const now = new Date("2026-11-23T07:00:00Z");

describe("board shot states", () => {
  it("maps hit and repeated shots to their presentation states", () => {
    const initial = createSession(now);
    const shipCell = initial.game.ships[0]?.cells[0];
    expect(shipCell).toBeDefined();
    if (!shipCell) throw new Error("Expected a deterministic ship cell.");

    const hitSession = fireAt(initial, shipCell);
    expect(boardShotStates(hitSession).get(coordinateKey(shipCell))).toBe("hit");

    const session = fireAt(hitSession, shipCell);
    const states = boardShotStates(session);

    expect(states.get(coordinateKey(shipCell))).toBe("repeat");
  });

  it("maps an unoccupied shot to miss", () => {
    const initial = createSession(now);
    const occupied = new Set(initial.game.ships.flatMap((ship) => ship.cells.map(coordinateKey)));
    const miss = Array.from({ length: initial.game.config.boardSize ** 2 }, (_, index) => ({
      row: Math.floor(index / initial.game.config.boardSize),
      column: index % initial.game.config.boardSize,
    })).find((coordinate) => !occupied.has(coordinateKey(coordinate)));
    expect(miss).toBeDefined();
    if (!miss) throw new Error("Expected a deterministic miss cell.");

    expect(boardShotStates(fireAt(initial, miss)).get(coordinateKey(miss))).toBe("miss");
  });

  it("marks the final hit on a ship as sunk", () => {
    const initial = createSession(now);
    const ship = initial.game.ships[0];
    expect(ship).toBeDefined();
    if (!ship) throw new Error("Expected a deterministic ship.");

    let session = initial;
    ship.cells.forEach((cell) => {
      session = fireAt(session, cell);
    });

    const states = boardShotStates(session);
    expect(states.get(coordinateKey(ship.cells[ship.cells.length - 1]!))).toBe("sunk");
  });

  it("only includes the active challenge", () => {
    const initial = createSession(now);
    const firstCell = initial.game.ships[0]?.cells[0];
    expect(firstCell).toBeDefined();
    if (!firstCell) throw new Error("Expected a deterministic ship cell.");

    const previous = fireAt(initial, firstCell);
    const current = loadChallenge(previous, "DC-20261122-0418f8b7");

    expect(boardShotStates(current)).toEqual(new Map());
  });
});

import { describe, expect, it } from "vitest";
import { SHIP_SILHOUETTES } from "./ship-silhouettes";

describe("ship silhouettes", () => {
  it("defines the supported tactical ship classes", () => {
    expect(SHIP_SILHOUETTES.map((ship) => ship.kind)).toEqual([
      "patrol",
      "destroyer",
      "submarine",
      "cruiser",
      "battleship",
    ]);
  });

  it("provides an accessible label and drawable path for every class", () => {
    expect(SHIP_SILHOUETTES.every((ship) => ship.label.length > 0 && ship.path.startsWith("M"))).toBe(true);
    expect(SHIP_SILHOUETTES.every((ship) => ship.width > 0)).toBe(true);
  });
});

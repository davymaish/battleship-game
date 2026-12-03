import { describe, expect, it } from "vitest";
import { BOARD_LEGEND_ITEMS } from "./board-legend";

describe("board legend", () => {
  it("defines the four primary board states in display order", () => {
    expect(BOARD_LEGEND_ITEMS.map((item) => item.state)).toEqual([
      "available",
      "hit",
      "miss",
      "sunk",
    ]);
  });

  it("provides a marker and accessible label for every state", () => {
    expect(BOARD_LEGEND_ITEMS).toEqual([
      { state: "available", marker: "○", label: "Available" },
      { state: "hit", marker: "✦", label: "Hit" },
      { state: "miss", marker: "•", label: "Miss" },
      { state: "sunk", marker: "✹", label: "Sunk" },
    ]);
  });
});

import { describe, expect, it } from "vitest";
import { cellAriaLabel, cellDataState, shotMarker } from "./ui-accessibility";

describe("accessibility presentation", () => {
  it("describes available and outcome cells clearly", () => {
    expect(cellAriaLabel(0, 0, null)).toBe("Row 1, column 1, available");
    expect(cellAriaLabel(2, 4, "hit")).toBe("Row 3, column 5, hit");
    expect(cellAriaLabel(3, 1, "sunk")).toBe("Row 4, column 2, sunk ship");
  });

  it("prioritizes shot state over terminal state", () => {
    expect(cellDataState(null, false)).toBe("available");
    expect(cellDataState(null, true)).toBe("terminal");
    expect(cellDataState("miss", true)).toBe("miss");
  });

  it("provides distinct semantic markers for shot outcomes", () => {
    expect(shotMarker("hit")).toBe("✦");
    expect(shotMarker("miss")).toBe("•");
    expect(shotMarker("sunk")).toBe("✹");
    expect(shotMarker("repeat")).toBe("!");
    expect(shotMarker("blocked")).toBe("×");
    expect(shotMarker(null)).toBe("");
  });
});

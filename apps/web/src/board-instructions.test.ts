import { describe, expect, it } from "vitest";
import { BOARD_INSTRUCTIONS_ID, BOARD_INSTRUCTIONS_TEXT } from "./board-instructions";

describe("board instructions", () => {
  it("exposes a stable description id for the board", () => {
    expect(BOARD_INSTRUCTIONS_ID).toBe("board-instructions");
  });

  it("documents keyboard navigation and firing", () => {
    expect(BOARD_INSTRUCTIONS_TEXT).toContain("arrow keys");
    expect(BOARD_INSTRUCTIONS_TEXT).toContain("Enter");
  });
});

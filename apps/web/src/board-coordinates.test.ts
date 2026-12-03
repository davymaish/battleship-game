import { describe, expect, it } from "vitest";
import { columnLabel, rowLabel } from "./board-coordinates";

describe("board coordinate labels", () => {
  it("formats alphabetic row labels", () => {
    expect(rowLabel(0)).toBe("A");
    expect(rowLabel(6)).toBe("G");
    expect(rowLabel(25)).toBe("Z");
    expect(rowLabel(26)).toBe("AA");
  });

  it("formats numeric column labels", () => {
    expect(columnLabel(0)).toBe("0");
    expect(columnLabel(6)).toBe("6");
  });

  it("rejects invalid label indices", () => {
    expect(rowLabel(-1)).toBe("");
    expect(columnLabel(-1)).toBe("");
    expect(rowLabel(1.5)).toBe("");
    expect(columnLabel(1.5)).toBe("");
  });
});

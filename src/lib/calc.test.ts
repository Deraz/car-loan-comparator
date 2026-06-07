import { describe, it, expect } from "vitest";
import { bandFor } from "./calc";

describe("bandFor", () => {
  it("maps years to the correct band", () => {
    expect(bandFor(1)).toBe("1-2");
    expect(bandFor(2)).toBe("1-2");
    expect(bandFor(3)).toBe("3-5");
    expect(bandFor(5)).toBe("3-5");
    expect(bandFor(6)).toBe("6-7");
    expect(bandFor(7)).toBe("6-7");
    expect(bandFor(8)).toBe("8-10");
    expect(bandFor(10)).toBe("8-10");
  });
});

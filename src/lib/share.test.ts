import { describe, it, expect } from "vitest";
import { encodeCars, decodeCars, encodeNotes, decodeNotes } from "./share";
import type { Car, Note } from "../types";

const cars: Car[] = [
  { id: "a", name: "بي إم دبليو", price: 1_500_000, downPayment: 40, years: 4, insurance: true },
  { id: "b", name: "Audi A4", price: 1_650_000, downPayment: 50, years: 5, insurance: false },
];

describe("share encoding", () => {
  it("round-trips cars (including unicode names) through a URL-safe string", () => {
    const encoded = encodeCars(cars);
    expect(encoded).not.toMatch(/[+/=]/); // URL-safe, no padding
    expect(decodeCars(encoded)).toEqual(cars);
  });

  it("returns null for invalid input", () => {
    expect(decodeCars("???")).toBeNull();
    expect(decodeCars("")).toBeNull();
  });
});

describe("decodeCars hardening", () => {
  it("drops malformed elements from an otherwise valid payload", () => {
    // build a base64url payload by hand using the same scheme as encodeCars
    const bad = [{ id: "a", name: "ok", price: 1000, downPayment: 40, years: 4, insurance: false },
                 { id: "b", name: "bad", price: 1000, downPayment: 99, years: 4, insurance: false }];
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(bad))))
      .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const out = decodeCars(b64)!;
    expect(out).toHaveLength(1);
    expect(out[0].id).toBe("a");
  });

  it("returns null when the payload has no valid cars", () => {
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify([{ downPayment: 99 }]))))
      .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    expect(decodeCars(b64)).toBeNull();
  });
});

describe("notes encoding", () => {
  const notes: Note[] = [
    { id: "n1", title: "Budget", description: "Max 1.5M — Arabic: ملاحظة" },
    { id: "n2", title: "", description: "" },
  ];

  it("round-trips notes (including unicode) through a URL-safe string", () => {
    const encoded = encodeNotes(notes);
    expect(encoded).not.toMatch(/[+/=]/);
    expect(decodeNotes(encoded)).toEqual(notes);
  });

  it("returns null for invalid or empty input", () => {
    expect(decodeNotes("???")).toBeNull();
    expect(decodeNotes("")).toBeNull();
  });
});

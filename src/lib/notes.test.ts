import { describe, it, expect } from "vitest";
import { makeNote, updateNote, removeNote, sanitizeNotes } from "./notes";
import type { Note } from "../types";

describe("note helpers", () => {
  it("makeNote produces an empty note with a unique id", () => {
    const a = makeNote();
    const b = makeNote();
    expect(a.id).not.toBe(b.id);
    expect(a.title).toBe("");
    expect(a.description).toBe("");
  });

  it("updateNote patches by id only", () => {
    const notes = [makeNote(), makeNote()];
    const updated = updateNote(notes, notes[0].id, { title: "Budget" });
    expect(updated[0].title).toBe("Budget");
    expect(updated[1]).toBe(notes[1]);
  });

  it("removeNote drops the matching note", () => {
    const notes = [makeNote(), makeNote()];
    expect(removeNote(notes, notes[0].id)).toEqual([notes[1]]);
  });
});

describe("sanitizeNotes", () => {
  const good: Note = { id: "a", title: "T", description: "D" };

  it("keeps a valid note unchanged", () => {
    expect(sanitizeNotes([good])).toEqual([good]);
  });

  it("returns [] for non-array input", () => {
    expect(sanitizeNotes(null)).toEqual([]);
    expect(sanitizeNotes("x")).toEqual([]);
  });

  it("coerces missing/invalid fields and regenerates a missing id", () => {
    const r = sanitizeNotes([{ title: 123, description: null }])[0];
    expect(r.title).toBe("");
    expect(r.description).toBe("");
    expect(typeof r.id).toBe("string");
    expect(r.id.length).toBeGreaterThan(0);
  });

  it("skips non-object elements", () => {
    expect(sanitizeNotes([good, 5, null, "z"])).toEqual([good]);
  });
});

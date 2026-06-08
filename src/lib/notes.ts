import type { Note } from "../types";

export function makeNote(): Note {
  return { id: crypto.randomUUID(), title: "", description: "" };
}

export function updateNote(notes: Note[], id: string, patch: Partial<Note>): Note[] {
  return notes.map((n) => (n.id === id ? { ...n, ...patch } : n));
}

export function removeNote(notes: Note[], id: string): Note[] {
  return notes.filter((n) => n.id !== id);
}

// Defensive validation for untrusted/persisted input: keep only object entries,
// coerce title/description to strings, and ensure a stable string id.
export function sanitizeNotes(value: unknown): Note[] {
  if (!Array.isArray(value)) return [];
  const result: Note[] = [];
  for (const item of value) {
    if (typeof item !== "object" || item === null) continue;
    const o = item as Record<string, unknown>;
    result.push({
      id: typeof o.id === "string" && o.id.length > 0 ? o.id : crypto.randomUUID(),
      title: typeof o.title === "string" ? o.title : "",
      description: typeof o.description === "string" ? o.description : "",
    });
  }
  return result;
}

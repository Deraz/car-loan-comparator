import type { Note } from "../types";
import { PlusIcon, XIcon, TrashIcon } from "./icons";

interface Props {
  open: boolean;
  notes: Note[];
  onAdd: () => void;
  onChange: (id: string, patch: Partial<Note>) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}

export function NotesDrawer({ open, notes, onAdd, onChange, onRemove, onClose }: Props) {
  return (
    <div
      className={`fixed inset-0 z-40 print:hidden ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-slate-900/30 transition-opacity duration-200 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Notes"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-xl transition-transform duration-200 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-semibold text-slate-900">Notes</h2>
          <button
            onClick={onClose}
            aria-label="Close notes"
            className="text-slate-400 hover:text-slate-700"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {notes.length === 0 ? (
            <p className="text-sm text-slate-400">
              No notes yet. Add one to jot down thoughts about your car search.
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {notes.map((note) => (
                <li key={note.id} className="rounded-xl border border-slate-200 p-3">
                  <div className="flex items-start gap-2">
                    <input
                      aria-label="Note title"
                      className="w-full rounded-md border border-slate-200 px-2 py-1 text-sm font-medium"
                      placeholder="Title"
                      value={note.title}
                      onChange={(e) => onChange(note.id, { title: e.target.value })}
                    />
                    <button
                      onClick={() => onRemove(note.id)}
                      aria-label="Delete note"
                      className="mt-1 shrink-0 text-slate-400 hover:text-rose-600"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    aria-label="Note description"
                    className="mt-2 w-full resize-y rounded-md border border-slate-200 px-2 py-1 text-sm"
                    rows={3}
                    placeholder="Description"
                    value={note.description}
                    onChange={(e) => onChange(note.id, { description: e.target.value })}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="border-t border-slate-200 px-5 py-4">
          <button
            onClick={onAdd}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            <PlusIcon className="h-4 w-4" /> Add note
          </button>
        </footer>
      </aside>
    </div>
  );
}

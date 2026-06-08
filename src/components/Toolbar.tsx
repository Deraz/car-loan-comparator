import { useState } from "react";
import type { Car, Note } from "../types";
import { encodeCars, encodeNotes } from "../lib/share";
import { PlusIcon, ShareIcon, PrinterIcon, CameraIcon, NotesIcon } from "./icons";

interface Props {
  cars: Car[];
  notes: Note[];
  onAdd: () => void;
  onOpenNotes: () => void;
  onScreenshot: () => void | Promise<void>;
  notesCount: number;
}

export function Toolbar({ cars, notes, onAdd, onOpenNotes, onScreenshot, notesCount }: Props) {
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2000);
  }

  async function handleShare() {
    const params = new URLSearchParams();
    params.set("c", encodeCars(cars));
    if (notes.length > 0) params.set("n", encodeNotes(notes));
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Share link copied to clipboard");
    } catch {
      showToast("Could not copy link");
    }
  }

  async function handleScreenshot() {
    try {
      await onScreenshot();
    } catch {
      showToast("Screenshot failed");
    }
  }

  const btn = "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors";
  const primary = `${btn} bg-slate-900 text-white shadow-sm hover:bg-slate-700`;
  const ghost = `${btn} border border-slate-300 bg-white text-slate-700 shadow-sm hover:bg-slate-100 hover:text-slate-900`;
  const icon = "h-4 w-4";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={onAdd} className={primary}>
        <PlusIcon className={icon} />
        Add car
      </button>
      <button onClick={handleShare} className={ghost}>
        <ShareIcon className={icon} />
        Share
      </button>
      <button onClick={() => window.print()} className={ghost}>
        <PrinterIcon className={icon} />
        Print
      </button>
      <button onClick={handleScreenshot} className={ghost}>
        <CameraIcon className={icon} />
        Screenshot
      </button>
      <button onClick={onOpenNotes} className={ghost}>
        <NotesIcon className={icon} />
        Notes
        {notesCount > 0 && (
          <span className="ml-1 rounded-full bg-slate-200 px-1.5 text-xs font-semibold text-slate-700">
            {notesCount}
          </span>
        )}
      </button>
      {toast && (
        <span className="ml-2 rounded-md bg-emerald-100 px-3 py-1 text-sm text-emerald-800">
          {toast}
        </span>
      )}
    </div>
  );
}

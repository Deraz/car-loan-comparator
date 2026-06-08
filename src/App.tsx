import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import type { Car, Note } from "./types";
import { makeCar, updateCar, removeCar, bestDealId } from "./lib/cars";
import { makeNote, updateNote, removeNote } from "./lib/notes";
import { loadCars, saveCars, loadNotes, saveNotes } from "./lib/storage";
import { decodeCars, decodeNotes } from "./lib/share";
import { CarCard } from "./components/CarCard";
import { Toolbar } from "./components/Toolbar";
import { NotesDrawer } from "./components/NotesDrawer";
import { HeartIcon } from "./components/icons";

function initialCars(): Car[] {
  const shared = new URLSearchParams(window.location.search).get("c");
  if (shared) {
    const decoded = decodeCars(shared);
    if (decoded && decoded.length) return decoded;
  }
  const stored = loadCars();
  if (stored && stored.length) return stored;
  return [makeCar(), makeCar()];
}

function initialNotes(): Note[] {
  const shared = new URLSearchParams(window.location.search).get("n");
  if (shared) {
    const decoded = decodeNotes(shared);
    if (decoded && decoded.length) return decoded;
  }
  return loadNotes();
}

export default function App() {
  const [cars, setCars] = useState<Car[]>(initialCars);
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [notesOpen, setNotesOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);

  // If we arrived via a share link, persist the imported data and strip the
  // ?c=/?n= params so a refresh uses the now-saved copy.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const importedCars = !!params.get("c") && !!decodeCars(params.get("c")!)?.length;
    const importedNotes = !!params.get("n") && !!decodeNotes(params.get("n")!)?.length;
    if (importedCars || importedNotes) {
      saveCars(cars);
      saveNotes(notes);
      window.history.replaceState({}, "", window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    saveCars(cars);
  }, [cars]);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  // Reveal the notes block (so it lands in the PNG), capture, then hide it again.
  async function captureScreenshot() {
    const node = exportRef.current;
    if (!node) return;
    setExporting(true);
    try {
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
      const dataUrl = await toPng(node, { backgroundColor: "#f8fafc", pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = "car-loan-comparison.png";
      link.href = dataUrl;
      link.click();
    } finally {
      setExporting(false);
    }
  }

  const best = bestDealId(cars);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Car Loan Comparator</h1>
          <p className="text-sm text-slate-500">
            Flat-rate financing · Cashback on the loan amount · Figures in EGP
          </p>
        </header>

        <Toolbar
          cars={cars}
          notes={notes}
          onAdd={() => setCars((cs) => [...cs, makeCar()])}
          onOpenNotes={() => setNotesOpen(true)}
          onScreenshot={captureScreenshot}
          notesCount={notes.length}
        />

        <div ref={exportRef}>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                isBest={car.id === best && cars.length > 1}
                onChange={(patch) => setCars((cs) => updateCar(cs, car.id, patch))}
                onRemove={() => setCars((cs) => removeCar(cs, car.id))}
              />
            ))}
          </div>

          {/* Notes summary for print and screenshot exports — hidden on screen
              (notes live in the drawer), shown on paper and while capturing. */}
          {notes.length > 0 && (
            <section
              className={`${exporting ? "block" : "hidden"} mt-8 rounded-2xl border border-slate-200 bg-white p-5 print:block`}
            >
              <h2 className="mb-3 text-lg font-semibold text-slate-900">Notes</h2>
              <ul className="flex flex-col gap-3">
                {notes.map((note) => (
                  <li key={note.id}>
                    <p className="text-sm font-semibold text-slate-800">
                      {note.title || "Untitled note"}
                    </p>
                    {note.description && (
                      <p className="whitespace-pre-wrap text-sm text-slate-600">{note.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      <footer className="py-6 text-center text-sm text-slate-400">
        <p>© {new Date().getFullYear()} All rights reserved.</p>
        <p className="mt-1 flex items-center justify-center gap-1">
          Made with <HeartIcon className="h-4 w-4 text-rose-500" /> by Yehia Deraz
        </p>
      </footer>

      <NotesDrawer
        open={notesOpen}
        notes={notes}
        onAdd={() => setNotes((ns) => [...ns, makeNote()])}
        onChange={(id, patch) => setNotes((ns) => updateNote(ns, id, patch))}
        onRemove={(id) => setNotes((ns) => removeNote(ns, id))}
        onClose={() => setNotesOpen(false)}
      />
    </div>
  );
}

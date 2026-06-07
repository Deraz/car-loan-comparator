import { useState, type RefObject } from "react";
import type { Car } from "../types";
import { encodeCars } from "../lib/share";
import { toPng } from "html-to-image";

interface Props {
  cars: Car[];
  cardsRef: RefObject<HTMLDivElement>;
  onAdd: () => void;
}

export function Toolbar({ cars, cardsRef, onAdd }: Props) {
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2000);
  }

  async function handleShare() {
    const url = `${window.location.origin}${window.location.pathname}?c=${encodeCars(cars)}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Share link copied to clipboard");
    } catch {
      showToast("Could not copy link");
    }
  }

  async function handleScreenshot() {
    if (!cardsRef.current) return;
    try {
      const dataUrl = await toPng(cardsRef.current, { backgroundColor: "#f8fafc", pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = "car-loan-comparison.png";
      link.href = dataUrl;
      link.click();
    } catch {
      showToast("Screenshot failed");
    }
  }

  const btn = "rounded-lg px-4 py-2 text-sm font-medium";
  const primary = `${btn} bg-slate-900 text-white hover:bg-slate-700`;
  const ghost = `${btn} border border-slate-300 bg-white text-slate-700 hover:bg-slate-100`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={onAdd} className={primary}>+ Add car</button>
      <button onClick={handleShare} className={ghost}>Share</button>
      <button onClick={() => window.print()} className={ghost}>Print</button>
      <button onClick={handleScreenshot} className={ghost}>Screenshot</button>
      {toast && (
        <span className="ml-2 rounded-md bg-emerald-100 px-3 py-1 text-sm text-emerald-800">
          {toast}
        </span>
      )}
    </div>
  );
}

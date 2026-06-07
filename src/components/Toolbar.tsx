import type { RefObject } from "react";
import type { Car } from "../types";

interface Props {
  cars: Car[];
  cardsRef: RefObject<HTMLDivElement>;
  onAdd: () => void;
}

export function Toolbar({ onAdd }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={onAdd}
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        + Add car
      </button>
    </div>
  );
}

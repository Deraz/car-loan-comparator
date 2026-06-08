import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toolbar } from "./Toolbar";
import type { Car, Note } from "../types";
import { decodeCars, decodeNotes } from "../lib/share";

const cars: Car[] = [
  { id: "a", name: "BMW", price: 1_500_000, downPayment: 40, years: 4, insurance: false },
];
const notes: Note[] = [{ id: "n1", title: "Budget", description: "Max 1.5M" }];

function renderToolbar(overrides: Partial<Parameters<typeof Toolbar>[0]> = {}) {
  return render(
    <Toolbar
      cars={cars}
      notes={[]}
      onAdd={() => {}}
      onOpenNotes={() => {}}
      onScreenshot={() => {}}
      notesCount={0}
      {...overrides}
    />,
  );
}

describe("Toolbar", () => {
  beforeEach(() => {
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
  });

  it("copies a share URL containing the encoded cars", async () => {
    renderToolbar();
    await userEvent.click(screen.getByRole("button", { name: /share/i }));
    const written = (navigator.clipboard.writeText as ReturnType<typeof vi.fn>).mock.calls[0][0] as string;
    const url = new URL(written);
    expect(decodeCars(url.searchParams.get("c")!)).toEqual(cars);
    expect(url.searchParams.get("n")).toBeNull(); // no notes → no n param
  });

  it("includes notes in the share URL when there are notes", async () => {
    renderToolbar({ notes });
    await userEvent.click(screen.getByRole("button", { name: /share/i }));
    const written = (navigator.clipboard.writeText as ReturnType<typeof vi.fn>).mock.calls[0][0] as string;
    const url = new URL(written);
    expect(decodeCars(url.searchParams.get("c")!)).toEqual(cars);
    expect(decodeNotes(url.searchParams.get("n")!)).toEqual(notes);
  });

  it("renders Add, Share, Print, Screenshot, and Notes buttons", () => {
    renderToolbar();
    expect(screen.getByRole("button", { name: /add car/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /share/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /print/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /screenshot/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /notes/i })).toBeInTheDocument();
  });

  it("calls onScreenshot when the Screenshot button is clicked", async () => {
    const onScreenshot = vi.fn();
    renderToolbar({ onScreenshot });
    await userEvent.click(screen.getByRole("button", { name: /screenshot/i }));
    expect(onScreenshot).toHaveBeenCalledOnce();
  });

  it("calls onOpenNotes when the Notes button is clicked", async () => {
    const onOpenNotes = vi.fn();
    renderToolbar({ onOpenNotes, notesCount: 2 });
    await userEvent.click(screen.getByRole("button", { name: /notes/i }));
    expect(onOpenNotes).toHaveBeenCalledOnce();
  });
});

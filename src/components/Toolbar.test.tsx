import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { Toolbar } from "./Toolbar";
import type { Car } from "../types";
import { decodeCars } from "../lib/share";

const cars: Car[] = [
  { id: "a", name: "BMW", price: 1_500_000, downPayment: 40, years: 4, insurance: false },
];

describe("Toolbar", () => {
  beforeEach(() => {
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
  });

  it("copies a share URL containing the encoded cars", async () => {
    render(<Toolbar cars={cars} cardsRef={createRef()} onAdd={() => {}} />);
    await userEvent.click(screen.getByRole("button", { name: /share/i }));
    const written = (navigator.clipboard.writeText as ReturnType<typeof vi.fn>).mock.calls[0][0] as string;
    const param = new URL(written).searchParams.get("c")!;
    expect(decodeCars(param)).toEqual(cars);
  });

  it("renders Add, Share, Print, and Screenshot buttons", () => {
    render(<Toolbar cars={cars} cardsRef={createRef()} onAdd={() => {}} />);
    expect(screen.getByRole("button", { name: /add car/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /share/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /print/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /screenshot/i })).toBeInTheDocument();
  });
});

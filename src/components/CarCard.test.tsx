import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { useState } from "react";
import userEvent from "@testing-library/user-event";
import { CarCard } from "./CarCard";
import type { Car } from "../types";

const car: Car = { id: "a", name: "BMW", price: 1_500_000, downPayment: 40, years: 4, insurance: false };

describe("CarCard", () => {
  it("shows the computed monthly installment", () => {
    render(<CarCard car={car} isBest={false} onChange={() => {}} onRemove={() => {}} />);
    expect(screen.getByText("13.46%")).toBeInTheDocument();
    expect(screen.getByText(/28,845/)).toBeInTheDocument();
  });

  it("disables insurance at 60% down payment", () => {
    render(<CarCard car={{ ...car, downPayment: 60 }} isBest={false} onChange={() => {}} onRemove={() => {}} />);
    expect(screen.getByLabelText(/obligatory insurance/i)).toBeDisabled();
    expect(screen.getByText(/not available at 60/i)).toBeInTheDocument();
  });

  it("calls onChange when price changes", async () => {
    const onChange = vi.fn();
    // Use a stateful wrapper so the controlled input actually reflects updates;
    // without it the input re-renders to the original value after every keystroke
    // and the last call ends up with '1500000' + last-typed-char instead of the
    // full typed value.
    function Wrapper() {
      const [c, setC] = useState(car);
      return (
        <CarCard
          car={c}
          isBest={false}
          onChange={(patch) => { setC((prev) => ({ ...prev, ...patch })); onChange(patch); }}
          onRemove={() => {}}
        />
      );
    }
    render(<Wrapper />);
    const input = screen.getByLabelText(/price/i);
    await userEvent.clear(input);
    await userEvent.type(input, "2000000");
    expect(onChange).toHaveBeenLastCalledWith({ price: 2000000 });
  });

  it("calls onRemove when the remove button is clicked", async () => {
    const onRemove = vi.fn();
    render(<CarCard car={car} isBest={false} onChange={() => {}} onRemove={onRemove} />);
    await userEvent.click(screen.getByRole("button", { name: /remove car/i }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("shows a validation message and no results block for non-positive price", () => {
    render(<CarCard car={{ ...car, price: 0 }} isBest={false} onChange={() => {}} onRemove={() => {}} />);
    expect(screen.getByText(/enter a price/i)).toBeInTheDocument();
    expect(screen.queryByText(/total paid/i)).toBeNull();
  });

  it("renders a best-deal badge when isBest is true", () => {
    render(<CarCard car={car} isBest={true} onChange={() => {}} onRemove={() => {}} />);
    expect(screen.getByText(/best deal/i)).toBeInTheDocument();
  });
});

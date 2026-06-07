import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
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
    render(<CarCard car={car} isBest={false} onChange={onChange} onRemove={() => {}} />);
    const input = screen.getByLabelText(/price/i);
    await userEvent.clear(input);
    await userEvent.type(input, "2000000");
    expect(onChange).toHaveBeenCalled();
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

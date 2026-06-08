import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { encodeCars, encodeNotes } from "./lib/share";
import type { Car, Note } from "./types";

describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  it("seeds two cars on first visit", () => {
    render(<App />);
    expect(screen.getAllByLabelText(/price/i)).toHaveLength(2);
  });

  it("adds a car when '+ Add car' is clicked", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: /add car/i }));
    expect(screen.getAllByLabelText(/price/i)).toHaveLength(3);
  });

  it("persists cars to localStorage", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: /add car/i }));
    expect(JSON.parse(localStorage.getItem("car-loan-comparator:cars:v1")!)).toHaveLength(3);
  });

  it("imports cars from a ?c= share URL, persists them, and strips the param", () => {
    const shared: Car[] = [
      { id: "s1", name: "Shared BMW", price: 1_750_000, downPayment: 50, years: 6, insurance: false },
    ];
    window.history.replaceState({}, "", `/?c=${encodeCars(shared)}`);
    render(<App />);

    expect(screen.getAllByLabelText(/price/i)).toHaveLength(1);
    expect(screen.getByDisplayValue("1750000")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("car-loan-comparator:cars:v1")!)).toEqual(shared);
    expect(window.location.search).toBe("");
  });

  it("falls back to seeded cars when the share URL is garbage (no crash)", () => {
    window.history.replaceState({}, "", "/?c=not-valid-base64!!!");
    render(<App />);
    expect(screen.getAllByLabelText(/price/i)).toHaveLength(2);
  });

  it("opens the notes drawer and persists an added note", async () => {
    render(<App />);
    // drawer starts closed
    expect(screen.queryByRole("dialog", { name: /notes/i })).toBeNull();

    await userEvent.click(screen.getByRole("button", { name: /notes/i }));
    expect(screen.getByRole("dialog", { name: /notes/i })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /add note/i }));
    await userEvent.type(screen.getByLabelText(/note title/i), "Budget");

    const stored = JSON.parse(localStorage.getItem("car-loan-comparator:notes:v1")!);
    expect(stored).toHaveLength(1);
    expect(stored[0].title).toBe("Budget");
  });

  it("imports both cars and notes from a share URL with ?c= and ?n=", () => {
    const sharedCars: Car[] = [
      { id: "s1", name: "Shared", price: 1_000_000, downPayment: 40, years: 4, insurance: false },
    ];
    const sharedNotes: Note[] = [{ id: "sn1", title: "Pref", description: "diesel only" }];
    window.history.replaceState(
      {},
      "",
      `/?c=${encodeCars(sharedCars)}&n=${encodeNotes(sharedNotes)}`,
    );
    render(<App />);

    expect(JSON.parse(localStorage.getItem("car-loan-comparator:cars:v1")!)).toEqual(sharedCars);
    expect(JSON.parse(localStorage.getItem("car-loan-comparator:notes:v1")!)).toEqual(sharedNotes);
    expect(window.location.search).toBe("");
  });
});

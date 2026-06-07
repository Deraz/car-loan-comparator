import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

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
});

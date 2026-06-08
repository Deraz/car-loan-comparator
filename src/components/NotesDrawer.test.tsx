import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NotesDrawer } from "./NotesDrawer";
import type { Note } from "../types";

const notes: Note[] = [{ id: "n1", title: "Budget", description: "Max 1.5M" }];

function noop() {}

describe("NotesDrawer", () => {
  it("is hidden from the accessibility tree when closed", () => {
    render(
      <NotesDrawer open={false} notes={notes} onAdd={noop} onChange={noop} onRemove={noop} onClose={noop} />,
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("shows the notes when open", () => {
    render(
      <NotesDrawer open={true} notes={notes} onAdd={noop} onChange={noop} onRemove={noop} onClose={noop} />,
    );
    expect(screen.getByRole("dialog", { name: /notes/i })).toBeInTheDocument();
    expect(screen.getByDisplayValue("Budget")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Max 1.5M")).toBeInTheDocument();
  });

  it("shows an empty-state message when there are no notes", () => {
    render(
      <NotesDrawer open={true} notes={[]} onAdd={noop} onChange={noop} onRemove={noop} onClose={noop} />,
    );
    expect(screen.getByText(/no notes yet/i)).toBeInTheDocument();
  });

  it("calls onAdd when 'Add note' is clicked", async () => {
    const onAdd = vi.fn();
    render(
      <NotesDrawer open={true} notes={notes} onAdd={onAdd} onChange={noop} onRemove={noop} onClose={noop} />,
    );
    await userEvent.click(screen.getByRole("button", { name: /add note/i }));
    expect(onAdd).toHaveBeenCalledOnce();
  });

  it("calls onChange with the edited field when the title changes", async () => {
    const onChange = vi.fn();
    render(
      <NotesDrawer open={true} notes={notes} onAdd={noop} onChange={onChange} onRemove={noop} onClose={noop} />,
    );
    await userEvent.type(screen.getByLabelText(/note title/i), "!");
    expect(onChange).toHaveBeenLastCalledWith("n1", { title: "Budget!" });
  });

  it("calls onRemove when the delete button is clicked", async () => {
    const onRemove = vi.fn();
    render(
      <NotesDrawer open={true} notes={notes} onAdd={noop} onChange={noop} onRemove={onRemove} onClose={noop} />,
    );
    await userEvent.click(screen.getByRole("button", { name: /delete note/i }));
    expect(onRemove).toHaveBeenCalledWith("n1");
  });

  it("calls onClose when the close button is clicked", async () => {
    const onClose = vi.fn();
    render(
      <NotesDrawer open={true} notes={notes} onAdd={noop} onChange={noop} onRemove={noop} onClose={onClose} />,
    );
    await userEvent.click(screen.getByRole("button", { name: /close notes/i }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});

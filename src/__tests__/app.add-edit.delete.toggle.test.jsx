import { describe, test, expect } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "../App";

// helper: add a task
function addTask(label = "Write tests") {
  render(<App />);
  const input = screen.getByPlaceholderText(/add a task/i);
  fireEvent.change(input, { target: { value: label } });
  fireEvent.submit(input.closest("form"));
  return label;
}

describe("To-Do App core functions", () => {
  test("adds a todo and shows it", () => {
    const label = addTask("First task");
    expect(screen.getByText(label)).toBeInTheDocument();
  });

  test("toggles done/undone", () => {
    const label = addTask("Toggle me");
    const checkbox = screen.getByRole("checkbox", { name: new RegExp(label, "i") });
    // mark done
    fireEvent.click(checkbox);
    expect(screen.getByText(label)).toHaveStyle({ textDecoration: "line-through" });
    // undo
    fireEvent.click(checkbox);
    expect(screen.getByText(label)).not.toHaveStyle({ textDecoration: "line-through" });
  });

  test("edits an existing todo", () => {
    const label = addTask("Edit me");
    fireEvent.click(screen.getByText("Edit"));
    const editBox = screen.getByLabelText(/edit task/i);
    fireEvent.change(editBox, { target: { value: "Edited" } });
    fireEvent.click(screen.getByText("Save"));
    expect(screen.queryByText(label)).not.toBeInTheDocument();
    expect(screen.getByText("Edited")).toBeInTheDocument();
  });

  test("deletes a todo", async () => {
    const label = addTask("Delete me");
    fireEvent.click(screen.getByText("Delete"));

    // Wait for the delete animation (450 ms) to finish
    await waitForElementToBeRemoved(() => screen.queryByText(label));
  });
});
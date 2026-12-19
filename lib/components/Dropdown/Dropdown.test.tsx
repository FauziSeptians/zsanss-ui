import { render, screen, fireEvent } from "@testing-library/react";
import Dropdown from "./Dropdown";
import { describe, it, expect, vi } from "vitest";

describe("Dropdown Component", () => {
  const mockItems = [
    { key: "1", value: "Option 1" },
    { key: "2", value: "Option 2" },
  ];

  it("renders a list of items correctly", () => {
    render(<Dropdown item={mockItems} onClick={vi.fn()} />);
    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
  });

  it("calls onClick and setValueLabel when an item is clicked", () => {
    const handleClick = vi.fn();
    const setValueLabel = vi.fn();
    const setIsOpen = vi.fn();

    render(
      <Dropdown
        item={mockItems}
        onClick={handleClick}
        setValueLabel={setValueLabel}
        setIsOpenDropdown={setIsOpen}
      />
    );

    fireEvent.click(screen.getByText("Option 1"));
    expect(handleClick).toHaveBeenCalledWith(mockItems[0]);
    expect(setValueLabel).toHaveBeenCalledWith(mockItems[0]);
    expect(setIsOpen).toHaveBeenCalledWith(false);
  });

  it("highlights the selected item correctly", () => {
    render(<Dropdown item={mockItems} valueLabel={mockItems[0]} onClick={vi.fn()} />);
    // According to implementation, isHighlight adds !bg-primary !text-white to the button
    const button = screen.getByText("Option 1").closest("button");
    expect(button).toHaveClass("!bg-primary");
  });

  it("shows 'No data' message when item list is empty", () => {
    render(<Dropdown item={[]} onClick={vi.fn()} />);
    expect(screen.getByText("No data")).toBeInTheDocument();
  });
});

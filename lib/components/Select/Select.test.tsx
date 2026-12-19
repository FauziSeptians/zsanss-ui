import { render, screen, fireEvent } from "@testing-library/react";
import Select from "./index";
import { describe, it, expect, vi } from "vitest";

describe("Select Component", () => {
  const mockOptions = [
    { id: 1, name: "Option 1" },
    { id: 2, name: "Option 2" },
  ];

  it("renders trigger and opens options on click", async () => {
    const onChange = vi.fn();
    const setQuery = vi.fn();

    render(
      <Select value={null} onChange={onChange} setQuery={setQuery}>
        <Select.Input 
          displayValue={(item: any) => item?.name || ""} 
          onChange={(e) => setQuery(e.target.value)} 
          placeholder="Search items..."
        />
        <Select.List>
          {mockOptions.map((opt) => (
            <Select.Option key={opt.id} item={opt} label={opt.name} />
          ))}
        </Select.List>
      </Select>
    );

    const input = screen.getByPlaceholderText("Search items...");
    expect(input).toBeInTheDocument();

    fireEvent.click(input);

    // After clicking, options should be visible
    expect(await screen.findByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
  });

  it("calls onChange when an option is clicked", async () => {
    const onChange = vi.fn();
    const setQuery = vi.fn();

    render(
      <Select value={null} onChange={onChange} setQuery={setQuery}>
        <Select.Input displayValue={(i) => i?.name} onChange={vi.fn()} />
        <Select.List>
          {mockOptions.map((opt) => (
            <Select.Option key={opt.id} item={opt} label={opt.name} />
          ))}
        </Select.List>
      </Select>
    );

    fireEvent.click(screen.getByRole("combobox"));
    const option1 = await screen.findByText("Option 1");
    fireEvent.click(option1);

    expect(onChange).toHaveBeenCalledWith(mockOptions[0]);
  });
});

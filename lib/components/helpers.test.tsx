import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { CopyableField } from "./CopyableField";
import { CountdownTimer } from "./CountdownTimer";
import { CurrencyInput } from "./CurrencyInput";
import { MultiSelect } from "./MultiSelect";
import { ToggleGroup } from "./ToggleGroup";

describe("Freelance Helper Components (v2 native)", () => {
  it("renders CopyableField with read-only value and Copy button", () => {
    render(<CopyableField value="8801234567890" />);
    expect(screen.getByDisplayValue("8801234567890")).toHaveAttribute("readonly");
    expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
  });

  it("renders CountdownTimer formatted as MM:SS", () => {
    render(<CountdownTimer seconds={75} paused />);
    expect(screen.getByRole("timer")).toHaveTextContent("01:15");
  });

  it("formats CurrencyInput and emits numeric value", () => {
    const onValueChange = vi.fn();
    render(<CurrencyInput value={1500000} onValueChange={onValueChange} />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveValue("1.500.000");
    fireEvent.change(input, { target: { value: "250000" } });
    expect(onValueChange).toHaveBeenCalledWith(250000);
  });

  it("toggles MultiSelect options as removable tags", () => {
    const onValueChange = vi.fn();
    render(
      <MultiSelect
        options={[
          { value: "react", label: "React" },
          { value: "vue", label: "Vue" },
        ]}
        defaultValue={["react"]}
        onValueChange={onValueChange}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: /React/i }));
    fireEvent.click(screen.getByRole("option", { name: "Vue" }));
    expect(onValueChange).toHaveBeenCalledWith(["react", "vue"]);
  });

  it("switches active option in ToggleGroup", () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup
        defaultValue="weekly"
        onValueChange={onValueChange}
        items={[
          { value: "daily", label: "Daily" },
          { value: "weekly", label: "Weekly" },
        ]}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "Daily" }));
    expect(onValueChange).toHaveBeenCalledWith("daily");
  });
});

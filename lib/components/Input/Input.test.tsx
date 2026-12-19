import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Input } from "./index";

describe("Input Component (v2)", () => {
  it("renders input with placeholder and handles changes", () => {
    const onChange = vi.fn();
    render(<Input placeholder="Email" onChange={onChange} />);
    const input = screen.getByPlaceholderText("Email");
    fireEvent.change(input, { target: { value: "user@example.com" } });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(input).toHaveAttribute("data-slot", "input");
  });

  it("sets aria-invalid when invalid prop is true", () => {
    render(<Input invalid placeholder="Name" />);
    expect(screen.getByPlaceholderText("Name")).toHaveAttribute("aria-invalid", "true");
  });
});

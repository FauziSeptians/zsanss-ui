import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Button } from "./index";

describe("Button Component (v2)", () => {
  it("renders children and triggers onClick", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    const btn = screen.getByRole("button", { name: "Click me" });
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(btn).toHaveAttribute("data-slot", "button");
  });

  it("supports loading state with aria-busy and spinner", () => {
    render(<Button loading>Saving</Button>);
    const btn = screen.getByRole("button", { name: /saving/i });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("applies variant, size, and radius classes", () => {
    render(
      <Button variant="outline" size="lg" radius="full">
        Outline
      </Button>
    );
    const btn = screen.getByRole("button", { name: "Outline" });
    expect(btn).toHaveClass("border", "border-border", "h-10", "rounded-full");
  });
});

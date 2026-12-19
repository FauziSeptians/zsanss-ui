import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Spinner } from "./index";

describe("Spinner Component (v2)", () => {
  it("renders accessible svg spinner with default label", () => {
    render(<Spinner size="lg" />);
    const spinner = screen.getByRole("status", { name: "Loading..." });
    expect(spinner).toHaveClass("animate-spin", "h-6", "w-6");
  });
});

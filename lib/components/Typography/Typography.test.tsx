import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Typography } from "./index";

describe("Typography Component (v2)", () => {
  it("renders heading level correctly", () => {
    render(<Typography.Title level={1}>Heading</Typography.Title>);
    expect(screen.getByRole("heading", { level: 1, name: "Heading" })).toBeInTheDocument();
  });

  it("renders muted text with custom tag", () => {
    render(
      <Typography.Text as="span" variant="muted" size="xs">
        Helper
      </Typography.Text>
    );
    const el = screen.getByText("Helper");
    expect(el.tagName).toBe("SPAN");
    expect(el).toHaveClass("text-muted-foreground", "text-xs");
  });
});

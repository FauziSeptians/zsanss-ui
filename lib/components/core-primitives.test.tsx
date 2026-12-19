import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Label } from "./Label";
import { Badge } from "./Badge";
import { Alert } from "./Alert";
import { Separator } from "./Separator";
import { Skeleton } from "./Skeleton";

describe("New Core Primitives (v2)", () => {
  it("renders Label with required indicator", () => {
    render(<Label htmlFor="email" required>Email</Label>);
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
  });

  it("renders Badge with status variant", () => {
    render(<Badge variant="success">Paid</Badge>);
    expect(screen.getByText("Paid")).toHaveClass("text-success");
  });

  it("renders Alert with role alert", () => {
    render(
      <Alert variant="destructive">
        <Alert.Title>Error</Alert.Title>
        <Alert.Description>Something went wrong</Alert.Description>
      </Alert>
    );
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("renders Separator with semantic orientation when not decorative", () => {
    render(<Separator orientation="vertical" decorative={false} />);
    expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical");
  });

  it("renders Skeleton as aria-hidden pulse placeholder", () => {
    const { container } = render(<Skeleton className="h-4 w-24" />);
    const el = container.querySelector('[data-slot="skeleton"]');
    expect(el).toHaveClass("animate-pulse", "h-4", "w-24");
    expect(el).toHaveAttribute("aria-hidden", "true");
  });
});

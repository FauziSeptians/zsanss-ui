import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Input } from "@/components/Input";
import {
  ConfirmDialog,
  FilterToolbar,
  FormField,
  PricingCard,
  SearchBar,
  UserProfile,
} from "./index";

describe("Molecules (v2 Atomic Design)", () => {
  it("renders FormField with label, required mark, and error", () => {
    render(
      <FormField label="Email" htmlFor="email" required error="Email is required">
        <Input id="email" invalid />
      </FormField>
    );
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Email is required");
  });

  it("handles SearchBar input and clear button", () => {
    const onChange = vi.fn();
    render(<SearchBar value="dashboard" onChange={onChange} />);
    fireEvent.click(screen.getByLabelText("Clear search"));
    expect(onChange).toHaveBeenCalledWith("");
  });

  it("renders UserProfile and FilterToolbar", () => {
    render(
      <>
        <UserProfile name="Fauzi Septians" subtitle="Admin" />
        <FilterToolbar left={<span>Left</span>} right={<button>Add</button>} />
      </>
    );
    expect(screen.getByText("FS")).toBeInTheDocument();
    expect(screen.getByText("Fauzi Septians")).toBeInTheDocument();
    expect(screen.getByText("Add")).toBeInTheDocument();
  });

  it("fires onConfirm in ConfirmDialog", () => {
    const onConfirm = vi.fn();
    render(
      <ConfirmDialog
        open
        onOpenChange={vi.fn()}
        title="Delete project?"
        confirmLabel="Delete"
        destructive
        onConfirm={onConfirm}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("renders PricingCard and triggers onSelectPlan", () => {
    const onSelectPlan = vi.fn();
    render(
      <PricingCard
        title="Pro"
        price="Rp 15jt"
        badge="Popular"
        highlighted
        features={["Full dashboard", "Dark mode"]}
        onSelectPlan={onSelectPlan}
      />
    );
    expect(screen.getByText("Popular")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Choose Plan" }));
    expect(onSelectPlan).toHaveBeenCalledTimes(1);
  });
});

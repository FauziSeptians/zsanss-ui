import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Accordion } from "./Accordion";
import { Avatar } from "./Avatar";
import { Breadcrumb } from "./Breadcrumb";
import { Calendar } from "./Calendar";
import { Checkbox } from "./Checkbox";
import { CopyButton } from "./CopyButton";
import { DropdownMenu } from "./DropdownMenu";
import { EmptyState } from "./EmptyState";
import { Progress } from "./Progress";
import { RadioGroup } from "./RadioGroup";
import { StatCard } from "./StatCard";
import { Switch } from "./Switch";
import { Textarea } from "./Textarea";
import { ToastProvider, useToast } from "./Toast";
import { Tooltip } from "./Tooltip";

describe("v2 Additions — Form & Feedback", () => {
  it("renders Textarea with invalid state", () => {
    render(<Textarea invalid placeholder="Notes" />);
    expect(screen.getByPlaceholderText("Notes")).toHaveAttribute("aria-invalid", "true");
  });

  it("toggles Checkbox and Switch", () => {
    const onCheckedChange = vi.fn();
    render(
      <>
        <Checkbox label="Agree" />
        <Switch aria-label="Notifications" onCheckedChange={onCheckedChange} />
      </>
    );
    const cb = screen.getByLabelText("Agree");
    fireEvent.click(cb);
    expect(cb).toBeChecked();

    const sw = screen.getByRole("switch", { name: "Notifications" });
    fireEvent.click(sw);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("selects RadioGroup option", () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup defaultValue="a" onValueChange={onValueChange}>
        <RadioGroup.Item value="a" label="Option A" />
        <RadioGroup.Item value="b" label="Option B" />
      </RadioGroup>
    );
    fireEvent.click(screen.getByLabelText("Option B"));
    expect(onValueChange).toHaveBeenCalledWith("b");
  });

  it("renders Avatar fallback, Tooltip, StatCard, Progress, Breadcrumb, EmptyState", () => {
    render(
      <>
        <Avatar fallback="FS" />
        <Tooltip content="Hint"><button>Info</button></Tooltip>
        <StatCard label="Revenue" value="Rp 42jt" delta="+18%" trend="up" />
        <Progress value={60} />
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Docs" }]} />
        <EmptyState title="No items" />
      </>
    );
    expect(screen.getByText("FS")).toBeInTheDocument();
    expect(screen.getByRole("tooltip")).toHaveTextContent("Hint");
    expect(screen.getByText("Rp 42jt")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "60");
    expect(screen.getByText("Docs")).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("No items")).toBeInTheDocument();
  });

  it("triggers Toast pill notification", () => {
    function Demo() {
      const { toast } = useToast();
      return <button onClick={() => toast("Saved!", "success")}>Notify</button>;
    }
    render(
      <ToastProvider>
        <Demo />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Notify"));
    expect(screen.getByText("Saved!")).toBeInTheDocument();
  });

  it("updates CopyButton label after click", () => {
    render(<CopyButton value="hello" />);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(screen.getByRole("button", { name: /Copied/i })).toBeInTheDocument();
  });
});

describe("v2 Additions — Accordion, DropdownMenu, Calendar", () => {
  it("toggles Accordion +/- indicator and aria-expanded", () => {
    render(
      <Accordion>
        <Accordion.Item value="q1" title="FAQ 1">Answer 1</Accordion.Item>
      </Accordion>
    );
    const btn = screen.getByRole("button", { name: /FAQ 1/i });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    expect(btn).toHaveTextContent("−");
  });

  it("filters DropdownMenu items with search input", () => {
    const onSelect = vi.fn();
    render(
      <DropdownMenu
        trigger="Clients"
        searchable
        items={[
          { value: "1", label: "Alpha Corp" },
          { value: "2", label: "Beta Studio" },
        ]}
        onSelect={onSelect}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: "Clients" }));
    fireEvent.change(screen.getByPlaceholderText("Search..."), {
      target: { value: "Beta" },
    });
    expect(screen.queryByText("Alpha Corp")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("Beta Studio"));
    expect(onSelect).toHaveBeenCalledWith({ value: "2", label: "Beta Studio" });
  });

  it("selects date range in Calendar", () => {
    const onRangeChange = vi.fn();
    render(
      <Calendar
        mode="range"
        defaultYear={2026}
        defaultMonth={11}
        onRangeChange={onRangeChange}
      />
    );
    fireEvent.click(screen.getByLabelText("2026-12-10"));
    fireEvent.click(screen.getByLabelText("2026-12-15"));
    expect(onRangeChange).toHaveBeenLastCalledWith({
      start: "2026-12-10",
      end: "2026-12-15",
    });
  });
});

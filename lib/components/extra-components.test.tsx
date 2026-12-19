import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Slider } from "./Slider";
import { Rating } from "./Rating";
import { Tag } from "./Tag";
import { StatusDot } from "./StatusDot";
import { Kbd } from "./Kbd";
import { Stepper } from "./Stepper";
import { Timeline } from "./Timeline";
import { CommandPalette } from "./CommandPalette";
import { ImageLightbox } from "./ImageLightbox";
import { NotificationBell } from "./NotificationBell";

describe("Extended UI Components (v2 native)", () => {
  it("renders Slider and emits numeric value", () => {
    const onValueChange = vi.fn();
    render(<Slider defaultValue={20} onValueChange={onValueChange} />);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "75" } });
    expect(onValueChange).toHaveBeenCalledWith(75);
  });

  it("handles Rating selection", () => {
    const onValueChange = vi.fn();
    render(<Rating onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "4 stars" }));
    expect(onValueChange).toHaveBeenCalledWith(4);
  });

  it("renders removable Tag, StatusDot, and Kbd", () => {
    const onRemove = vi.fn();
    render(
      <>
        <Tag onRemove={onRemove}>React</Tag>
        <StatusDot tone="online" pulse label="Live" />
        <Kbd>Ctrl + K</Kbd>
      </>
    );
    fireEvent.click(screen.getByLabelText("Remove tag"));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Live")).toBeInTheDocument();
    expect(screen.getByText("Ctrl + K")).toBeInTheDocument();
  });

  it("renders Stepper and Timeline", () => {
    render(
      <>
        <Stepper
          currentStep={1}
          steps={[
            { id: "1", label: "Account" },
            { id: "2", label: "Payment" },
          ]}
        />
        <Timeline items={[{ id: "t1", title: "Deployed", time: "2m ago" }]} />
      </>
    );
    expect(screen.getByText("Payment")).toBeInTheDocument();
    expect(screen.getByText("Deployed")).toBeInTheDocument();
  });

  it("filters and runs items in CommandPalette", () => {
    const onSelect = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <CommandPalette
        open
        onOpenChange={onOpenChange}
        items={[
          { id: "1", label: "Open Dashboard", onSelect },
          { id: "2", label: "Create Invoice", onSelect: vi.fn() },
        ]}
      />
    );
    fireEvent.change(screen.getByPlaceholderText("Type a command or search..."), {
      target: { value: "dash" },
    });
    fireEvent.click(screen.getByText("Open Dashboard"));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("opens and closes ImageLightbox", () => {
    render(<ImageLightbox src="/demo.png" alt="Receipt" caption="Invoice #204" />);
    fireEvent.click(screen.getByRole("button", { name: "Receipt" }));
    expect(screen.getByRole("dialog", { name: "Receipt" })).toBeInTheDocument();
    expect(screen.getByText("Invoice #204")).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows unread count and opens NotificationBell popover", () => {
    const onMarkAllRead = vi.fn();
    render(
      <NotificationBell
        items={[
          { id: "1", title: "Payment received", read: false },
          { id: "2", title: "Welcome", read: true },
        ]}
        onMarkAllRead={onMarkAllRead}
      />
    );
    fireEvent.click(screen.getByLabelText("Notifications (1 unread)"));
    expect(screen.getByText("Payment received")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Mark all read"));
    expect(onMarkAllRead).toHaveBeenCalledTimes(1);
  });
});

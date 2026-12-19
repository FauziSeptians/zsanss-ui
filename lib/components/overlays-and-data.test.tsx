import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Dialog } from "./Dialog";
import { Drawer } from "./Drawer/Drawer";
import { Tabs } from "./Tabs";
import { Pagination } from "./Pagination";
import { PinInput } from "./PinInput";
import { Select } from "./Select";
import { DataTable } from "./Table";

describe("Dialog (v2 native)", () => {
  it("opens via trigger and closes via Escape", () => {
    render(
      <Dialog>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Confirm</Dialog.Title>
            <Dialog.Description>Proceed with action?</Dialog.Description>
          </Dialog.Header>
        </Dialog.Content>
      </Dialog>
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("Open"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Confirm")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Drawer (v2 native)", () => {
  it("opens with specified direction and closes on button click", () => {
    render(
      <Drawer direction="right">
        <Drawer.Trigger>Open Drawer</Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>Filters</Drawer.Title>
          <Drawer.Close>Close Drawer</Drawer.Close>
        </Drawer.Content>
      </Drawer>
    );

    fireEvent.click(screen.getByText("Open Drawer"));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("data-direction", "right");

    fireEvent.click(screen.getByText("Close Drawer"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Tabs (v2 native)", () => {
  it("switches panels on trigger click", () => {
    render(
      <Tabs defaultValue="one">
        <Tabs.List>
          <Tabs.Trigger value="one">Tab One</Tabs.Trigger>
          <Tabs.Trigger value="two">Tab Two</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="one">Panel One</Tabs.Content>
        <Tabs.Content value="two">Panel Two</Tabs.Content>
      </Tabs>
    );

    expect(screen.getByText("Panel One")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Tab Two"));
    expect(screen.getByText("Panel Two")).toBeInTheDocument();
    expect(screen.queryByText("Panel One")).not.toBeInTheDocument();
  });
});

describe("Pagination (v2 native)", () => {
  it("calls onPageChange and disables Prev on page 1", () => {
    const onPageChange = vi.fn();
    render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
    expect(screen.getByLabelText("Previous page")).toBeDisabled();
    fireEvent.click(screen.getByLabelText("Next page"));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });
});

describe("PinInput (v2 native)", () => {
  it("fires onComplete when all digits are filled", () => {
    const onComplete = vi.fn();
    render(<PinInput length={4} onComplete={onComplete} />);
    const inputs = screen.getAllByRole("textbox");
    fireEvent.change(inputs[0], { target: { value: "1234" } });
    expect(onComplete).toHaveBeenCalledWith("1234");
  });
});

describe("Select (v2 native)", () => {
  it("opens, filters when searchable, and selects an option", () => {
    const onValueChange = vi.fn();
    render(
      <Select
        searchable
        placeholder="Choose..."
        options={[
          { value: "react", label: "React" },
          { value: "vue", label: "Vue" },
        ]}
        onValueChange={onValueChange}
      />
    );

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.change(screen.getByPlaceholderText("Search..."), {
      target: { value: "vu" },
    });
    expect(screen.queryByText("React")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("Vue"));
    expect(onValueChange).toHaveBeenCalledWith("vue");
  });
});

describe("DataTable (v2 native)", () => {
  it("renders typed rows and empty state", () => {
    const { rerender } = render(
      <DataTable
        columns={[{ key: "name", header: "Name", accessorKey: "name" }]}
        data={[{ name: "Alpha" }, { name: "Beta" }]}
      />
    );
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Beta")).toBeInTheDocument();

    rerender(
      <DataTable
        columns={[{ key: "name", header: "Name", accessorKey: "name" }]}
        data={[]}
        emptyMessage="Empty list"
      />
    );
    expect(screen.getByText("Empty list")).toBeInTheDocument();
  });
});

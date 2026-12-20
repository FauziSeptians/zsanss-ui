import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Popover } from "../components/Popover";
import { ContextMenu } from "../components/ContextMenu";
import { Carousel } from "../components/Carousel";
import { Collapsible } from "../components/Collapsible";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { DashboardShell, CrudPage, AuthLayout, PricingSection } from "./index";

describe("Opsi A — Popover, ContextMenu, Carousel, Collapsible", () => {
  it("opens Popover on trigger click and closes on Escape", () => {
    render(
      <Popover trigger={<Button>Open Popover</Button>}>
        <div>Popover Body</div>
      </Popover>
    );
    fireEvent.click(screen.getByText("Open Popover"));
    expect(screen.getByText("Popover Body")).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByText("Popover Body")).not.toBeInTheDocument();
  });

  it("opens ContextMenu on right-click and triggers item", () => {
    const onSelect = vi.fn();
    render(
      <ContextMenu items={[{ id: "edit", label: "Edit Item", onSelect }]}>
        <div>Target Zone</div>
      </ContextMenu>
    );
    fireEvent.contextMenu(screen.getByText("Target Zone"));
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit Item" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("renders Carousel slides and controls", () => {
    render(<Carousel items={[<div>Slide 1</div>, <div>Slide 2</div>]} />);
    expect(screen.getByText("Slide 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Next slide")).toBeInTheDocument();
  });

  it("toggles Collapsible aria-expanded", () => {
    render(<Collapsible trigger="Details">Hidden info</Collapsible>);
    const btn = screen.getByRole("button", { name: /Details/i });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
  });
});

describe("Opsi B — Composed Page Templates", () => {
  it("renders DashboardShell with nav, title, user, and children", () => {
    render(
      <DashboardShell
        brand="Zsanss"
        title="Overview"
        navItems={[{ id: "1", label: "Home", active: true }]}
        user={{ name: "Fauzi Septians", subtitle: "Admin" }}
      >
        <div>Dashboard Content</div>
      </DashboardShell>
    );
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Fauzi Septians")).toBeInTheDocument();
    expect(screen.getByText("Dashboard Content")).toBeInTheDocument();
  });

  it("renders CrudPage with breadcrumbs, search, create CTA, and table", () => {
    const onCreate = vi.fn();
    render(
      <CrudPage
        title="Projects"
        breadcrumbs={[{ label: "Home" }, { label: "Projects" }]}
        onSearchChange={vi.fn()}
        onCreate={onCreate}
        columns={[{ key: "name", header: "Name", accessorKey: "name" }]}
        data={[{ name: "Portal MVP" }]}
      />
    );
    expect(screen.getByText("Portal MVP")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /\+ Add New/i }));
    expect(onCreate).toHaveBeenCalledTimes(1);
  });

  it("renders AuthLayout and PricingSection", () => {
    render(
      <>
        <AuthLayout title="Sign In" description="Welcome back">
          <Input placeholder="Email" />
        </AuthLayout>
        <PricingSection
          title="Plans"
          plans={[{ title: "Starter", price: "Rp 5jt", features: ["Fast"] }]}
          faqs={[{ id: "f1", question: "Refund?", answer: "Yes." }]}
        />
      </>
    );
    expect(screen.getByText("Sign In")).toBeInTheDocument();
    expect(screen.getByText("Starter")).toBeInTheDocument();
    expect(screen.getByText("Refund?")).toBeInTheDocument();
  });
});

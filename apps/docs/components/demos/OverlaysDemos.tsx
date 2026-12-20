import React, { useState } from "react";
import {
  Accordion,
  Badge,
  Breadcrumb,
  Button,
  Calendar,
  CommandPalette,
  CopyableField,
  CountdownTimer,
  CurrencyInput,
  DataTable,
  Dialog,
  Drawer,
  DropdownMenu,
  ImageLightbox,
  MultiSelect,
  NotificationBell,
  PinInput,
  Select,
  Stepper,
  Tabs,
  Timeline,
  ToastProvider,
  ToggleGroup,
  useToast,
} from "zsanss-ui";

export function DialogDrawerDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Dialog>
        <Dialog.Trigger asChild>
          <Button>Open Dialog</Button>
        </Dialog.Trigger>
        <Dialog.Content size="sm">
          <Dialog.Header>
            <Dialog.Title>Confirm Action</Dialog.Title>
            <Dialog.Description>Native focus-trapped dialog with Escape support.</Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <Dialog.Close asChild><Button variant="outline">Cancel</Button></Dialog.Close>
            <Dialog.Close asChild><Button>Confirm</Button></Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>

      {(["left", "right", "bottom"] as const).map((dir) => (
        <Drawer key={dir} direction={dir}>
          <Drawer.Trigger asChild>
            <Button variant="outline" className="capitalize">Drawer ({dir})</Button>
          </Drawer.Trigger>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>Drawer {dir}</Drawer.Title>
              <Drawer.Description>Zero-dependency slide-over panel.</Drawer.Description>
            </Drawer.Header>
            <Drawer.Footer>
              <Drawer.Close asChild><Button>Close</Button></Drawer.Close>
            </Drawer.Footer>
          </Drawer.Content>
        </Drawer>
      ))}
    </div>
  );
}

export function SelectDropdownDemo() {
  const [pkg, setPkg] = useState("pro");
  const [stack, setStack] = useState(["react", "ts"]);
  const [items, setItems] = useState(
    Array.from({ length: 12 }, (_, i) => ({
      value: String(i + 1),
      label: `Client Studio #${i + 1}`,
      meta: i % 2 === 0 ? "PRO" : "STARTER",
    }))
  );

  return (
    <div className="grid w-full max-w-md gap-4">
      <Select
        searchable
        value={pkg}
        onValueChange={setPkg}
        options={[
          { value: "starter", label: "Starter Landing Page" },
          { value: "pro", label: "Pro Dashboard" },
          { value: "custom", label: "Full Design System" },
        ]}
      />
      <MultiSelect
        value={stack}
        onValueChange={setStack}
        options={[
          { value: "react", label: "React" },
          { value: "ts", label: "TypeScript" },
          { value: "tw", label: "Tailwind v4" },
          { value: "next", label: "Next.js" },
        ]}
      />
      <DropdownMenu
        trigger="Infinite Scroll Clients"
        searchable
        items={items}
        hasMore={items.length < 24}
        onLoadMore={() =>
          setItems((prev) => [
            ...prev,
            ...Array.from({ length: 6 }, (_, i) => ({
              value: String(prev.length + i + 1),
              label: `Client Studio #${prev.length + i + 1}`,
              meta: "NEW",
            })),
          ])
        }
      />
    </div>
  );
}

export function TabsAccordionDemo() {
  return (
    <div className="grid w-full max-w-lg gap-5">
      <Tabs defaultValue="overview" variant="underline">
        <Tabs.List>
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="tokens">Tokens</Tabs.Trigger>
          <Tabs.Trigger value="a11y">A11y</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="overview" className="text-sm text-muted-foreground">
          Native underline tabs with ArrowLeft/ArrowRight keyboard support.
        </Tabs.Content>
        <Tabs.Content value="tokens" className="text-sm text-muted-foreground">
          Semantic CSS variables for instant client re-theming.
        </Tabs.Content>
        <Tabs.Content value="a11y" className="text-sm text-muted-foreground">
          Full WAI-ARIA roles and focus-visible rings.
        </Tabs.Content>
      </Tabs>

      <Accordion defaultValue={["q1"]}>
        <Accordion.Item value="q1" title="Zero runtime dependencies?">
          Yes — 100% native React, HTML, CSS, and ARIA without external UI libraries.
        </Accordion.Item>
        <Accordion.Item value="q2" title="White-label friendly?">
          Override --primary and --radius in CSS to match any client brand.
        </Accordion.Item>
      </Accordion>
    </div>
  );
}

export function CalendarTableDemo() {
  const [page, setPage] = useState(1);
  const [range, setRange] = useState<{ start: string | null; end: string | null }>({
    start: "2026-12-10",
    end: "2026-12-18",
  });

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[300px_1fr]">
      <div className="space-y-2">
        <Calendar mode="range" defaultYear={2026} defaultMonth={11} rangeValue={range} onRangeChange={setRange} />
        <p className="text-xs text-muted-foreground">
          Range: {range.start ?? "—"} → {range.end ?? "pick end"}
        </p>
      </div>
      <DataTable
        currentPage={page}
        totalPages={3}
        onPageChange={setPage}
        data={[
          { id: 1, name: "Company Profile", client: "PT Maju", status: "Paid" },
          { id: 2, name: "POS Dashboard", client: "Kopi ID", status: "Progress" },
        ]}
        columns={[
          { key: "name", header: "Project", accessorKey: "name" },
          { key: "client", header: "Client", accessorKey: "client" },
          {
            key: "status",
            header: "Status",
            cell: (r) => <Badge variant={r.status === "Paid" ? "success" : "warning"}>{r.status}</Badge>,
          },
        ]}
      />
    </div>
  );
}

function ToastTrigger() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" onClick={() => toast("Saved successfully", "success")}>Toast Success</Button>
      <Button size="sm" variant="destructive" onClick={() => toast("Failed to delete", "error")}>Toast Error</Button>
    </div>
  );
}

export function ExtendedNavigationDemo() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [pin, setPin] = useState("428");
  const [amount, setAmount] = useState(1500000);
  const [period, setPeriod] = useState("weekly");

  return (
    <ToastProvider>
      <div className="grid w-full max-w-xl gap-5">
        <Breadcrumb items={[{ label: "Dashboard", href: "#" }, { label: "Projects", href: "#" }, { label: "zsanss-ui" }]} />
        <Stepper
          currentStep={step}
          onStepClick={setStep}
          steps={[
            { id: "1", label: "Brief" },
            { id: "2", label: "Design" },
            { id: "3", label: "Launch" },
          ]}
        />
        <div className="flex flex-wrap items-center gap-3">
          <ToastTrigger />
          <Button size="sm" variant="outline" onClick={() => setCmdOpen(true)}>CommandPalette (Ctrl+K)</Button>
          <NotificationBell
            items={[
              { id: "1", title: "Invoice #204 paid", time: "5m ago", read: false },
              { id: "2", title: "New client message", time: "1h ago", read: true },
            ]}
          />
          <ToggleGroup
            value={period}
            onValueChange={setPeriod}
            items={[
              { value: "daily", label: "Daily" },
              { value: "weekly", label: "Weekly" },
              { value: "monthly", label: "Monthly" },
            ]}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <CurrencyInput value={amount} onValueChange={setAmount} />
          <CopyableField value="8801234567890" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <PinInput length={6} value={pin} onChange={setPin} />
          <CountdownTimer seconds={59} />
        </div>
        <Timeline
          items={[
            { id: "1", title: "DP 50% Verified", time: "2h ago", tone: "success" },
            { id: "2", title: "Staging Deployed", time: "Just now", tone: "default" },
          ]}
        />
        <ImageLightbox
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
          alt="Code preview"
          caption="Click-to-zoom ImageLightbox preview"
          className="h-28 w-48"
        />
        <CommandPalette
          open={cmdOpen}
          onOpenChange={setCmdOpen}
          items={[
            { id: "1", label: "Open Dashboard", group: "Nav", shortcut: "G D", onSelect: () => {} },
            { id: "2", label: "New Invoice", group: "Actions", shortcut: "C I", onSelect: () => {} },
          ]}
        />
      </div>
    </ToastProvider>
  );
}

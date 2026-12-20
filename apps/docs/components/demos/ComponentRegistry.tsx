import React, { useState } from "react";
import {
  Accordion,
  Alert,
  AuthLayout,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Calendar,
  Card,
  Carousel,
  Checkbox,
  Collapsible,
  CommandPalette,
  ConfirmDialog,
  ContextMenu,
  CopyableField,
  CopyButton,
  CountdownTimer,
  CrudPage,
  CurrencyInput,
  DashboardShell,
  DataTable,
  Dialog,
  Drawer,
  DropdownMenu,
  EmptyState,
  FileUpload,
  FilterToolbar,
  FormField,
  ImageLightbox,
  Input,
  Kbd,
  Label,
  MultiSelect,
  NotificationBell,
  Pagination,
  PinInput,
  Popover,
  PricingCard,
  PricingSection,
  Progress,
  RadioGroup,
  Rating,
  SearchBar,
  Select,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  StatCard,
  StatusDot,
  Stepper,
  Switch,
  Tabs,
  Tag,
  Textarea,
  Timeline,
  ToastProvider,
  ToggleGroup,
  Tooltip,
  Typography,
  UserProfile,
  useToast,
} from "zsanss-ui";

function ToastDemoInner() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" onClick={() => toast("Saved successfully", "success")}>Success</Button>
      <Button size="sm" variant="destructive" onClick={() => toast("Failed to save", "error")}>Error</Button>
      <Button size="sm" variant="outline" onClick={() => toast("Copied link", "info")}>Info</Button>
    </div>
  );
}

export function LiveDemo({ name }: { name: string }) {
  const [text, setText] = useState("");
  const [bool, setBool] = useState(true);
  const [num, setNum] = useState(60);
  const [str, setStr] = useState("pro");
  const [arr, setArr] = useState(["react", "ts"]);
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [range, setRange] = useState<{ start: string | null; end: string | null }>({
    start: "2026-12-10",
    end: "2026-12-18",
  });
  const [tags, setTags] = useState(["React", "TypeScript", "Tailwind v4"]);
  const [ddItems, setDdItems] = useState(
    Array.from({ length: 12 }, (_, i) => ({
      value: String(i + 1),
      label: `Client Studio #${i + 1}`,
      meta: i % 2 === 0 ? "PRO" : "STARTER",
    }))
  );

  switch (name) {
    case "Button":
      return (
        <div className="flex flex-wrap justify-center gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button loading>Loading</Button>
        </div>
      );
    case "Input":
      return (
        <div className="w-full max-w-sm space-y-2">
          <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="name@company.com" />
          <Input invalid placeholder="Invalid state" />
        </div>
      );
    case "Textarea":
      return <Textarea className="max-w-sm" placeholder="Write project notes..." rows={3} />;
    case "Label":
      return (
        <div className="grid w-full max-w-sm gap-1.5">
          <Label htmlFor="demo-lbl" required>Email Address</Label>
          <Input id="demo-lbl" placeholder="name@company.com" />
        </div>
      );
    case "Badge":
      return (
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="success">Paid</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="destructive">Failed</Badge>
        </div>
      );
    case "Alert":
      return (
        <div className="grid w-full max-w-md gap-3">
          <Alert>
            <Alert.Title>Heads up</Alert.Title>
            <Alert.Description>Zero runtime dependencies enabled.</Alert.Description>
          </Alert>
          <Alert variant="destructive">
            <Alert.Title>Error</Alert.Title>
            <Alert.Description>Please check required fields.</Alert.Description>
          </Alert>
        </div>
      );
    case "Avatar":
      return (
        <div className="flex items-center gap-3">
          <Avatar fallback="FS" size="sm" />
          <Avatar fallback="AN" size="md" />
          <Avatar fallback="ZS" size="lg" />
        </div>
      );
    case "Card":
      return (
        <Card className="w-full max-w-sm">
          <Card.Header>
            <Card.Title>Starter Package</Card.Title>
            <Card.Description>Responsive landing page</Card.Description>
          </Card.Header>
          <Card.Content>
            <Typography.Title level={4}>Rp 5.000.000</Typography.Title>
          </Card.Content>
          <Card.Footer>
            <Button className="w-full" size="sm">Choose Plan</Button>
          </Card.Footer>
        </Card>
      );
    case "StatCard":
      return <StatCard className="w-full max-w-xs" label="Monthly Revenue" value="Rp 42,5jt" delta="+18.4% this month" trend="up" />;
    case "Checkbox":
      return <Checkbox label="Accept terms and conditions" checked={bool} onChange={(e) => setBool(e.target.checked)} />;
    case "Switch":
      return (
        <div className="flex items-center gap-3">
          <Switch checked={bool} onCheckedChange={setBool} aria-label="Email alerts" />
          <span className="text-sm">{bool ? "Enabled" : "Disabled"}</span>
        </div>
      );
    case "RadioGroup":
      return (
        <RadioGroup value={str === "pro" ? "bank" : str} onValueChange={setStr}>
          <RadioGroup.Item value="bank" label="Bank Transfer" />
          <RadioGroup.Item value="qris" label="QRIS Instant" />
        </RadioGroup>
      );
    case "Slider":
      return (
        <div className="w-full max-w-xs space-y-1">
          <div className="flex justify-between text-xs"><span>Value</span><strong>{num}%</strong></div>
          <Slider value={num} onValueChange={setNum} />
        </div>
      );
    case "Rating":
      return <Rating value={Math.min(5, Math.max(1, Math.round(num / 20)))} onValueChange={(v) => setNum(v * 20)} />;
    case "Tag":
      return (
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <Tag key={t} onRemove={() => setTags((p) => p.filter((x) => x !== t))}>{t}</Tag>
          ))}
        </div>
      );
    case "StatusDot":
      return (
        <div className="flex flex-wrap gap-4">
          <StatusDot tone="online" pulse label="Online" />
          <StatusDot tone="warning" label="Pending" />
          <StatusDot tone="busy" label="Error" />
          <StatusDot tone="offline" label="Offline" />
        </div>
      );
    case "Kbd":
      return (
        <div className="flex items-center gap-1.5">
          <Kbd>Ctrl</Kbd><span>+</span><Kbd>K</Kbd>
        </div>
      );
    case "Spinner":
      return (
        <div className="flex items-center gap-4">
          <Spinner size="xs" /><Spinner size="sm" /><Spinner size="md" /><Spinner size="lg" />
        </div>
      );
    case "Skeleton":
      return (
        <div className="w-full max-w-xs space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      );
    case "Separator":
      return (
        <div className="w-full max-w-xs space-y-2 text-sm">
          <div>Section Above</div>
          <Separator />
          <div>Section Below</div>
        </div>
      );
    case "Progress":
      return <Progress className="max-w-xs" value={num} />;
    case "Tooltip":
      return (
        <Tooltip content="Copy invoice link">
          <Button variant="outline">Hover or focus me</Button>
        </Tooltip>
      );
    case "CopyButton":
      return <CopyButton value="https://zsanss-ui.vercel.app" />;
    case "EmptyState":
      return (
        <EmptyState
          className="w-full max-w-sm"
          title="No invoices yet"
          description="Create your first invoice to start tracking payments."
          action={<Button size="sm">Create Invoice</Button>}
        />
      );
    case "FileUpload":
      return <FileUpload className="w-full max-w-sm" onFilesChange={() => {}} />;
    case "Typography":
      return (
        <div className="space-y-1 text-left">
          <Typography.Title level={3}>Heading Level 3</Typography.Title>
          <Typography.Text variant="muted">Muted helper text using semantic tokens.</Typography.Text>
        </div>
      );
    case "Dialog":
      return (
        <Dialog>
          <Dialog.Trigger asChild><Button>Open Dialog</Button></Dialog.Trigger>
          <Dialog.Content size="sm">
            <Dialog.Header>
              <Dialog.Title>Confirm Action</Dialog.Title>
              <Dialog.Description>Native focus-trapped dialog.</Dialog.Description>
            </Dialog.Header>
            <Dialog.Footer>
              <Dialog.Close asChild><Button variant="outline">Cancel</Button></Dialog.Close>
              <Dialog.Close asChild><Button>Confirm</Button></Dialog.Close>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog>
      );
    case "Drawer":
      return (
        <div className="flex flex-wrap gap-2">
          {(["left", "right", "top", "bottom"] as const).map((dir) => (
            <Drawer key={dir} direction={dir}>
              <Drawer.Trigger asChild><Button variant="outline" className="capitalize">{dir}</Button></Drawer.Trigger>
              <Drawer.Content>
                <Drawer.Header><Drawer.Title>Drawer ({dir})</Drawer.Title></Drawer.Header>
                <Drawer.Footer><Drawer.Close asChild><Button>Close</Button></Drawer.Close></Drawer.Footer>
              </Drawer.Content>
            </Drawer>
          ))}
        </div>
      );
    case "Select":
      return (
        <Select
          className="max-w-xs"
          searchable
          value={str}
          onValueChange={setStr}
          options={[
            { value: "starter", label: "Starter Landing Page" },
            { value: "pro", label: "Pro Dashboard" },
            { value: "custom", label: "Design System" },
          ]}
        />
      );
    case "MultiSelect":
      return (
        <MultiSelect
          className="max-w-xs"
          value={arr}
          onValueChange={setArr}
          options={[
            { value: "react", label: "React" },
            { value: "ts", label: "TypeScript" },
            { value: "tw", label: "Tailwind v4" },
          ]}
        />
      );
    case "DropdownMenu":
      return (
        <DropdownMenu
          trigger="Clients (Infinite Scroll)"
          searchable
          items={ddItems}
          hasMore={ddItems.length < 24}
          onLoadMore={() =>
            setDdItems((p) => [
              ...p,
              ...Array.from({ length: 6 }, (_, i) => ({
                value: String(p.length + i + 1),
                label: `Client Studio #${p.length + i + 1}`,
                meta: "NEW",
              })),
            ])
          }
        />
      );
    case "Tabs":
      return (
        <Tabs defaultValue="a" variant="underline" className="w-full max-w-md">
          <Tabs.List>
            <Tabs.Trigger value="a">Overview</Tabs.Trigger>
            <Tabs.Trigger value="b">Props</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="a" className="text-sm text-muted-foreground">Overview content</Tabs.Content>
          <Tabs.Content value="b" className="text-sm text-muted-foreground">Props content</Tabs.Content>
        </Tabs>
      );
    case "Accordion":
      return (
        <Accordion defaultValue={["q1"]} className="w-full max-w-md">
          <Accordion.Item value="q1" title="Zero runtime dependencies?">Yes, 100% native React & CSS.</Accordion.Item>
          <Accordion.Item value="q2" title="White-label ready?">Override --primary and --radius in CSS.</Accordion.Item>
        </Accordion>
      );
    case "Calendar":
      return <Calendar mode="range" defaultYear={2026} defaultMonth={11} rangeValue={range} onRangeChange={setRange} />;
    case "DataTable":
      return (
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
            { key: "status", header: "Status", cell: (r) => <Badge variant={r.status === "Paid" ? "success" : "warning"}>{r.status}</Badge> },
          ]}
        />
      );
    case "Pagination":
      return <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />;
    case "PinInput":
      return <PinInput length={6} value={text} onChange={setText} />;
    case "Toast":
      return (
        <ToastProvider>
          <ToastDemoInner />
        </ToastProvider>
      );
    case "CommandPalette":
      return (
        <>
          <Button variant="outline" onClick={() => setOpen(true)}>Open CommandPalette (Ctrl+K)</Button>
          <CommandPalette
            open={open}
            onOpenChange={setOpen}
            items={[
              { id: "1", label: "Open Dashboard", group: "Nav", shortcut: "G D", onSelect: () => {} },
              { id: "2", label: "Create Invoice", group: "Actions", shortcut: "C I", onSelect: () => {} },
            ]}
          />
        </>
      );
    case "ImageLightbox":
      return (
        <ImageLightbox
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
          alt="Code preview"
          caption="Click to zoom"
          className="h-28 w-48"
        />
      );
    case "NotificationBell":
      return (
        <NotificationBell
          items={[
            { id: "1", title: "Invoice #204 paid", time: "5m ago", read: false },
            { id: "2", title: "Client comment", time: "1h ago", read: true },
          ]}
        />
      );
    case "Stepper":
      return (
        <Stepper
          className="max-w-md"
          currentStep={page - 1}
          onStepClick={(i) => setPage(i + 1)}
          steps={[{ id: "1", label: "Brief" }, { id: "2", label: "Design" }, { id: "3", label: "Launch" }]}
        />
      );
    case "Timeline":
      return (
        <Timeline
          className="w-full max-w-sm"
          items={[
            { id: "1", title: "DP 50% Verified", time: "2h ago", tone: "success" },
            { id: "2", title: "Staging Deployed", time: "Just now", tone: "default" },
          ]}
        />
      );
    case "Breadcrumb":
      return <Breadcrumb items={[{ label: "Dashboard", href: "#" }, { label: "Projects", href: "#" }, { label: "zsanss-ui" }]} />;
    case "CopyableField":
      return <CopyableField className="max-w-xs" value="8801234567890" />;
    case "CountdownTimer":
      return <CountdownTimer seconds={59} />;
    case "CurrencyInput":
      return <CurrencyInput className="max-w-xs" value={num * 25000} onValueChange={(v) => setNum(Math.round(v / 25000))} />;
    case "ToggleGroup":
      return (
        <ToggleGroup
          value={str}
          onValueChange={setStr}
          items={[{ value: "starter", label: "Daily" }, { value: "pro", label: "Weekly" }, { value: "custom", label: "Monthly" }]}
        />
      );
    case "FormField":
      return (
        <FormField className="max-w-sm" label="Email" htmlFor="ff-demo" required helperText="Used for invoices">
          <Input id="ff-demo" placeholder="name@company.com" />
        </FormField>
      );
    case "SearchBar":
      return <SearchBar className="max-w-sm" value={text} onChange={setText} shortcut="⌘K" placeholder="Search..." />;
    case "UserProfile":
      return <UserProfile name="Fauzi Septians" subtitle="Lead Frontend Architect" />;
    case "ConfirmDialog":
      return (
        <>
          <Button variant="destructive" onClick={() => setOpen(true)}>Delete Item</Button>
          <ConfirmDialog open={open} onOpenChange={setOpen} title="Delete item?" description="Cannot be undone." destructive confirmLabel="Delete" onConfirm={() => setOpen(false)} />
        </>
      );
    case "FilterToolbar":
      return <FilterToolbar className="w-full" left={<SearchBar value={text} onChange={setText} className="max-w-xs" />} right={<Button size="sm">+ New</Button>} />;
    case "PricingCard":
      return (
        <PricingCard
          className="w-full max-w-xs"
          title="Pro"
          price="Rp 15jt"
          period="/project"
          badge="Popular"
          highlighted
          features={["Full dashboard", "Light & Dark mode", "30-day support"]}
        />
      );
    case "Popover":
      return (
        <Popover trigger={<Button variant="outline">Quick Filter ▾</Button>}>
          <div className="space-y-2">
            <div className="text-xs font-semibold">Filter Budget</div>
            <Input placeholder="Min Rp 5.000.000" />
            <Button size="sm" className="w-full">Apply</Button>
          </div>
        </Popover>
      );
    case "ContextMenu":
      return (
        <ContextMenu
          className="w-full max-w-sm"
          items={[
            { id: "edit", label: "Edit Item", onSelect: () => {} },
            { id: "dup", label: "Duplicate", onSelect: () => {} },
            { id: "del", label: "Delete", destructive: true, onSelect: () => {} },
          ]}
        >
          <div className="rounded-[var(--radius-md)] border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            Right-click anywhere in this box
          </div>
        </ContextMenu>
      );
    case "Carousel":
      return (
        <Carousel
          className="max-w-md"
          items={[
            <Card key="1"><Card.Header><Card.Title>Slide 1</Card.Title><Card.Description>Zero runtime dependencies.</Card.Description></Card.Header></Card>,
            <Card key="2"><Card.Header><Card.Title>Slide 2</Card.Title><Card.Description>White-label CSS tokens.</Card.Description></Card.Header></Card>,
            <Card key="3"><Card.Header><Card.Title>Slide 3</Card.Title><Card.Description>Nextra MDX docs ready.</Card.Description></Card.Header></Card>,
          ]}
        />
      );
    case "Collapsible":
      return (
        <Collapsible className="max-w-sm" trigger="Invoice Breakdown">
          <div className="rounded-[var(--radius-md)] border border-border p-3 text-xs text-muted-foreground">
            Design System + Frontend Revamp — Rp 15.000.000
          </div>
        </Collapsible>
      );
    case "DashboardShell":
      return (
        <DashboardShell
          brand="Zsanss Admin"
          title="Overview"
          navItems={[
            { id: "ov", label: "Overview", active: true },
            { id: "pr", label: "Projects" },
            { id: "in", label: "Invoices" },
          ]}
          user={{ name: "Fauzi Septians", subtitle: "Admin" }}
          headerActions={<Button size="sm">+ New</Button>}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <StatCard label="Revenue" value="Rp 42,5jt" delta="+18.4%" trend="up" />
            <StatCard label="Clients" value="14" delta="3 pending" />
          </div>
        </DashboardShell>
      );
    case "CrudPage":
      return (
        <CrudPage
          title="Projects"
          description="Manage active client projects."
          breadcrumbs={[{ label: "Dashboard", href: "#" }, { label: "Projects" }]}
          searchValue={text}
          onSearchChange={setText}
          onCreate={() => {}}
          columns={[
            { key: "name", header: "Project", accessorKey: "name" },
            { key: "status", header: "Status", cell: (r) => <Badge variant="success">{r.status}</Badge> },
          ]}
          data={[{ name: "Company Profile", status: "Paid" }, { name: "POS App", status: "Active" }]}
        />
      );
    case "AuthLayout":
      return (
        <AuthLayout title="Sign In" description="Enter your account credentials" footer="Need help? Contact support">
          <FormField label="Email" htmlFor="auth-e"><Input id="auth-e" placeholder="name@company.com" /></FormField>
          <FormField label="Password" htmlFor="auth-p"><Input id="auth-p" type="password" placeholder="••••••••" /></FormField>
          <Button className="w-full">Sign In</Button>
        </AuthLayout>
      );
    case "PricingSection":
      return (
        <PricingSection
          title="Freelance Packages"
          description="Transparent pricing for every project stage."
          plans={[
            { title: "Starter", price: "Rp 5jt", features: ["Landing page", "SEO ready"] },
            { title: "Pro", price: "Rp 15jt", badge: "Popular", highlighted: true, features: ["Full dashboard", "Dark mode"] },
            { title: "Custom", price: "Custom", features: ["Design system", "Dedicated support"] },
          ]}
          faqs={[{ id: "f1", question: "Includes source code?", answer: "Yes, full ownership." }]}
        />
      );
    default:
      return null;
  }
}

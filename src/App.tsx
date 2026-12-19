import { useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  DataTable,
  Dialog,
  Drawer,
  Input,
  Label,
  PinInput,
  Select,
  Separator,
  Skeleton,
  Spinner,
  Table,
  Tabs,
  Typography,
} from "../lib/main";

type Accent = "zinc" | "blue" | "emerald" | "rose";

const accentTokens: Record<Accent, { light: string; dark: string; fgLight: string; fgDark: string; dot: string }> = {
  zinc: { light: "#18181b", dark: "#fafafa", fgLight: "#fafafa", fgDark: "#18181b", dot: "#18181b" },
  blue: { light: "#1d4ed8", dark: "#3b82f6", fgLight: "#ffffff", fgDark: "#09090b", dot: "#2563eb" },
  emerald: { light: "#059669", dark: "#10b981", fgLight: "#ffffff", fgDark: "#09090b", dot: "#10b981" },
  rose: { light: "#e11d48", dark: "#fb7185", fgLight: "#ffffff", fgDark: "#09090b", dot: "#f43f5e" },
};

const sampleProjects = [
  { id: 1, name: "Company Profile Revamp", client: "PT Maju Bersama", status: "Paid", value: "Rp 8.500.000" },
  { id: 2, name: "Admin Dashboard POS", client: "Kopi Nusantara", status: "In Progress", value: "Rp 15.000.000" },
  { id: 3, name: "Booking Portal MVP", client: "StayLocal ID", status: "Review", value: "Rp 12.000.000" },
];

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-border bg-muted/60">
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <span className="font-mono text-xs text-muted-foreground">tsx</span>
        <Button variant="ghost" size="sm" onClick={handleCopy}>
          {copied ? "Copied!" : "Copy"}
        </Button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function DocSection({
  id,
  title,
  description,
  code,
  children,
}: {
  id: string;
  title: string;
  description: string;
  code: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <div className="space-y-1">
        <Typography.Title level={3}>{title}</Typography.Title>
        <Typography.Text variant="muted">{description}</Typography.Text>
      </div>
      <Tabs defaultValue="preview">
        <Tabs.List>
          <Tabs.Trigger value="preview">Preview</Tabs.Trigger>
          <Tabs.Trigger value="code">Code</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="preview">
          <div className="flex min-h-[140px] flex-col items-center justify-center gap-4 rounded-[var(--radius-lg)] border border-border bg-card p-6 sm:p-8">
            {children}
          </div>
        </Tabs.Content>
        <Tabs.Content value="code">
          <CodeBlock code={code} />
        </Tabs.Content>
      </Tabs>
    </section>
  );
}

const navItems = [
  { group: "Overview", items: [{ id: "overview", label: "Introduction" }, { id: "tokens", label: "Design Tokens" }] },
  {
    group: "Primitives",
    items: [
      { id: "button", label: "Button" },
      { id: "badge-alert", label: "Badge & Alert" },
      { id: "input-label", label: "Input & Label" },
      { id: "card", label: "Card" },
      { id: "feedback", label: "Spinner & Skeleton" },
    ],
  },
  {
    group: "Overlays & Data",
    items: [
      { id: "dialog", label: "Dialog" },
      { id: "drawer", label: "Drawer" },
      { id: "select", label: "Select" },
      { id: "tabs-pin", label: "Tabs & PinInput" },
      { id: "table", label: "DataTable & Pagination" },
    ],
  },
];

export default function App() {
  const [dark, setDark] = useState(false);
  const [accent, setAccent] = useState<Accent>("zinc");
  const [page, setPage] = useState(1);
  const [selectedPkg, setSelectedPkg] = useState("pro");
  const [pin, setPin] = useState("42");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    const t = accentTokens[accent];
    root.style.setProperty("--primary", dark ? t.dark : t.light);
    root.style.setProperty("--primary-foreground", dark ? t.fgDark : t.fgLight);
    root.style.setProperty("--ring", dark ? t.dark : t.light);
  }, [dark, accent]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Topbar */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="grid h-7 w-7 place-items-center rounded-[var(--radius-sm)] bg-primary text-xs font-extrabold text-primary-foreground">
              Z
            </div>
            <span className="font-semibold tracking-tight">zsanss-ui</span>
            <Badge variant="outline">v2.0</Badge>
            <Badge variant="success" className="hidden sm:inline-flex">
              0 runtime deps
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-muted-foreground sm:inline">Theme:</span>
            {(Object.keys(accentTokens) as Accent[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-label={`Set ${key} theme`}
                onClick={() => setAccent(key)}
                className={`h-5 w-5 rounded-full border-2 transition-transform cursor-pointer ${
                  accent === key ? "scale-110 border-foreground" : "border-transparent"
                }`}
                style={{ backgroundColor: accentTokens[key].dot }}
              />
            ))}
            <Separator orientation="vertical" className="mx-1 h-5" />
            <Button variant="outline" size="sm" onClick={() => setDark((d) => !d)}>
              {dark ? "Light" : "Dark"}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-22 space-y-6">
            {navItems.map((section) => (
              <div key={section.group} className="space-y-1.5">
                <p className="px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {section.group}
                </p>
                {section.items.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block rounded-[var(--radius-sm)] px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 space-y-14 pb-20">
          {/* Hero */}
          <section id="overview" className="scroll-mt-24 space-y-4">
            <Badge variant="secondary">Native React + Tailwind v4 · shadcn-inspired</Badge>
            <Typography.Title level={1}>
              Zero-bloat UI library untuk proyek freelance.
            </Typography.Title>
            <Typography.Text variant="muted" size="base" className="max-w-2xl">
              Dibangun 100% native tanpa dependency UI pihak ketiga (tanpa Headless UI, Vaul, Framer Motion, atau TanStack Table). Bundle core hanya <strong>9.98 kB gzip</strong>, mudah di-white-label lewat CSS variables, dan dilengkapi TSDoc lengkap.
            </Typography.Text>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button onClick={() => document.getElementById("button")?.scrollIntoView({ behavior: "smooth" })}>
                Explore Components
              </Button>
              <Badge variant="outline" className="px-3 py-1.5 font-mono text-xs">
                npm i zsanss-ui
              </Badge>
            </div>
          </section>

          <Separator />

          {/* Design Tokens */}
          <section id="tokens" className="scroll-mt-24 space-y-4">
            <div className="space-y-1">
              <Typography.Title level={3}>Design Tokens</Typography.Title>
              <Typography.Text variant="muted">
                Cukup override variabel di <code>lib/styles/tokens.css</code> untuk menyesuaikan branding klien.
              </Typography.Text>
            </div>
            <Table>
              <Table.Header>
                <Table.Row>
                  <Table.Head>Token</Table.Head>
                  <Table.Head>Preview</Table.Head>
                  <Table.Head>Kegunaan</Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {[
                  ["--primary", "bg-primary", "Tombol utama, active state, focus ring"],
                  ["--secondary", "bg-secondary", "Tombol sekunder, badge netral"],
                  ["--muted", "bg-muted", "Background lembut, skeleton, tab track"],
                  ["--destructive", "bg-destructive", "Error, validasi gagal, aksi hapus"],
                  ["--success", "bg-success", "Status berhasil / lunas"],
                  ["--warning", "bg-warning", "Status pending / peringatan"],
                ].map(([token, cls, desc]) => (
                  <Table.Row key={token}>
                    <Table.Cell className="font-mono text-xs">{token}</Table.Cell>
                    <Table.Cell>
                      <span className={`inline-block h-5 w-12 rounded-[var(--radius-sm)] border border-border ${cls}`} />
                    </Table.Cell>
                    <Table.Cell className="text-muted-foreground">{desc}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </section>

          {/* Button */}
          <DocSection
            id="button"
            title="Button"
            description="Native button dengan varian, ukuran, radius, dan loading spinner SVG inline."
            code={`import { Button } from "zsanss-ui";

<Button variant="default">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Delete</Button>
<Button loading>Saving...</Button>`}
          >
            <div className="flex flex-wrap justify-center gap-2">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
              <Button loading>Saving</Button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button size="md" radius="full">Pill</Button>
            </div>
          </DocSection>

          {/* Badge & Alert */}
          <DocSection
            id="badge-alert"
            title="Badge & Alert"
            description="Komponen status dan notifikasi inline yang aksesibel (role=alert)."
            code={`<Badge variant="success">Paid</Badge>
<Alert variant="destructive">
  <Alert.Title>Validasi Gagal</Alert.Title>
  <Alert.Description>Email klien belum terdaftar.</Alert.Description>
</Alert>`}
          >
            <div className="flex flex-wrap justify-center gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="success">Paid</Badge>
              <Badge variant="warning">Pending</Badge>
              <Badge variant="destructive">Failed</Badge>
            </div>
            <div className="grid w-full max-w-xl gap-3">
              <Alert>
                <Alert.Title>Zero-Bloat Architecture</Alert.Title>
                <Alert.Description>Semua transisi menggunakan CSS native tanpa beban JS tambahan.</Alert.Description>
              </Alert>
              <Alert variant="destructive">
                <Alert.Title>Validasi Gagal</Alert.Title>
                <Alert.Description>Silakan lengkapi alamat email sebelum melanjutkan.</Alert.Description>
              </Alert>
            </div>
          </DocSection>

          {/* Input & Label */}
          <DocSection
            id="input-label"
            title="Input & Label"
            description="Form controls native dengan focus-visible ring dan state invalid (aria-invalid)."
            code={`<Label htmlFor="email" required>Email Klien</Label>
<Input id="email" type="email" placeholder="nama@perusahaan.com" />
<Input invalid placeholder="Field error state" />`}
          >
            <div className="grid w-full max-w-sm gap-4">
              <div className="grid gap-1.5">
                <Label htmlFor="demo-email" required>Email Klien</Label>
                <Input id="demo-email" type="email" placeholder="nama@perusahaan.com" />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="demo-err">Invalid State</Label>
                <Input id="demo-err" invalid placeholder="Format tidak valid" />
              </div>
            </div>
          </DocSection>

          {/* Card */}
          <DocSection
            id="card"
            title="Card"
            description="Compound component dengan Header, Title, Description, Content, dan Footer."
            code={`<Card className="w-full max-w-sm">
  <Card.Header>
    <Card.Title>Starter Package</Card.Title>
    <Card.Description>Landing page responsif & cepat.</Card.Description>
  </Card.Header>
  <Card.Content>Rp 5.000.000</Card.Content>
  <Card.Footer>
    <Button className="w-full">Pilih Paket</Button>
  </Card.Footer>
</Card>`}
          >
            <Card className="w-full max-w-sm">
              <Card.Header>
                <Card.Title>Starter Package</Card.Title>
                <Card.Description>Landing page cepat, SEO-ready, dan responsif.</Card.Description>
              </Card.Header>
              <Card.Content>
                <Typography.Title level={3}>Rp 5.000.000</Typography.Title>
              </Card.Content>
              <Card.Footer>
                <Button className="w-full">Pilih Paket</Button>
              </Card.Footer>
            </Card>
          </DocSection>

          {/* Feedback */}
          <DocSection
            id="feedback"
            title="Spinner & Skeleton"
            description="Indikator loading ringan tanpa library animasi eksternal."
            code={`<Spinner size="md" />
<Skeleton className="h-4 w-48" />`}
          >
            <div className="flex items-center gap-4">
              <Spinner size="xs" />
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
              <Spinner size="xl" />
            </div>
            <div className="w-full max-w-xs space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </DocSection>

          {/* Dialog */}
          <DocSection
            id="dialog"
            title="Dialog"
            description="Native modal dengan focus trap, scroll lock, Escape dismiss, dan portal."
            code={`<Dialog>
  <Dialog.Trigger asChild>
    <Button>Open Dialog</Button>
  </Dialog.Trigger>
  <Dialog.Content size="md">
    <Dialog.Header>
      <Dialog.Title>Konfirmasi Proyek</Dialog.Title>
      <Dialog.Description>Tindakan ini dapat diubah nanti.</Dialog.Description>
    </Dialog.Header>
    <Dialog.Footer>
      <Dialog.Close asChild><Button variant="outline">Batal</Button></Dialog.Close>
      <Button>Simpan</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>`}
          >
            <Dialog>
              <Dialog.Trigger asChild>
                <Button>Open Dialog</Button>
              </Dialog.Trigger>
              <Dialog.Content size="sm">
                <Dialog.Header>
                  <Dialog.Title>Konfirmasi Proyek</Dialog.Title>
                  <Dialog.Description>Dialog native tanpa @headlessui/react.</Dialog.Description>
                </Dialog.Header>
                <div className="grid gap-1.5">
                  <Label htmlFor="proj">Nama Proyek</Label>
                  <Input id="proj" placeholder="SaaS Analytics UI" />
                </div>
                <Dialog.Footer>
                  <Dialog.Close asChild>
                    <Button variant="outline">Batal</Button>
                  </Dialog.Close>
                  <Dialog.Close asChild>
                    <Button>Simpan</Button>
                  </Dialog.Close>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog>
          </DocSection>

          {/* Drawer */}
          <DocSection
            id="drawer"
            title="Drawer"
            description="Slide-over multi-arah (top, bottom, left, right) tanpa vaul."
            code={`<Drawer direction="right">
  <Drawer.Trigger asChild>
    <Button variant="outline">Open Drawer</Button>
  </Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Filters</Drawer.Title>
    </Drawer.Header>
    <Drawer.Footer>
      <Drawer.Close asChild><Button>Done</Button></Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer>`}
          >
            <div className="flex flex-wrap justify-center gap-2">
              {(["top", "bottom", "left", "right"] as const).map((dir) => (
                <Drawer key={dir} direction={dir}>
                  <Drawer.Trigger asChild>
                    <Button variant="outline" className="capitalize">
                      {dir}
                    </Button>
                  </Drawer.Trigger>
                  <Drawer.Content>
                    <Drawer.Header>
                      <Drawer.Title>Drawer ({dir})</Drawer.Title>
                      <Drawer.Description>Native CSS slide animation tanpa vaul.</Drawer.Description>
                    </Drawer.Header>
                    <Drawer.Footer>
                      <Drawer.Close asChild>
                        <Button>Tutup</Button>
                      </Drawer.Close>
                    </Drawer.Footer>
                  </Drawer.Content>
                </Drawer>
              ))}
            </div>
          </DocSection>

          {/* Select */}
          <DocSection
            id="select"
            title="Select"
            description="Searchable combobox native dengan dukungan keyboard ArrowUp/Down, Enter, Escape."
            code={`<Select
  searchable
  options={[
    { value: "starter", label: "Starter Landing Page" },
    { value: "pro", label: "Pro Dashboard" },
  ]}
  value={value}
  onValueChange={setValue}
/>`}
          >
            <div className="w-full max-w-xs space-y-2">
              <Select
                searchable
                value={selectedPkg}
                onValueChange={setSelectedPkg}
                options={[
                  { value: "starter", label: "Starter Landing Page" },
                  { value: "pro", label: "Pro Dashboard" },
                  { value: "enterprise", label: "Design System + Frontend" },
                ]}
              />
              <Typography.Text variant="muted" size="xs">
                Selected: <code>{selectedPkg}</code>
              </Typography.Text>
            </div>
          </DocSection>

          {/* Tabs & PinInput */}
          <DocSection
            id="tabs-pin"
            title="Tabs & PinInput"
            description="Navigasi tab dengan keyboard ArrowLeft/Right dan OTP/PIN input modern."
            code={`<PinInput length={6} value={pin} onChange={setPin} />`}
          >
            <PinInput length={6} value={pin} onChange={setPin} />
            <Typography.Text variant="muted" size="xs">
              Value: <code>{pin || "(empty)"}</code>
            </Typography.Text>
          </DocSection>

          {/* DataTable */}
          <DocSection
            id="table"
            title="DataTable & Pagination"
            description="Tabel typed generic tanpa @tanstack/react-table lengkap dengan Pagination built-in."
            code={`<DataTable
  columns={[
    { key: "name", header: "Proyek", accessorKey: "name" },
    { key: "status", header: "Status", cell: (r) => <Badge>{r.status}</Badge> },
  ]}
  data={rows}
  currentPage={page}
  totalPages={4}
  onPageChange={setPage}
/>`}
          >
            <div className="w-full space-y-4">
              <DataTable
                data={sampleProjects}
                getRowKey={(r) => r.id}
                currentPage={page}
                totalPages={4}
                onPageChange={setPage}
                columns={[
                  { key: "name", header: "Proyek", accessorKey: "name", className: "font-medium" },
                  { key: "client", header: "Klien", accessorKey: "client" },
                  {
                    key: "status",
                    header: "Status",
                    cell: (row) => (
                      <Badge
                        variant={
                          row.status === "Paid"
                            ? "success"
                            : row.status === "In Progress"
                              ? "warning"
                              : "secondary"
                        }
                      >
                        {row.status}
                      </Badge>
                    ),
                  },
                  { key: "value", header: "Nilai", accessorKey: "value", className: "text-right" },
                ]}
              />
            </div>
          </DocSection>
        </main>
      </div>
    </div>
  );
}

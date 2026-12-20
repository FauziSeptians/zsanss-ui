import React, { useState } from "react";
import {
  Button,
  ConfirmDialog,
  FilterToolbar,
  FormField,
  Input,
  PricingCard,
  SearchBar,
  UserProfile,
} from "zsanss-ui";

export function FormFieldSearchDemo() {
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="grid w-full max-w-md gap-4">
      <SearchBar value={query} onChange={setQuery} shortcut="⌘K" placeholder="Search projects..." />
      <FormField
        label="Client Email"
        htmlFor="mol-email"
        required
        helperText="Used to send automatic invoices."
        error={email && !email.includes("@") ? "Invalid email format" : undefined}
      >
        <Input
          id="mol-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          invalid={Boolean(email && !email.includes("@"))}
          placeholder="client@company.com"
        />
      </FormField>
    </div>
  );
}

export function UserToolbarConfirmDemo() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  return (
    <div className="grid w-full max-w-lg gap-4">
      <div className="flex items-center justify-between rounded-[var(--radius-md)] border border-border p-3">
        <UserProfile name="Fauzi Septians" subtitle="Lead Frontend Architect" />
        <Button variant="destructive" size="sm" onClick={() => setOpen(true)}>
          Delete
        </Button>
      </div>
      <FilterToolbar
        left={<SearchBar value={q} onChange={setQ} placeholder="Filter records..." className="max-w-xs" />}
        right={<Button size="sm">+ Add New</Button>}
      />
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete record?"
        description="This action cannot be undone."
        destructive
        confirmLabel="Delete"
        onConfirm={() => setOpen(false)}
      />
    </div>
  );
}

export function PricingCardDemo() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      <PricingCard
        title="Starter"
        description="Fast company profile"
        price="Rp 5jt"
        period="/project"
        features={["Responsive landing page", "SEO ready", "2x revisions"]}
      />
      <PricingCard
        title="Pro"
        description="Full SaaS / Admin app"
        price="Rp 15jt"
        period="/project"
        badge="Popular"
        highlighted
        features={["Full dashboard + API", "Light & Dark mode", "30-day support"]}
      />
    </div>
  );
}

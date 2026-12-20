import React, { useState } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  CopyButton,
  EmptyState,
  FileUpload,
  Input,
  Kbd,
  Label,
  Progress,
  RadioGroup,
  Rating,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  StatCard,
  StatusDot,
  Switch,
  Tag,
  Textarea,
  Tooltip,
  Typography,
} from "zsanss-ui";

export function ButtonPlayground() {
  const [variant, setVariant] = useState<"default" | "secondary" | "outline" | "ghost" | "destructive">("default");
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");
  const [loading, setLoading] = useState(false);

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-border pb-4">
        {(["default", "secondary", "outline", "ghost", "destructive"] as const).map((v) => (
          <Button key={v} size="sm" variant={variant === v ? "default" : "outline"} onClick={() => setVariant(v)}>
            {v}
          </Button>
        ))}
        <Separator orientation="vertical" className="h-5" />
        {(["sm", "md", "lg"] as const).map((s) => (
          <Button key={s} size="sm" variant={size === s ? "secondary" : "ghost"} onClick={() => setSize(s)}>
            {s}
          </Button>
        ))}
        <Button size="sm" variant="outline" onClick={() => setLoading((l) => !l)}>
          {loading ? "Loading: ON" : "Loading: OFF"}
        </Button>
      </div>
      <div className="flex justify-center py-2">
        <Button variant={variant} size={size} loading={loading}>
          Interactive Button
        </Button>
      </div>
    </div>
  );
}

export function InputPlayground() {
  const [val, setVal] = useState("");
  const [invalid, setInvalid] = useState(false);

  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="flex items-center justify-between">
        <Label htmlFor="pg-input" required>Client Email</Label>
        <Button size="sm" variant="outline" onClick={() => setInvalid((i) => !i)}>
          {invalid ? "Valid State" : "Test Invalid"}
        </Button>
      </div>
      <Input
        id="pg-input"
        value={val}
        invalid={invalid}
        onChange={(e) => setVal(e.target.value)}
        placeholder="name@company.com"
      />
      <Textarea placeholder="Project notes..." rows={3} invalid={invalid} />
    </div>
  );
}

export function BadgeAlertDemo() {
  return (
    <div className="w-full max-w-lg space-y-4">
      <div className="flex flex-wrap justify-center gap-2">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="success">Paid</Badge>
        <Badge variant="warning">Pending</Badge>
        <Badge variant="destructive">Failed</Badge>
      </div>
      <Alert>
        <Alert.Title>Zero Runtime Dependencies</Alert.Title>
        <Alert.Description>Pure React + CSS transitions with WCAG AA focus rings.</Alert.Description>
      </Alert>
      <Alert variant="destructive">
        <Alert.Title>Validation Failed</Alert.Title>
        <Alert.Description>Please check required fields before submitting.</Alert.Description>
      </Alert>
    </div>
  );
}

export function CardStatDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <StatCard label="Monthly Revenue" value="Rp 42,5jt" delta="+18.4% vs last month" trend="up" />
      <Card>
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
    </div>
  );
}

export function FormControlsPlayground() {
  const [checked, setChecked] = useState(true);
  const [enabled, setEnabled] = useState(true);
  const [pay, setPay] = useState("bank");
  const [sliderVal, setSliderVal] = useState(65);
  const [stars, setStars] = useState(4);
  const [tags, setTags] = useState(["React", "TypeScript", "Tailwind v4"]);

  return (
    <div className="grid w-full max-w-lg gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Checkbox label="Accept terms" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
        <div className="flex items-center gap-2">
          <span className="text-sm">Email alerts</span>
          <Switch checked={enabled} onCheckedChange={setEnabled} aria-label="Email alerts" />
        </div>
      </div>
      <RadioGroup value={pay} onValueChange={setPay} className="flex flex-wrap gap-4">
        <RadioGroup.Item value="bank" label="Bank Transfer" />
        <RadioGroup.Item value="qris" label="QRIS" />
      </RadioGroup>
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span>Budget Allocation</span>
          <strong>{sliderVal}%</strong>
        </div>
        <Slider value={sliderVal} onValueChange={setSliderVal} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Rating value={stars} onValueChange={setStars} />
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <Tag key={t} onRemove={() => setTags((prev) => prev.filter((x) => x !== t))}>
              {t}
            </Tag>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FeedbackUtilityDemo() {
  return (
    <div className="grid w-full max-w-lg gap-5">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Avatar fallback="FS" size="sm" />
        <Avatar fallback="AN" size="md" />
        <StatusDot tone="online" pulse label="Online" />
        <Tooltip content="Quick keyboard shortcut">
          <Kbd>Ctrl + K</Kbd>
        </Tooltip>
        <CopyButton value="https://zsanss-ui.vercel.app" />
        <Spinner size="md" />
      </div>
      <Progress value={72} />
      <div className="space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <EmptyState
        title="No invoices yet"
        description="Create your first invoice to start tracking payments."
        action={<Button size="sm">Create Invoice</Button>}
      />
      <FileUpload onFilesChange={() => {}} />
    </div>
  );
}

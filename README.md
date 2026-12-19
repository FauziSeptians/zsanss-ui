# zsanss-ui v2.0

A **zero-dependency**, accessible, **shadcn-inspired** React UI component library built with **100% native React, HTML, CSS, ARIA, and Tailwind CSS v4**. Designed to be the fast, white-label core UI library for freelance and production web apps.

- **0 runtime UI dependencies** (no `@headlessui/react`, `vaul`, `framer-motion`, `@tanstack/react-table`, or `clsx`)
- **~22.6 kB gzip** total ESM bundle for **50+ components, molecules, primitives & utils**
- **White-label ready** via semantic CSS variables (Light & Dark mode built in)
- **Full TypeScript + TSDoc** with `React.forwardRef` and `data-slot` attributes
- **Pure CSS animations** respecting `prefers-reduced-motion`

## Installation

```bash
npm install zsanss-ui
```

### Peer Dependencies
- `react >= 18.0.0`
- `react-dom >= 18.0.0`
- `tailwindcss >= 4.0.0`

## Setup

Import the semantic tokens and CSS animations in your global stylesheet (e.g. `src/index.css`):

```css
@import "tailwindcss";
@import "zsanss-ui/tokens.css";
@import "zsanss-ui/animations.css";
```

### White-Label Theming (Override per Client)

```css
:root {
  --primary: #1d4ed8;
  --primary-foreground: #ffffff;
  --ring: #2563eb;
  --radius: 0.625rem;
}
```

## Components

### Atoms & Core Primitives
`Alert`, `Avatar`, `Badge`, `Breadcrumb`, `Button`, `Checkbox`, `CopyButton`, `EmptyState`, `FileUpload`, `Input`, `Kbd`, `Label`, `Progress`, `RadioGroup`, `Rating`, `Separator`, `Skeleton`, `Slider`, `Spinner`, `StatCard`, `StatusDot`, `Switch`, `Tag`, `Textarea`, `Tooltip`, `Typography` (`Title`, `Text`)

### Overlays, Navigation & Data
`Accordion` (smooth `+/−` & active header), `Calendar` (`single` & `range`), `CommandPalette` (`Ctrl+K`), `CopyableField`, `CountdownTimer`, `CurrencyInput` (auto-format IDR), `Dialog`, `Drawer` (`top` / `bottom` / `left` / `right`), `DropdownMenu` (searchable + infinite scroll), `ImageLightbox`, `MultiSelect`, `NotificationBell`, `Pagination`, `PinInput`, `Select` (searchable), `Stepper`, `Table` / `DataTable`, `Tabs` (`default` & `underline`), `Timeline`, `ToastProvider` / `useToast`, `ToggleGroup`

### Molecules
`ConfirmDialog`, `FilterToolbar`, `FormField`, `PricingCard`, `SearchBar` (modern pill with inline icon & shortcut), `UserProfile`

### Native Primitives & Utilities
`cn`, `variants`, `Portal`, `useControllable`, `useClickOutside`, `useEscapeKey`, `useFocusTrap`, `useScrollLock`

## Scripts

```bash
npm run dev      # Start interactive documentation site
npm run test     # Run Vitest unit test suite
npm run build    # Build library bundle & .d.ts declarations
```

## License

MIT © [Fauzi Septians](https://github.com/FauziSeptians)

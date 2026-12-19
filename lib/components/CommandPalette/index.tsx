import * as React from "react";
import { cn } from "@/utils/cn";
import { Portal, useEscapeKey, useScrollLock } from "@/primitives";
import { Kbd } from "../Kbd";

/** Single command entry for {@link CommandPalette}. */
export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  shortcut?: string;
  onSelect: () => void;
}

/** Props for {@link CommandPalette}. */
export interface CommandPaletteProps {
  /** Controlled open state. */
  open: boolean;
  /** Fired when palette requests to open/close. */
  onOpenChange: (open: boolean) => void;
  /** Available command actions. */
  items: CommandItem[];
  /** Search placeholder. @default "Type a command or search..." */
  placeholder?: string;
  /** Enables global `Ctrl+K` / `Cmd+K` toggle shortcut. @default true */
  enableShortcut?: boolean;
}

/** Lightweight native `Ctrl+K` / `Cmd+K` CommandPalette (no `cmdk` dependency). */
export function CommandPalette({
  open,
  onOpenChange,
  items,
  placeholder = "Type a command or search...",
  enableShortcut = true,
}: CommandPaletteProps) {
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  useEscapeKey(() => onOpenChange(false), open);
  useScrollLock(open);

  React.useEffect(() => {
    if (!enableShortcut) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [enableShortcut, open, onOpenChange]);

  const filtered = React.useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group?.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  const run = (item: CommandItem) => {
    item.onSelect();
    onOpenChange(false);
    setQuery("");
  };

  return (
    <Portal>
      <div
        data-slot="command-overlay"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onOpenChange(false);
        }}
        className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-[15vh] backdrop-blur-[1px] zs-animate-fade-in"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          data-slot="command-palette"
          className="w-full max-w-lg overflow-hidden rounded-[var(--radius-lg)] border border-border bg-card shadow-lg zs-animate-zoom-in"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActiveIndex((prev) =>
                filtered.length ? (prev + 1) % filtered.length : 0
              );
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIndex((prev) =>
                filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
              );
            } else if (e.key === "Enter" && filtered[activeIndex]) {
              e.preventDefault();
              run(filtered[activeIndex]);
            }
          }}
        >
          <div className="flex items-center gap-2 border-b border-border px-3">
            <span aria-hidden="true" className="text-muted-foreground">
              ⌕
            </span>
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              placeholder={placeholder}
              className="h-11 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <Kbd>Esc</Kbd>
          </div>
          <div className="max-h-72 overflow-y-auto p-1.5 [scrollbar-width:thin]">
            {filtered.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted-foreground">
                No matching commands.
              </div>
            ) : (
              filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => run(item)}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-left text-sm transition-colors",
                    idx === activeIndex ? "bg-accent text-accent-foreground" : "text-foreground"
                  )}
                >
                  <span>
                    {item.group && (
                      <span className="mr-2 text-xs text-muted-foreground">
                        {item.group} /
                      </span>
                    )}
                    {item.label}
                  </span>
                  {item.shortcut && <Kbd>{item.shortcut}</Kbd>}
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </Portal>
  );
}
CommandPalette.displayName = "CommandPalette";

export default CommandPalette;

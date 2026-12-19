import * as React from "react";
import { cn } from "@/utils/cn";
import { useClickOutside, useEscapeKey } from "@/primitives";
import { Spinner } from "../Spinner";

/** Single menu entry for {@link DropdownMenu}. */
export interface DropdownMenuItem {
  value: string;
  label: string;
  meta?: string;
  disabled?: boolean;
  destructive?: boolean;
}

/** Props for {@link DropdownMenu}. */
export interface DropdownMenuProps {
  /** Trigger element label or node. */
  trigger: React.ReactNode;
  /** List of menu items. */
  items: DropdownMenuItem[];
  /** Callback fired when an item is selected. */
  onSelect?: (item: DropdownMenuItem) => void;
  /** Enables inline search input. @default false */
  searchable?: boolean;
  /** Placeholder text for search input. @default "Search..." */
  searchPlaceholder?: string;
  /** Controlled search callback (for server-side search). */
  onSearchChange?: (query: string) => void;
  /** Fired when scrolling near the bottom for infinite scroll pagination. */
  onLoadMore?: () => void;
  /** Whether more items are available to load. @default false */
  hasMore?: boolean;
  /** Shows a loading indicator at the bottom of the list. @default false */
  loadingMore?: boolean;
  /** Message shown when no items match the query. @default "No items found." */
  emptyMessage?: string;
  /** Additional CSS class for the root container. */
  className?: string;
}

/**
 * Native searchable DropdownMenu with built-in infinite scroll support
 * and a sleek themed thin scrollbar.
 *
 * @example
 * ```tsx
 * <DropdownMenu
 *   trigger="Choose Client"
 *   searchable
 *   items={clients}
 *   hasMore={hasNextPage}
 *   loadingMore={isFetching}
 *   onLoadMore={fetchNextPage}
 *   onSelect={(item) => console.log(item)}
 * />
 * ```
 */
export function DropdownMenu({
  trigger,
  items,
  onSelect,
  searchable = false,
  searchPlaceholder = "Search...",
  onSearchChange,
  onLoadMore,
  hasMore = false,
  loadingMore = false,
  emptyMessage = "No items found.",
  className,
}: DropdownMenuProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const rootRef = React.useRef<HTMLDivElement>(null);

  useClickOutside(rootRef, () => setOpen(false), open);
  useEscapeKey(() => setOpen(false), open);

  const visibleItems = React.useMemo(() => {
    if (!searchable || onSearchChange || !query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter((item) => item.label.toLowerCase().includes(q));
  }, [items, query, searchable, onSearchChange]);

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    if (!onLoadMore || !hasMore || loadingMore) return;
    const el = event.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 16) {
      onLoadMore();
    }
  };

  return (
    <div
      ref={rootRef}
      data-slot="dropdown-menu"
      className={cn("relative inline-block w-full max-w-[260px]", className)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-md)] border border-border bg-transparent px-3 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="truncate">{trigger}</span>
        <svg
          className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          data-slot="dropdown-menu-content"
          className="absolute left-0 z-50 mt-1.5 w-full overflow-hidden rounded-[var(--radius-md)] border border-border bg-popover text-popover-foreground shadow-md zs-animate-pop-in"
        >
          {searchable && (
            <div className="border-b border-border p-1.5">
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  onSearchChange?.(e.target.value);
                }}
                placeholder={searchPlaceholder}
                className="h-8 w-full rounded-[var(--radius-sm)] border border-input bg-transparent px-2.5 text-xs text-foreground outline-none placeholder:text-muted-foreground focus:border-ring"
              />
            </div>
          )}

          <div
            onScroll={handleScroll}
            className="grid max-h-[200px] gap-0.5 overflow-y-auto p-1 [scrollbar-width:thin] [scrollbar-color:color-mix(in_srgb,var(--muted-foreground)_40%,transparent)_transparent]"
          >
            {visibleItems.length === 0 ? (
              <div className="px-2 py-4 text-center text-xs text-muted-foreground">
                {emptyMessage}
              </div>
            ) : (
              visibleItems.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={() => {
                    onSelect?.(item);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-50",
                    item.destructive && "text-destructive hover:bg-destructive/10"
                  )}
                >
                  <span className="truncate">{item.label}</span>
                  {item.meta && (
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {item.meta}
                    </span>
                  )}
                </button>
              ))
            )}

            {loadingMore && (
              <div className="flex items-center justify-center gap-2 py-2 text-xs text-muted-foreground">
                <Spinner size="xs" />
                <span>Loading...</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
DropdownMenu.displayName = "DropdownMenu";

export default DropdownMenu;

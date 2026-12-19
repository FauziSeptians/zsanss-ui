import * as React from "react";
import { cn } from "@/utils/cn";
import { useClickOutside, useControllable, useEscapeKey } from "@/primitives";

/** Single option shape for {@link Select}. */
export interface SelectOptionItem {
  /** Unique value stored when selected. */
  value: string;
  /** Human-readable text shown in the trigger and dropdown list. */
  label: string;
  /** Disables selection for this option. */
  disabled?: boolean;
}

/** Props for the native {@link Select} component. */
export interface SelectProps {
  /** List of selectable options. */
  options: SelectOptionItem[];
  /** Controlled selected option value. */
  value?: string;
  /** Initial selected value when used uncontrolled. */
  defaultValue?: string;
  /** Fired whenever the selected option value changes. */
  onValueChange?: (value: string) => void;
  /** Placeholder displayed when no option is selected. @default "Select an option..." */
  placeholder?: string;
  /** Enables inline search filtering inside the dropdown. @default false */
  searchable?: boolean;
  /** Placeholder text for the search input when `searchable` is true. @default "Search..." */
  searchPlaceholder?: string;
  /** Text displayed when no options match the query. @default "No results found." */
  emptyMessage?: string;
  /** Disables the select control. @default false */
  disabled?: boolean;
  /** Marks the trigger as invalid. */
  invalid?: boolean;
  /** Additional CSS class for the root wrapper. */
  className?: string;
  /** Optional `id` for associating a `<Label htmlFor="...">`. */
  id?: string;
}

/**
 * Native accessible Select / searchable Combobox built without `@headlessui/react`.
 * Supports keyboard navigation (`ArrowDown`, `ArrowUp`, `Enter`, `Escape`).
 *
 * @example
 * ```tsx
 * <Select
 *   searchable
 *   placeholder="Select package..."
 *   options={[
 *     { value: "starter", label: "Starter Landing Page" },
 *     { value: "pro", label: "Pro Dashboard" },
 *   ]}
 *   onValueChange={(val) => console.log(val)}
 * />
 * ```
 */
export function Select({
  options,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  placeholder = "Select an option...",
  searchable = false,
  searchPlaceholder = "Search...",
  emptyMessage = "No results found.",
  disabled = false,
  invalid = false,
  className,
  id,
}: SelectProps) {
  const [value, setValue] = useControllable({
    value: valueProp,
    defaultValue,
    onChange: onValueChange,
  });
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(-1);

  const rootRef = React.useRef<HTMLDivElement>(null);
  const listId = React.useId();

  useClickOutside(rootRef, () => setOpen(false), open);
  useEscapeKey(() => setOpen(false), open);

  const filtered = React.useMemo(() => {
    if (!searchable || !query.trim()) return options;
    const q = query.toLowerCase();
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, query, searchable]);

  const selected = React.useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const commit = (option: SelectOptionItem) => {
    if (option.disabled) return;
    setValue(option.value);
    setOpen(false);
    setQuery("");
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;

    if (!open && (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      setOpen(true);
      setActiveIndex(0);
      return;
    }

    if (!open) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? -1 : (prev + 1) % filtered.length
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? -1 : (prev - 1 + filtered.length) % filtered.length
      );
    } else if (event.key === "Enter" && activeIndex >= 0 && filtered[activeIndex]) {
      event.preventDefault();
      commit(filtered[activeIndex]);
    }
  };

  return (
    <div
      ref={rootRef}
      data-slot="select"
      className={cn("relative w-full", className)}
      onKeyDown={handleKeyDown}
    >
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        data-slot="select-trigger"
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={cn(
          "flex h-9 w-full items-center justify-between gap-2 rounded-[var(--radius-md)] border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-[border-color,box-shadow] outline-none cursor-pointer",
          "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/25",
          !selected && "text-muted-foreground"
        )}
      >
        <span className="truncate">{selected ? selected.label : placeholder}</span>
        <svg
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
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
          id={listId}
          role="listbox"
          data-slot="select-content"
          className="absolute z-50 mt-1 w-full rounded-[var(--radius-md)] border border-border bg-popover p-1 text-popover-foreground shadow-md zs-animate-pop-in"
        >
          {searchable && (
            <div className="mb-1 border-b border-border pb-1">
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder={searchPlaceholder}
                className="h-8 w-full rounded-[var(--radius-sm)] bg-transparent px-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </div>
          )}

          <div className="max-h-60 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-2 py-3 text-center text-sm text-muted-foreground">
                {emptyMessage}
              </div>
            ) : (
              filtered.map((option, idx) => {
                const isSelected = option.value === value;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={option.disabled}
                    data-slot="select-item"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => commit(option)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2 py-1.5 text-left text-sm transition-colors cursor-pointer",
                      "disabled:pointer-events-none disabled:opacity-50",
                      isActive && "bg-accent text-accent-foreground",
                      isSelected && "font-medium"
                    )}
                  >
                    <span className="truncate">{option.label}</span>
                    {isSelected && (
                      <svg
                        className="h-4 w-4 shrink-0 text-primary"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
Select.displayName = "Select";

export default Select;

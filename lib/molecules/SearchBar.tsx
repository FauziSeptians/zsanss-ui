import * as React from "react";
import { cn } from "@/utils/cn";
import { Kbd } from "@/components/Kbd";

/** Props for {@link SearchBar}. */
export interface SearchBarProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  /** Controlled search query value. */
  value: string;
  /** Fired whenever the query string changes. */
  onChange: (value: string) => void;
  /** Fired when the user clears the input. */
  onClear?: () => void;
  /** Optional keyboard shortcut hint displayed inside the right edge (e.g. `"⌘K"`). */
  shortcut?: string;
}

/**
 * Modern minimalist SearchBar molecule with inline search icon,
 * smooth focus surface transition, optional shortcut badge, and animated clear button.
 *
 * @example
 * ```tsx
 * <SearchBar value={q} onChange={setQ} shortcut="⌘K" placeholder="Search anything..." />
 * ```
 */
export const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      className,
      value,
      onChange,
      onClear,
      shortcut,
      placeholder = "Search...",
      disabled,
      ...props
    },
    ref
  ) => (
    <div
      data-slot="search-bar"
      className={cn(
        "group relative flex h-9 w-full items-center rounded-full border border-transparent bg-muted/70 px-3 text-sm transition-all duration-200",
        "hover:bg-muted",
        "focus-within:border-ring/50 focus-within:bg-background focus-within:shadow-xs focus-within:ring-2 focus-within:ring-ring/20",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mr-2 h-4 w-4 shrink-0 text-muted-foreground transition-colors duration-200 group-focus-within:text-primary"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>

      <input
        ref={ref}
        type="search"
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-full w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />

      {value ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            onChange("");
            onClear?.();
          }}
          className="ml-1.5 grid h-5 w-5 shrink-0 cursor-pointer place-items-center rounded-full bg-muted-foreground/15 text-[10px] text-muted-foreground transition-all duration-150 hover:bg-muted-foreground/25 hover:text-foreground zs-animate-zoom-in"
        >
          ✕
        </button>
      ) : (
        shortcut && <Kbd className="ml-1.5 shrink-0">{shortcut}</Kbd>
      )}
    </div>
  )
);
SearchBar.displayName = "SearchBar";

export default SearchBar;

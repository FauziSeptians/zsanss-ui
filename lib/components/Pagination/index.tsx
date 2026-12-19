import * as React from "react";
import { cn } from "@/utils/cn";

/** Props for {@link Pagination}. */
export interface PaginationProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Active page number (1-based). */
  currentPage: number;
  /** Total number of available pages. */
  totalPages: number;
  /** Callback fired with the selected 1-based page number. */
  onPageChange: (page: number) => void;
  /** Number of sibling pages shown on each side of `currentPage`. @default 1 */
  siblingCount?: number;
}

function getPaginationRange(
  currentPage: number,
  totalPages: number,
  siblingCount: number
): (number | "ellipsis")[] {
  if (totalPages <= 0) return [];
  const range: (number | "ellipsis")[] = [];

  for (let i = 1; i <= totalPages; i++) {
    const isEdge = i === 1 || i === totalPages;
    const isNearCurrent =
      i >= currentPage - siblingCount && i <= currentPage + siblingCount;

    if (isEdge || isNearCurrent) {
      range.push(i);
    } else if (range[range.length - 1] !== "ellipsis") {
      range.push("ellipsis");
    }
  }
  return range;
}

/**
 * Accessible, zero-dependency Pagination component using inline SVG chevrons.
 *
 * @example
 * ```tsx
 * <Pagination
 *   currentPage={page}
 *   totalPages={12}
 *   onPageChange={setPage}
 * />
 * ```
 */
export const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    {
      className,
      currentPage,
      totalPages,
      onPageChange,
      siblingCount = 1,
      ...props
    },
    ref
  ) => {
    const range = React.useMemo(
      () => getPaginationRange(currentPage, totalPages, siblingCount),
      [currentPage, totalPages, siblingCount]
    );

    const canPrev = currentPage > 1;
    const canNext = currentPage < totalPages;

    const btnBase =
      "inline-flex h-9 min-w-9 items-center justify-center rounded-[var(--radius-md)] border px-2.5 text-sm font-medium transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

    return (
      <nav
        ref={ref}
        role="navigation"
        aria-label="Pagination"
        data-slot="pagination"
        className={cn("flex items-center justify-center gap-1", className)}
        {...props}
      >
        <button
          type="button"
          aria-label="Previous page"
          disabled={!canPrev}
          onClick={() => onPageChange(currentPage - 1)}
          className={cn(
            btnBase,
            "border-border bg-transparent text-foreground hover:bg-accent"
          )}
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        {range.map((item, idx) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${idx}`}
              aria-hidden="true"
              className="inline-flex h-9 w-9 items-center justify-center text-muted-foreground"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-label={`Page ${item}`}
              aria-current={item === currentPage ? "page" : undefined}
              onClick={() => onPageChange(item)}
              className={cn(
                btnBase,
                item === currentPage
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-transparent bg-transparent text-foreground hover:bg-accent"
              )}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          aria-label="Next page"
          disabled={!canNext}
          onClick={() => onPageChange(currentPage + 1)}
          className={cn(
            btnBase,
            "border-border bg-transparent text-foreground hover:bg-accent"
          )}
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </nav>
    );
  }
);
Pagination.displayName = "Pagination";

export default Pagination;

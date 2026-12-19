import * as React from "react";
import { cn } from "@/utils/cn";

/** Props for {@link Tooltip}. */
export interface TooltipProps {
  /** Concise tooltip text shown on hover/focus. */
  content: React.ReactNode;
  /** Placement relative to the trigger element. @default "top" */
  side?: "top" | "bottom";
  /** Trigger element that receives hover/focus. */
  children: React.ReactNode;
  /** Additional CSS class for the wrapper. */
  className?: string;
}

/**
 * Zero-dependency CSS hover/focus Tooltip with `role="tooltip"`.
 *
 * @example
 * ```tsx
 * <Tooltip content="Copy link">
 *   <Button variant="outline" size="icon">⧉</Button>
 * </Tooltip>
 * ```
 */
export function Tooltip({
  content,
  side = "top",
  children,
  className,
}: TooltipProps) {
  const tooltipId = React.useId();

  return (
    <span
      data-slot="tooltip"
      aria-describedby={tooltipId}
      className={cn("group relative inline-flex", className)}
    >
      {children}
      <span
        id={tooltipId}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-[var(--radius-sm)] bg-foreground px-2.5 py-1 text-xs font-medium text-background shadow-md opacity-0 transition-all duration-150",
          "group-hover:opacity-100 group-focus-within:opacity-100",
          side === "top"
            ? "bottom-[calc(100%+6px)] translate-y-1 group-hover:translate-y-0 group-focus-within:translate-y-0"
            : "top-[calc(100%+6px)] -translate-y-1 group-hover:translate-y-0 group-focus-within:translate-y-0"
        )}
      >
        {content}
      </span>
    </span>
  );
}
Tooltip.displayName = "Tooltip";

export default Tooltip;

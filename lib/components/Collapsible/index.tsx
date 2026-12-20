import * as React from "react";
import { cn } from "@/utils/cn";
import { useControllable } from "@/primitives";

/** Props for {@link Collapsible}. */
export interface CollapsibleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Trigger element or label that toggles content visibility. */
  trigger: React.ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. @default false */
  defaultOpen?: boolean;
  /** Fired whenever the open state toggles. */
  onOpenChange?: (open: boolean) => void;
}

/**
 * Single-section Collapsible container with smooth CSS grid-rows animation.
 *
 * @example
 * ```tsx
 * <Collapsible trigger="Show invoice details">
 *   <p>Breakdown content...</p>
 * </Collapsible>
 * ```
 */
export function Collapsible({
  className,
  trigger,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: CollapsibleProps) {
  const [open, setOpen] = useControllable({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const contentId = React.useId();

  return (
    <div
      data-slot="collapsible"
      data-state={open ? "open" : "closed"}
      className={cn("w-full space-y-2", className)}
      {...props}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen(!open)}
        className="flex w-full cursor-pointer items-center justify-between rounded-[var(--radius-md)] border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
      >
        <span>{trigger}</span>
        <span aria-hidden="true" className="text-xs text-muted-foreground">
          {open ? "−" : "+"}
        </span>
      </button>

      <div
        id={contentId}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
Collapsible.displayName = "Collapsible";

export default Collapsible;

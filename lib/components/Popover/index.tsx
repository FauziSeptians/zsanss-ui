import * as React from "react";
import { cn } from "@/utils/cn";
import { useClickOutside, useControllable, useEscapeKey } from "@/primitives";

/** Props for {@link Popover}. */
export interface PopoverProps {
  /** Trigger element that toggles the popover on click. */
  trigger: React.ReactNode;
  /** Floating panel contents. */
  children: React.ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. @default false */
  defaultOpen?: boolean;
  /** Fired when open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Horizontal alignment relative to trigger. @default "start" */
  align?: "start" | "end";
  /** Additional CSS classes for the floating panel. */
  className?: string;
}

/**
 * Floating Popover panel using native click-outside and Escape handling.
 *
 * @example
 * ```tsx
 * <Popover trigger={<Button variant="outline">Filter</Button>}>
 *   <Input placeholder="Min amount..." />
 * </Popover>
 * ```
 */
export function Popover({
  trigger,
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  align = "start",
  className,
}: PopoverProps) {
  const [open, setOpen] = useControllable({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const rootRef = React.useRef<HTMLDivElement>(null);

  useClickOutside(rootRef, () => setOpen(false), open);
  useEscapeKey(() => setOpen(false), open);

  return (
    <div ref={rootRef} data-slot="popover" className="relative inline-block">
      <div onClick={() => setOpen(!open)} className="inline-flex">
        {trigger}
      </div>
      {open && (
        <div
          role="dialog"
          data-slot="popover-content"
          className={cn(
            "absolute z-50 mt-2 w-72 rounded-[var(--radius-lg)] border border-border bg-popover p-4 text-popover-foreground shadow-lg zs-animate-pop-in",
            align === "end" ? "right-0" : "left-0",
            className
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}
Popover.displayName = "Popover";

export default Popover;

import * as React from "react";
import { cn } from "@/utils/cn";

/** Keyboard shortcut badge (`<kbd>`). */
export const Kbd = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, ...props }, ref) => (
  <kbd
    ref={ref}
    data-slot="kbd"
    className={cn(
      "inline-flex h-5 items-center justify-center rounded-[4px] border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground shadow-[0_1px_0_var(--border)]",
      className
    )}
    {...props}
  />
));
Kbd.displayName = "Kbd";

export default Kbd;

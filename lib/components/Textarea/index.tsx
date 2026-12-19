import * as React from "react";
import { cn } from "@/utils/cn";

/** Props for {@link Textarea}. */
export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Applies invalid border/ring styling paired with `aria-invalid`. */
  invalid?: boolean;
}

/**
 * Accessible native Textarea matching {@link Input} styling.
 *
 * @example
 * ```tsx
 * <Textarea placeholder="Describe your project..." rows={4} />
 * ```
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, ...props }, ref) => (
    <textarea
      ref={ref}
      data-slot="textarea"
      aria-invalid={invalid || props["aria-invalid"] || undefined}
      className={cn(
        "flex min-h-[84px] w-full rounded-[var(--radius-md)] border border-input bg-transparent px-3 py-2 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow]",
        "placeholder:text-muted-foreground",
        "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/25",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

export default Textarea;

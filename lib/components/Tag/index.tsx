import * as React from "react";
import { cn } from "@/utils/cn";

/** Props for {@link Tag}. */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Renders a dismiss button (`×`) when provided. */
  onRemove?: () => void;
  /** Visual tone preset. @default "default" */
  variant?: "default" | "primary" | "outline";
}

/** Compact removable Tag / Chip for active filters and categories. */
export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ className, onRemove, variant = "default", children, ...props }, ref) => (
    <span
      ref={ref}
      data-slot="tag"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 text-xs font-medium",
        variant === "default" && "border-transparent bg-secondary text-secondary-foreground",
        variant === "primary" && "border-transparent bg-primary text-primary-foreground",
        variant === "outline" && "border-border bg-transparent text-foreground",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          aria-label="Remove tag"
          onClick={onRemove}
          className="cursor-pointer rounded-xs leading-none opacity-70 transition-opacity hover:opacity-100"
        >
          ×
        </button>
      )}
    </span>
  )
);
Tag.displayName = "Tag";

export default Tag;

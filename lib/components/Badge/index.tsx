import * as React from "react";
import { cn } from "@/utils/cn";
import { variants, type VariantProps } from "@/utils/variants";

export const badgeVariants = variants({
  base: "inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  variants: {
    variant: {
      default: "border-transparent bg-primary text-primary-foreground",
      secondary: "border-transparent bg-secondary text-secondary-foreground",
      outline: "border-border bg-transparent text-foreground",
      destructive:
        "border-transparent bg-destructive text-destructive-foreground",
      success:
        "border-success/30 bg-success/15 text-success",
      warning:
        "border-warning/30 bg-warning/15 text-warning",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

/**
 * Native Badge component for statuses, labels, and counts.
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span
      ref={ref}
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
);
Badge.displayName = "Badge";

export default Badge;

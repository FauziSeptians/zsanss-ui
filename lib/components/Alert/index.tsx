import * as React from "react";
import { cn } from "@/utils/cn";
import { variants, type VariantProps } from "@/utils/variants";

export const alertVariants = variants({
  base: "relative w-full rounded-[var(--radius-lg)] border px-4 py-3 text-sm grid gap-1",
  variants: {
    variant: {
      default: "border-border bg-card text-card-foreground",
      destructive:
        "border-destructive/50 bg-destructive/5 text-destructive [&_[data-slot=alert-description]]:text-destructive/90",
      success:
        "border-success/50 bg-success/5 text-success [&_[data-slot=alert-description]]:text-foreground/80",
      warning:
        "border-warning/50 bg-warning/5 text-warning [&_[data-slot=alert-description]]:text-foreground/80",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export const AlertRoot = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      data-slot="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
);
AlertRoot.displayName = "Alert";

export const AlertTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    data-slot="alert-title"
    className={cn("font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
AlertTitle.displayName = "AlertTitle";

export const AlertDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="alert-description"
    className={cn("text-sm text-muted-foreground leading-relaxed", className)}
    {...props}
  />
));
AlertDescription.displayName = "AlertDescription";

/**
 * Compound native Alert component for inline notifications and feedback.
 */
export const Alert = Object.assign(AlertRoot, {
  Title: AlertTitle,
  Description: AlertDescription,
});

export default Alert;

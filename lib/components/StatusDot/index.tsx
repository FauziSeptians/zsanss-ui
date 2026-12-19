import * as React from "react";
import { cn } from "@/utils/cn";

/** Status color preset for {@link StatusDot}. */
export type StatusDotTone = "online" | "offline" | "busy" | "warning";

/** Props for {@link StatusDot}. */
export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Semantic color tone. @default "online" */
  tone?: StatusDotTone;
  /** Adds a subtle ping animation for live statuses. @default false */
  pulse?: boolean;
  /** Optional text label rendered beside the dot. */
  label?: React.ReactNode;
}

const dotToneClasses: Record<StatusDotTone, string> = {
  online: "bg-success",
  offline: "bg-muted-foreground",
  busy: "bg-destructive",
  warning: "bg-warning",
};

/** Minimal status indicator dot with optional pulse animation. */
export const StatusDot = React.forwardRef<HTMLSpanElement, StatusDotProps>(
  ({ className, tone = "online", pulse = false, label, ...props }, ref) => (
    <span
      ref={ref}
      data-slot="status-dot"
      className={cn("inline-flex items-center gap-1.5 text-xs text-foreground", className)}
      {...props}
    >
      <span className="relative inline-flex h-2 w-2">
        {pulse && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-60",
              dotToneClasses[tone]
            )}
          />
        )}
        <span
          aria-hidden="true"
          className={cn("relative inline-flex h-2 w-2 rounded-full", dotToneClasses[tone])}
        />
      </span>
      {label && <span>{label}</span>}
    </span>
  )
);
StatusDot.displayName = "StatusDot";

export default StatusDot;

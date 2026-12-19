import * as React from "react";
import { cn } from "@/utils/cn";

/** Props for {@link StatCard}. */
export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Metric label shown at the top. */
  label: React.ReactNode;
  /** Main KPI figure. */
  value: React.ReactNode;
  /** Optional delta or helper text (e.g. `+18.4% this month`). */
  delta?: React.ReactNode;
  /** Semantic tone for the delta label. @default "neutral" */
  trend?: "up" | "down" | "neutral";
}

/** Lightweight KPI / metric card for dashboards. */
export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ className, label, value, delta, trend = "neutral", ...props }, ref) => (
    <div
      ref={ref}
      data-slot="stat-card"
      className={cn(
        "rounded-[var(--radius-lg)] border border-border bg-card p-5 text-card-foreground shadow-xs",
        className
      )}
      {...props}
    >
      <div className="text-xs font-medium text-muted-foreground">{label}</div>
      <div className="mt-1.5 text-2xl font-bold tracking-tight">{value}</div>
      {delta && (
        <div
          className={cn(
            "mt-1 text-xs font-medium",
            trend === "up" && "text-success",
            trend === "down" && "text-destructive",
            trend === "neutral" && "text-muted-foreground"
          )}
        >
          {delta}
        </div>
      )}
    </div>
  )
);
StatCard.displayName = "StatCard";

export default StatCard;

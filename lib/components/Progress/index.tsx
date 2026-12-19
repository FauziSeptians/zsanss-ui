import * as React from "react";
import { cn } from "@/utils/cn";

/** Props for {@link Progress}. */
export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current progress value between `0` and `max`. */
  value: number;
  /** Maximum value. @default 100 */
  max?: number;
}

/** Accessible linear Progress bar. */
export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, max = 100, ...props }, ref) => {
    const pct = Math.max(0, Math.min(100, (value / max) * 100));
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        data-slot="progress"
        className={cn("h-2 w-full overflow-hidden rounded-full bg-muted", className)}
        {...props}
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    );
  }
);
Progress.displayName = "Progress";

export default Progress;

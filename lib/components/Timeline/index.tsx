import * as React from "react";
import { cn } from "@/utils/cn";

/** Single timeline entry for {@link Timeline}. */
export interface TimelineItem {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  time?: React.ReactNode;
  tone?: "default" | "success" | "warning" | "destructive";
}

/** Props for {@link Timeline}. */
export interface TimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  items: TimelineItem[];
}

const dotTones = {
  default: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
};

/** Vertical Timeline for project tracking, order history, and audit logs. */
export const Timeline = React.forwardRef<HTMLOListElement, TimelineProps>(
  ({ className, items, ...props }, ref) => (
    <ol
      ref={ref}
      data-slot="timeline"
      className={cn("relative space-y-5 border-l border-border pl-5", className)}
      {...props}
    >
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span
            aria-hidden="true"
            className={cn(
              "absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-background",
              dotTones[item.tone ?? "default"]
            )}
          />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="text-sm font-medium text-foreground">{item.title}</div>
            {item.time && (
              <time className="text-xs text-muted-foreground">{item.time}</time>
            )}
          </div>
          {item.description && (
            <p className="mt-0.5 text-xs text-muted-foreground">{item.description}</p>
          )}
        </li>
      ))}
    </ol>
  )
);
Timeline.displayName = "Timeline";

export default Timeline;

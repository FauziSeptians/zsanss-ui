import * as React from "react";
import { cn } from "@/utils/cn";
import { useControllable } from "@/primitives";

/** Single segmented button option for {@link ToggleGroup}. */
export interface ToggleGroupItem {
  value: string;
  label: React.ReactNode;
}

/** Props for {@link ToggleGroup}. */
export interface ToggleGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Available options. */
  items: ToggleGroupItem[];
  /** Controlled active value. */
  value?: string;
  /** Default active value when uncontrolled. */
  defaultValue?: string;
  /** Fired when active option changes. */
  onValueChange?: (value: string) => void;
}

/** Segmented ToggleGroup control (e.g. `Daily | Weekly | Monthly`). */
export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (
    { className, items, value: valueProp, defaultValue = "", onValueChange, ...props },
    ref
  ) => {
    const [value, setValue] = useControllable({
      value: valueProp,
      defaultValue,
      onChange: onValueChange,
    });

    return (
      <div
        ref={ref}
        role="group"
        data-slot="toggle-group"
        className={cn(
          "inline-flex items-center gap-0.5 rounded-[var(--radius-md)] bg-muted p-1",
          className
        )}
        {...props}
      >
        {items.map((item) => {
          const active = item.value === value;
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={active}
              onClick={() => setValue(item.value)}
              className={cn(
                "cursor-pointer rounded-[var(--radius-sm)] px-3 py-1 text-xs font-medium transition-all zs-press",
                active
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    );
  }
);
ToggleGroup.displayName = "ToggleGroup";

export default ToggleGroup;

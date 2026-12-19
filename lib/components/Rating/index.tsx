import * as React from "react";
import { cn } from "@/utils/cn";
import { useControllable } from "@/primitives";

/** Props for {@link Rating}. */
export interface RatingProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Controlled star rating value (`0`–`max`). */
  value?: number;
  /** Initial rating when uncontrolled. @default 0 */
  defaultValue?: number;
  /** Maximum number of stars. @default 5 */
  max?: number;
  /** Fired when a star is clicked. */
  onValueChange?: (value: number) => void;
  /** Disables interaction for display-only ratings. @default false */
  readOnly?: boolean;
}

/** Accessible native star Rating component. */
export const Rating = React.forwardRef<HTMLDivElement, RatingProps>(
  (
    {
      className,
      value: valueProp,
      defaultValue = 0,
      max = 5,
      onValueChange,
      readOnly = false,
      ...props
    },
    ref
  ) => {
    const [value, setValue] = useControllable({
      value: valueProp,
      defaultValue,
      onChange: onValueChange,
    });
    const [hovered, setHovered] = React.useState(0);

    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-label="Rating"
        data-slot="rating"
        onMouseLeave={() => setHovered(0)}
        className={cn("inline-flex items-center gap-1", className)}
        {...props}
      >
        {Array.from({ length: max }, (_, idx) => {
          const star = idx + 1;
          const active = star <= (hovered || value);
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} star${star > 1 ? "s" : ""}`}
              disabled={readOnly}
              onMouseEnter={() => !readOnly && setHovered(star)}
              onClick={() => !readOnly && setValue(star)}
              className={cn(
                "text-lg leading-none transition-transform outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs",
                !readOnly && "cursor-pointer hover:scale-110",
                active ? "text-warning" : "text-muted-foreground/40"
              )}
            >
              ★
            </button>
          );
        })}
      </div>
    );
  }
);
Rating.displayName = "Rating";

export default Rating;

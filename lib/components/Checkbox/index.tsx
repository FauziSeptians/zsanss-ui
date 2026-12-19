import * as React from "react";
import { cn } from "@/utils/cn";

/** Props for {@link Checkbox}. */
export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Optional inline label rendered beside the checkbox. */
  label?: React.ReactNode;
}

/**
 * Accessible native Checkbox with a crisp inline SVG checkmark.
 *
 * @example
 * ```tsx
 * <Checkbox label="Accept terms and conditions" defaultChecked />
 * ```
 */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, disabled, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <label
        htmlFor={inputId}
        data-slot="checkbox-wrapper"
        className={cn(
          "inline-flex items-center gap-2 text-sm text-foreground select-none",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
      >
        <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            disabled={disabled}
            data-slot="checkbox"
            className="peer sr-only"
            {...props}
          />
          <span
            aria-hidden="true"
            className={cn(
              "grid h-4 w-4 place-items-center rounded-[4px] border border-input bg-transparent text-primary-foreground transition-colors",
              "peer-checked:border-primary peer-checked:bg-primary",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background"
            )}
          >
            <svg
              className="h-3 w-3 opacity-0 transition-opacity peer-checked:opacity-100"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
        </span>
        {label && <span>{label}</span>}
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";

export default Checkbox;

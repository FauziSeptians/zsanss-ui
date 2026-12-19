import * as React from "react";
import { cn } from "@/utils/cn";

/** Props for {@link CurrencyInput}. */
export interface CurrencyInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> {
  /** Numeric value (unformatted integer/number). */
  value?: number;
  /** Fired with the parsed numeric value as the user types. */
  onValueChange?: (value: number) => void;
  /** Currency prefix displayed inside the left box. @default "Rp" */
  prefix?: string;
  /** Locale used for thousand-separator formatting. @default "id-ID" */
  locale?: string;
  /** Marks the field visually invalid. */
  invalid?: boolean;
}

/** Numeric input with automatic thousand-separator currency formatting (default: IDR `Rp`). */
export const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  (
    {
      className,
      value = 0,
      onValueChange,
      prefix = "Rp",
      locale = "id-ID",
      invalid,
      disabled,
      ...props
    },
    ref
  ) => {
    const formatted = value ? value.toLocaleString(locale) : "";

    return (
      <div
        data-slot="currency-input"
        className={cn(
          "flex h-9 w-full items-center overflow-hidden rounded-[var(--radius-md)] border border-input bg-transparent transition-[border-color,box-shadow]",
          "focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/25",
          invalid && "border-destructive focus-within:border-destructive focus-within:ring-destructive/25",
          disabled && "pointer-events-none opacity-50",
          className
        )}
      >
        <span className="grid h-full shrink-0 place-items-center border-r border-input bg-muted px-2.5 text-xs font-semibold text-muted-foreground">
          {prefix}
        </span>
        <input
          ref={ref}
          type="text"
          inputMode="numeric"
          disabled={disabled}
          aria-invalid={invalid || undefined}
          value={formatted}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "");
            onValueChange?.(digits ? Number(digits) : 0);
          }}
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          {...props}
        />
      </div>
    );
  }
);
CurrencyInput.displayName = "CurrencyInput";

export default CurrencyInput;

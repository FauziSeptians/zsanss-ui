import * as React from "react";
import { cn } from "@/utils/cn";
import { useControllable } from "@/primitives";

interface RadioGroupContextValue {
  name: string;
  value: string;
  setValue: (value: string) => void;
  disabled?: boolean;
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(
  null
);

/** Props for {@link RadioGroup}. */
export interface RadioGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value when uncontrolled. */
  defaultValue?: string;
  /** Callback fired when selection changes. */
  onValueChange?: (value: string) => void;
  /** Optional HTML radio group `name`. */
  name?: string;
  /** Disables all items inside the group. */
  disabled?: boolean;
}

/**
 * Accessible native RadioGroup (`role="radiogroup"`).
 *
 * @example
 * ```tsx
 * <RadioGroup defaultValue="bank">
 *   <RadioGroup.Item value="bank" label="Bank Transfer" />
 *   <RadioGroup.Item value="qris" label="QRIS Instant" />
 * </RadioGroup>
 * ```
 */
export const RadioGroupRoot = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      className,
      value: valueProp,
      defaultValue = "",
      onValueChange,
      name,
      disabled,
      ...props
    },
    ref
  ) => {
    const [value, setValue] = useControllable({
      value: valueProp,
      defaultValue,
      onChange: onValueChange,
    });
    const generatedName = React.useId();

    const ctx = React.useMemo(
      () => ({ name: name ?? generatedName, value, setValue, disabled }),
      [name, generatedName, value, setValue, disabled]
    );

    return (
      <RadioGroupContext.Provider value={ctx}>
        <div
          ref={ref}
          role="radiogroup"
          data-slot="radio-group"
          className={cn("grid gap-2.5", className)}
          {...props}
        />
      </RadioGroupContext.Provider>
    );
  }
);
RadioGroupRoot.displayName = "RadioGroup";

/** Props for {@link RadioGroupItem}. */
export interface RadioGroupItemProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value"> {
  /** Option value associated with this radio item. */
  value: string;
  /** Optional inline label displayed next to the radio circle. */
  label?: React.ReactNode;
}

export const RadioGroupItem = React.forwardRef<
  HTMLInputElement,
  RadioGroupItemProps
>(({ className, value, label, disabled, id, ...props }, ref) => {
  const ctx = React.useContext(RadioGroupContext);
  if (!ctx) {
    throw new Error("<RadioGroup.Item /> must be rendered inside <RadioGroup />.");
  }
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const isDisabled = disabled ?? ctx.disabled;
  const checked = ctx.value === value;

  return (
    <label
      htmlFor={inputId}
      data-slot="radio-group-item"
      className={cn(
        "inline-flex items-center gap-2 text-sm text-foreground select-none",
        isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className
      )}
    >
      <input
        ref={ref}
        id={inputId}
        type="radio"
        name={ctx.name}
        value={value}
        checked={checked}
        disabled={isDisabled}
        onChange={() => ctx.setValue(value)}
        className="peer sr-only"
        {...props}
      />
      <span
        aria-hidden="true"
        className={cn(
          "grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors",
          checked ? "border-primary" : "border-input",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background"
        )}
      >
        <span
          className={cn(
            "h-2 w-2 rounded-full bg-primary transition-transform",
            checked ? "scale-100" : "scale-0"
          )}
        />
      </span>
      {label && <span>{label}</span>}
    </label>
  );
});
RadioGroupItem.displayName = "RadioGroupItem";

export const RadioGroup = Object.assign(RadioGroupRoot, {
  Item: RadioGroupItem,
});

export default RadioGroup;

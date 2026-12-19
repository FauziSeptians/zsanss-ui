import * as React from "react";
import { cn } from "@/utils/cn";
import { useControllable } from "@/primitives";

/** Props for {@link PinInput}. */
export interface PinInputProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Number of PIN/OTP digits. @default 6 */
  length?: number;
  /** Controlled PIN string value. */
  value?: string;
  /** Initial PIN value when uncontrolled. @default "" */
  defaultValue?: string;
  /** Fired whenever the PIN value changes. */
  onChange?: (value: string) => void;
  /** Fired when all digits have been entered. */
  onComplete?: (value: string) => void;
  /** Masks entered digits like a password input. @default false */
  masked?: boolean;
  /** Disables all digit inputs. @default false */
  disabled?: boolean;
  /** Marks the group invalid for styling/accessibility. */
  invalid?: boolean;
}

/**
 * Native accessible PIN / OTP input using semantic design tokens.
 * Supports paste, Backspace navigation, and ArrowLeft/ArrowRight movement.
 *
 * @example
 * ```tsx
 * <PinInput length={6} onComplete={(code) => verifyOtp(code)} />
 * ```
 */
export const PinInput = React.forwardRef<HTMLDivElement, PinInputProps>(
  (
    {
      className,
      length = 6,
      value: valueProp,
      defaultValue = "",
      onChange,
      onComplete,
      masked = false,
      disabled = false,
      invalid = false,
      ...props
    },
    ref
  ) => {
    const [value, setValue] = useControllable({
      value: valueProp,
      defaultValue,
      onChange,
    });
    const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

    const digits = Array.from({ length }, (_, i) => value[i] ?? "");

    const updateDigits = (nextDigits: string[]) => {
      const next = nextDigits.join("").slice(0, length);
      setValue(next);
      if (next.length === length && !nextDigits.includes("")) {
        onComplete?.(next);
      }
    };

    const handleChange = (index: number, raw: string) => {
      const clean = raw.replace(/\D/g, "");
      if (!clean) {
        const next = [...digits];
        next[index] = "";
        updateDigits(next);
        return;
      }

      const next = [...digits];
      const chars = clean.slice(0, length - index).split("");
      chars.forEach((ch, offset) => {
        next[index + offset] = ch;
      });
      updateDigits(next);

      const nextFocus = Math.min(index + chars.length, length - 1);
      inputRefs.current[nextFocus]?.focus();
    };

    const handleKeyDown = (
      index: number,
      event: React.KeyboardEvent<HTMLInputElement>
    ) => {
      if (event.key === "Backspace" && !digits[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      } else if (event.key === "ArrowLeft" && index > 0) {
        inputRefs.current[index - 1]?.focus();
      } else if (event.key === "ArrowRight" && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    };

    return (
      <div
        ref={ref}
        role="group"
        aria-label="Enter PIN code"
        data-slot="pin-input"
        className={cn("inline-flex items-center gap-2", className)}
        {...props}
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type={masked ? "password" : "text"}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={length}
            value={digit}
            disabled={disabled}
            aria-label={`PIN digit ${index + 1}`}
            aria-invalid={invalid || undefined}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={cn(
              "h-11 w-10 rounded-[var(--radius-md)] border border-input bg-transparent text-center text-base font-semibold text-foreground shadow-xs outline-none transition-[border-color,box-shadow]",
              "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25",
              "disabled:cursor-not-allowed disabled:opacity-50",
              "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/25"
            )}
          />
        ))}
      </div>
    );
  }
);
PinInput.displayName = "PinInput";

export default PinInput;

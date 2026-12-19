import * as React from "react";
import { cn } from "@/utils/cn";

/** Single step definition for {@link Stepper}. */
export interface StepItem {
  id: string;
  label: React.ReactNode;
  description?: React.ReactNode;
}

/** Props for {@link Stepper}. */
export interface StepperProps extends React.HTMLAttributes<HTMLOListElement> {
  /** Ordered list of steps. */
  steps: StepItem[];
  /** Zero-based index of the currently active step. */
  currentStep: number;
  /** Optional click handler to jump to a step. */
  onStepClick?: (index: number) => void;
}

/** Accessible multi-step progress indicator (revamped native v2). */
export const Stepper = React.forwardRef<HTMLOListElement, StepperProps>(
  ({ className, steps, currentStep, onStepClick, ...props }, ref) => (
    <ol
      ref={ref}
      data-slot="stepper"
      className={cn("flex w-full items-center gap-2", className)}
      {...props}
    >
      {steps.map((step, index) => {
        const isDone = index < currentStep;
        const isCurrent = index === currentStep;
        const interactive = Boolean(onStepClick);

        return (
          <li
            key={step.id}
            aria-current={isCurrent ? "step" : undefined}
            className={cn("flex items-center gap-2", index < steps.length - 1 && "flex-1")}
          >
            <button
              type="button"
              disabled={!interactive}
              onClick={() => onStepClick?.(index)}
              className={cn(
                "flex shrink-0 items-center gap-2 text-left outline-none",
                interactive && "cursor-pointer"
              )}
            >
              <span
                className={cn(
                  "grid h-7 w-7 place-items-center rounded-full border text-xs font-semibold transition-colors",
                  isDone && "border-primary bg-primary text-primary-foreground",
                  isCurrent && "border-primary bg-primary/10 text-primary",
                  !isDone && !isCurrent && "border-border text-muted-foreground"
                )}
              >
                {isDone ? "✓" : index + 1}
              </span>
              <span className="hidden sm:grid">
                <span
                  className={cn(
                    "text-xs font-semibold leading-none",
                    isCurrent || isDone ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {step.label}
                </span>
                {step.description && (
                  <span className="mt-0.5 text-[11px] text-muted-foreground">
                    {step.description}
                  </span>
                )}
              </span>
            </button>
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  "h-px flex-1 transition-colors",
                  isDone ? "bg-primary" : "bg-border"
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  )
);
Stepper.displayName = "Stepper";

export default Stepper;

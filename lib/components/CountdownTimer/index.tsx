import * as React from "react";
import { cn } from "@/utils/cn";

/** Props for {@link CountdownTimer}. */
export interface CountdownTimerProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Initial duration in seconds. */
  seconds: number;
  /** Fired once when the timer reaches `0`. */
  onComplete?: () => void;
  /** Optional paused flag. @default false */
  paused?: boolean;
}

/** Lightweight CountdownTimer (`MM:SS`) for OTP resend or payment expiry windows. */
export function CountdownTimer({
  className,
  seconds,
  onComplete,
  paused = false,
  ...props
}: CountdownTimerProps) {
  const [remaining, setRemaining] = React.useState(Math.max(0, seconds));

  React.useEffect(() => {
    setRemaining(Math.max(0, seconds));
  }, [seconds]);

  React.useEffect(() => {
    if (paused || remaining <= 0) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, remaining, onComplete]);

  const mins = String(Math.floor(remaining / 60)).padStart(2, "0");
  const secs = String(remaining % 60).padStart(2, "0");

  return (
    <span
      role="timer"
      data-slot="countdown-timer"
      className={cn("font-mono text-sm font-semibold tabular-nums text-foreground", className)}
      {...props}
    >
      {mins}:{secs}
    </span>
  );
}
CountdownTimer.displayName = "CountdownTimer";

export default CountdownTimer;

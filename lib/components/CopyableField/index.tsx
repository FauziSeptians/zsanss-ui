import * as React from "react";
import { cn } from "@/utils/cn";
import { CopyButton } from "../CopyButton";

/** Props for {@link CopyableField}. */
export interface CopyableFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Read-only string value displayed and copied on click. */
  value: string;
  /** Optional monospace font rendering for keys/codes. @default true */
  mono?: boolean;
  /** Fired after the value is copied. */
  onCopied?: (value: string) => void;
}

/** Read-only Input paired with a one-click {@link CopyButton} for VA numbers, referral links, or API keys. */
export const CopyableField = React.forwardRef<HTMLDivElement, CopyableFieldProps>(
  ({ className, value, mono = true, onCopied, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="copyable-field"
      className={cn(
        "flex h-9 w-full items-center gap-1 rounded-[var(--radius-md)] border border-input bg-muted/40 pl-3 pr-1",
        className
      )}
      {...props}
    >
      <input
        type="text"
        readOnly
        value={value}
        className={cn(
          "min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none",
          mono && "font-mono text-xs"
        )}
      />
      <CopyButton value={value} onCopied={onCopied} className="h-7 shrink-0 px-2.5 text-xs" />
    </div>
  )
);
CopyableField.displayName = "CopyableField";

export default CopyableField;

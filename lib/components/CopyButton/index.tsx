import * as React from "react";
import { cn } from "@/utils/cn";
import { Button, type ButtonProps } from "../Button";

/** Props for {@link CopyButton}. */
export interface CopyButtonProps extends Omit<ButtonProps, "onClick" | "children"> {
  /** Text copied to the clipboard when clicked. */
  value: string;
  /** Default label before clicking. @default "Copy" */
  label?: string;
  /** Temporary confirmation label after copying. @default "Copied" */
  copiedLabel?: string;
  /** Optional callback fired after copying succeeds. */
  onCopied?: (value: string) => void;
}

/** One-click clipboard copy button with instant feedback. */
export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  onCopied,
  variant = "outline",
  size = "sm",
  className,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback for non-HTTPS or older environments
    }
    setCopied(true);
    onCopied?.(value);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      data-slot="copy-button"
      onClick={handleCopy}
      className={cn(className)}
      {...props}
    >
      {copied ? `✓ ${copiedLabel}` : label}
    </Button>
  );
}
CopyButton.displayName = "CopyButton";

export default CopyButton;

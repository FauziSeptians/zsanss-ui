import * as React from "react";
import { cn } from "@/utils/cn";
import { Dialog } from "@/components/Dialog";
import { Button } from "@/components/Button";

/** Props for {@link ConfirmDialog}. */
export interface ConfirmDialogProps {
  /** Controlled open state. */
  open: boolean;
  /** Callback fired when open state changes. */
  onOpenChange: (open: boolean) => void;
  /** Dialog heading. */
  title: React.ReactNode;
  /** Descriptive explanation of the action. */
  description?: React.ReactNode;
  /** Confirm button label. @default "Confirm" */
  confirmLabel?: string;
  /** Cancel button label. @default "Cancel" */
  cancelLabel?: string;
  /** Marks the confirm action destructive (red). @default false */
  destructive?: boolean;
  /** Shows spinner on confirm button during async operations. @default false */
  loading?: boolean;
  /** Fired when the user clicks the confirm button. */
  onConfirm: () => void;
}

/**
 * Molecule built on top of {@link Dialog} for instant delete/action confirmations
 * without rewriting modal boilerplate in every freelance project.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  loading = false,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Dialog.Content size="sm">
        <Dialog.Header>
          <Dialog.Title>{title}</Dialog.Title>
          {description && (
            <Dialog.Description>{description}</Dialog.Description>
          )}
        </Dialog.Header>
        <Dialog.Footer>
          <Button
            variant="outline"
            disabled={loading}
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "destructive" : "default"}
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}
ConfirmDialog.displayName = "ConfirmDialog";

/** Props for {@link FilterToolbar}. */
export interface FilterToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Left slot (typically {@link SearchBar} + filter controls). */
  left?: React.ReactNode;
  /** Right slot (typically primary CTA button like "Add New"). */
  right?: React.ReactNode;
}

/** Responsive toolbar molecule for CRUD & table headers. */
export function FilterToolbar({
  className,
  left,
  right,
  ...props
}: FilterToolbarProps) {
  return (
    <div
      data-slot="filter-toolbar"
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
      {...props}
    >
      <div className="flex flex-1 flex-wrap items-center gap-2">{left}</div>
      {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
    </div>
  );
}
FilterToolbar.displayName = "FilterToolbar";

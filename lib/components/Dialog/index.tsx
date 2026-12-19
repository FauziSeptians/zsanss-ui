import * as React from "react";
import { cn } from "@/utils/cn";
import { variants, type VariantProps } from "@/utils/variants";
import {
  Portal,
  useControllable,
  useEscapeKey,
  useFocusTrap,
  useScrollLock,
} from "@/primitives";

/**
 * Available width presets for {@link DialogContent}.
 */
export const dialogContentVariants = variants({
  base: [
    "relative z-50 grid w-full gap-4 rounded-[var(--radius-lg)] border border-border bg-card p-6 text-card-foreground shadow-lg outline-none",
    "zs-animate-zoom-in",
  ],
  variants: {
    size: {
      sm: "max-w-sm",
      md: "max-w-md",
      lg: "max-w-lg",
      xl: "max-w-xl",
      full: "max-w-[calc(100vw-2rem)]",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

interface DialogContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
  descriptionId: string;
}

const DialogContext = React.createContext<DialogContextValue | null>(null);

function useDialogContext(component: string): DialogContextValue {
  const ctx = React.useContext(DialogContext);
  if (!ctx) {
    throw new Error(`<${component} /> must be rendered inside <Dialog />.`);
  }
  return ctx;
}

/**
 * Props for the root {@link Dialog} component.
 */
export interface DialogProps {
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when used uncontrolled. @default false */
  defaultOpen?: boolean;
  /** Callback invoked whenever the dialog open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Dialog trigger and content sub-components. */
  children: React.ReactNode;
}

/**
 * Accessible native modal Dialog built without `@headlessui/react` or Radix UI.
 * Supports both controlled (`open`/`onOpenChange`) and uncontrolled (`defaultOpen`) usage.
 *
 * @example
 * ```tsx
 * <Dialog>
 *   <Dialog.Trigger asChild>
 *     <Button>Open Dialog</Button>
 *   </Dialog.Trigger>
 *   <Dialog.Content size="md">
 *     <Dialog.Header>
 *       <Dialog.Title>Confirm Action</Dialog.Title>
 *       <Dialog.Description>This cannot be undone.</Dialog.Description>
 *     </Dialog.Header>
 *     <Dialog.Footer>
 *       <Dialog.Close asChild>
 *         <Button variant="outline">Cancel</Button>
 *       </Dialog.Close>
 *       <Button variant="destructive">Delete</Button>
 *     </Dialog.Footer>
 *   </Dialog.Content>
 * </Dialog>
 * ```
 */
export function DialogRoot({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: DialogProps) {
  const [open, setOpen] = useControllable({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const baseId = React.useId();

  const value = React.useMemo<DialogContextValue>(
    () => ({
      open,
      setOpen,
      titleId: `${baseId}-title`,
      descriptionId: `${baseId}-description`,
    }),
    [open, setOpen, baseId]
  );

  return (
    <DialogContext.Provider value={value}>{children}</DialogContext.Provider>
  );
}
DialogRoot.displayName = "Dialog";

/**
 * Props for {@link DialogTrigger}.
 */
export interface DialogTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Renders the child element directly with click handling instead of wrapping in a `<button>`. */
  asChild?: boolean;
}

/**
 * Opens the parent {@link Dialog} when clicked.
 */
export const DialogTrigger = React.forwardRef<
  HTMLButtonElement,
  DialogTriggerProps
>(({ asChild, onClick, children, ...props }, ref) => {
  const { setOpen } = useDialogContext("Dialog.Trigger");

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented) {
      setOpen(true);
    }
  };

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{
      onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    }>;
    return React.cloneElement(child, {
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        child.props.onClick?.(e);
        handleClick(e);
      },
    });
  }

  return (
    <button
      ref={ref}
      type="button"
      data-slot="dialog-trigger"
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
});
DialogTrigger.displayName = "DialogTrigger";

/**
 * Props for {@link DialogClose}.
 */
export interface DialogCloseProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Renders the child element directly with close handling instead of wrapping in a `<button>`. */
  asChild?: boolean;
}

/**
 * Closes the parent {@link Dialog} when clicked.
 */
export const DialogClose = React.forwardRef<
  HTMLButtonElement,
  DialogCloseProps
>(({ asChild, onClick, children, ...props }, ref) => {
  const { setOpen } = useDialogContext("Dialog.Close");

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented) {
      setOpen(false);
    }
  };

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{
      onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    }>;
    return React.cloneElement(child, {
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        child.props.onClick?.(e);
        handleClick(e);
      },
    });
  }

  return (
    <button
      ref={ref}
      type="button"
      data-slot="dialog-close"
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
});
DialogClose.displayName = "DialogClose";

/**
 * Props for {@link DialogContent}.
 */
export interface DialogContentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dialogContentVariants> {
  /** Closes the dialog when clicking the backdrop overlay. @default true */
  closeOnOverlayClick?: boolean;
  /** Closes the dialog when pressing the Escape key. @default true */
  closeOnEscape?: boolean;
  /** Shows a minimal top-right close icon button. @default true */
  showCloseButton?: boolean;
}

/**
 * Main modal panel rendered inside a native React Portal with focus trapping,
 * scroll locking, and pure CSS zoom/fade animations.
 */
export const DialogContent = React.forwardRef<
  HTMLDivElement,
  DialogContentProps
>(
  (
    {
      className,
      size,
      closeOnOverlayClick = true,
      closeOnEscape = true,
      showCloseButton = true,
      children,
      ...props
    },
    ref
  ) => {
    const { open, setOpen, titleId, descriptionId } =
      useDialogContext("Dialog.Content");
    const panelRef = React.useRef<HTMLDivElement | null>(null);

    useEscapeKey(() => setOpen(false), open && closeOnEscape);
    useScrollLock(open);
    useFocusTrap(panelRef, open);

    const setRefs = (node: HTMLDivElement | null) => {
      panelRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    if (!open) return null;

    return (
      <Portal>
        <div
          data-slot="dialog-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[1px] zs-animate-fade-in"
          onMouseDown={(e) => {
            if (closeOnOverlayClick && e.target === e.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <div
            ref={setRefs}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            tabIndex={-1}
            data-slot="dialog-content"
            className={cn(dialogContentVariants({ size }), className)}
            {...props}
          >
            {showCloseButton && (
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 rounded-[var(--radius-sm)] p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            )}
            {children}
          </div>
        </div>
      </Portal>
    );
  }
);
DialogContent.displayName = "DialogContent";

/**
 * Header container for {@link DialogTitle} and {@link DialogDescription}.
 */
export const DialogHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="dialog-header"
    className={cn("flex flex-col gap-1.5 text-center sm:text-left", className)}
    {...props}
  />
));
DialogHeader.displayName = "DialogHeader";

/**
 * Footer container for primary/secondary dialog action buttons.
 */
export const DialogFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="dialog-footer"
    className={cn(
      "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
      className
    )}
    {...props}
  />
));
DialogFooter.displayName = "DialogFooter";

/**
 * Accessible title linked via `aria-labelledby` to {@link DialogContent}.
 */
export const DialogTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, id, ...props }, ref) => {
  const { titleId } = useDialogContext("Dialog.Title");
  return (
    <h2
      ref={ref}
      id={id ?? titleId}
      data-slot="dialog-title"
      className={cn("text-lg font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  );
});
DialogTitle.displayName = "DialogTitle";

/**
 * Accessible description linked via `aria-describedby` to {@link DialogContent}.
 */
export const DialogDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, id, ...props }, ref) => {
  const { descriptionId } = useDialogContext("Dialog.Description");
  return (
    <p
      ref={ref}
      id={id ?? descriptionId}
      data-slot="dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
});
DialogDescription.displayName = "DialogDescription";

/**
 * Compound native Dialog component.
 */
export const Dialog = Object.assign(DialogRoot, {
  Trigger: DialogTrigger,
  Content: DialogContent,
  Header: DialogHeader,
  Footer: DialogFooter,
  Title: DialogTitle,
  Description: DialogDescription,
  Close: DialogClose,
});

export default Dialog;

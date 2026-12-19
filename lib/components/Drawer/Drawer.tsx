import * as React from "react";
import { cn } from "@/utils/cn";
import {
  Portal,
  useControllable,
  useEscapeKey,
  useFocusTrap,
  useScrollLock,
} from "@/primitives";

/** Slide direction supported by {@link Drawer}. */
export type DrawerDirection = "top" | "bottom" | "left" | "right";

interface DrawerContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  direction: DrawerDirection;
  titleId: string;
  descriptionId: string;
}

const DrawerContext = React.createContext<DrawerContextValue | null>(null);

function useDrawerContext(component: string): DrawerContextValue {
  const ctx = React.useContext(DrawerContext);
  if (!ctx) {
    throw new Error(`<${component} /> must be rendered inside <Drawer />.`);
  }
  return ctx;
}

const directionPanelClasses: Record<DrawerDirection, string> = {
  bottom:
    "inset-x-0 bottom-0 max-h-[85vh] rounded-t-[var(--radius-xl)] border-t zs-animate-slide-bottom",
  top: "inset-x-0 top-0 max-h-[85vh] rounded-b-[var(--radius-xl)] border-b zs-animate-slide-top",
  left: "inset-y-0 left-0 h-full w-[min(360px,85vw)] rounded-r-[var(--radius-xl)] border-r zs-animate-slide-left",
  right:
    "inset-y-0 right-0 h-full w-[min(360px,85vw)] rounded-l-[var(--radius-xl)] border-l zs-animate-slide-right",
};

/**
 * Props for the root {@link Drawer} component.
 */
export interface DrawerProps {
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when used uncontrolled. @default false */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Edge of the viewport the drawer slides in from. @default "bottom" */
  direction?: DrawerDirection;
  /** Drawer trigger and content sub-components. */
  children: React.ReactNode;
}

/**
 * Native multi-directional Drawer component built without `vaul`.
 * Supports `top`, `bottom`, `left`, and `right` directions with focus trapping,
 * Escape dismissal, scroll locking, and pure CSS slide animations.
 *
 * @example
 * ```tsx
 * <Drawer direction="right">
 *   <Drawer.Trigger asChild>
 *     <Button variant="outline">Open Drawer</Button>
 *   </Drawer.Trigger>
 *   <Drawer.Content>
 *     <Drawer.Header>
 *       <Drawer.Title>Filters</Drawer.Title>
 *       <Drawer.Description>Refine your search results.</Drawer.Description>
 *     </Drawer.Header>
 *     <div className="p-4">Content here</div>
 *     <Drawer.Footer>
 *       <Drawer.Close asChild>
 *         <Button>Done</Button>
 *       </Drawer.Close>
 *     </Drawer.Footer>
 *   </Drawer.Content>
 * </Drawer>
 * ```
 */
export function DrawerRoot({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  direction = "bottom",
  children,
}: DrawerProps) {
  const [open, setOpen] = useControllable({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const baseId = React.useId();

  const value = React.useMemo<DrawerContextValue>(
    () => ({
      open,
      setOpen,
      direction,
      titleId: `${baseId}-title`,
      descriptionId: `${baseId}-description`,
    }),
    [open, setOpen, direction, baseId]
  );

  return (
    <DrawerContext.Provider value={value}>{children}</DrawerContext.Provider>
  );
}
DrawerRoot.displayName = "Drawer";

/** Props for {@link DrawerTrigger}. */
export interface DrawerTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Renders the child element directly instead of wrapping it in a `<button>`. */
  asChild?: boolean;
}

/** Opens the parent {@link Drawer} on click. */
export const DrawerTrigger = React.forwardRef<
  HTMLButtonElement,
  DrawerTriggerProps
>(({ asChild, onClick, children, ...props }, ref) => {
  const { setOpen } = useDrawerContext("Drawer.Trigger");

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented) setOpen(true);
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
      data-slot="drawer-trigger"
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
});
DrawerTrigger.displayName = "DrawerTrigger";

/** Props for {@link DrawerClose}. */
export interface DrawerCloseProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Renders the child element directly instead of wrapping it in a `<button>`. */
  asChild?: boolean;
}

/** Closes the parent {@link Drawer} on click. */
export const DrawerClose = React.forwardRef<
  HTMLButtonElement,
  DrawerCloseProps
>(({ asChild, onClick, children, ...props }, ref) => {
  const { setOpen } = useDrawerContext("Drawer.Close");

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented) setOpen(false);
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
      data-slot="drawer-close"
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
});
DrawerClose.displayName = "DrawerClose";

/** Props for {@link DrawerContent}. */
export interface DrawerContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Closes the drawer when clicking the overlay backdrop. @default true */
  closeOnOverlayClick?: boolean;
  /** Closes the drawer when pressing Escape. @default true */
  closeOnEscape?: boolean;
}

/** Slide-over Drawer panel rendered in a native Portal. */
export const DrawerContent = React.forwardRef<
  HTMLDivElement,
  DrawerContentProps
>(
  (
    {
      className,
      children,
      closeOnOverlayClick = true,
      closeOnEscape = true,
      ...props
    },
    ref
  ) => {
    const { open, setOpen, direction, titleId, descriptionId } =
      useDrawerContext("Drawer.Content");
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
          data-slot="drawer-overlay"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[1px] zs-animate-fade-in"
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
            data-slot="drawer-content"
            data-direction={direction}
            className={cn(
              "fixed z-50 flex flex-col border-border bg-card text-card-foreground shadow-lg outline-none",
              directionPanelClasses[direction],
              className
            )}
            {...props}
          >
            {direction === "bottom" && (
              <div
                aria-hidden="true"
                className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-muted"
              />
            )}
            {children}
            {direction === "top" && (
              <div
                aria-hidden="true"
                className="mx-auto mb-3 mt-auto h-1.5 w-12 shrink-0 rounded-full bg-muted"
              />
            )}
          </div>
        </div>
      </Portal>
    );
  }
);
DrawerContent.displayName = "DrawerContent";

/** Header section for {@link DrawerTitle} and {@link DrawerDescription}. */
export const DrawerHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="drawer-header"
    className={cn("grid gap-1.5 p-4 text-center sm:text-left", className)}
    {...props}
  />
));
DrawerHeader.displayName = "DrawerHeader";

/** Footer section for drawer actions, pinned to the bottom edge. */
export const DrawerFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="drawer-footer"
    className={cn("mt-auto flex flex-col gap-2 p-4", className)}
    {...props}
  />
));
DrawerFooter.displayName = "DrawerFooter";

/** Accessible heading linked to {@link DrawerContent}. */
export const DrawerTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, id, ...props }, ref) => {
  const { titleId } = useDrawerContext("Drawer.Title");
  return (
    <h2
      ref={ref}
      id={id ?? titleId}
      data-slot="drawer-title"
      className={cn("text-lg font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  );
});
DrawerTitle.displayName = "DrawerTitle";

/** Accessible description linked to {@link DrawerContent}. */
export const DrawerDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, id, ...props }, ref) => {
  const { descriptionId } = useDrawerContext("Drawer.Description");
  return (
    <p
      ref={ref}
      id={id ?? descriptionId}
      data-slot="drawer-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
});
DrawerDescription.displayName = "DrawerDescription";

/** Compound native Drawer component. */
export const Drawer = Object.assign(DrawerRoot, {
  Trigger: DrawerTrigger,
  Content: DrawerContent,
  Header: DrawerHeader,
  Footer: DrawerFooter,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Close: DrawerClose,
});

export default Drawer;

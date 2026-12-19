import * as React from "react";
import { cn } from "@/utils/cn";
import { useControllable } from "@/primitives";

interface AccordionContextValue {
  openItems: string[];
  toggle: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

/** Props for {@link Accordion}. */
export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Allows multiple panels to stay open simultaneously. @default false */
  multiple?: boolean;
  /** Controlled open item value(s). */
  value?: string[];
  /** Initially open item value(s) when uncontrolled. @default [] */
  defaultValue?: string[];
  /** Fired whenever the open item list changes. */
  onValueChange?: (value: string[]) => void;
}

/**
 * Smoothly animated native Accordion with `+` / `−` rotating indicator
 * and active header color highlighting.
 *
 * @example
 * ```tsx
 * <Accordion defaultValue={["item-1"]}>
 *   <Accordion.Item value="item-1" title="Zero runtime dependencies?">
 *     Yes, 100% native React, HTML, CSS, and ARIA.
 *   </Accordion.Item>
 * </Accordion>
 * ```
 */
export const AccordionRoot = React.forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      className,
      multiple = false,
      value: valueProp,
      defaultValue = [],
      onValueChange,
      ...props
    },
    ref
  ) => {
    const [openItems, setOpenItems] = useControllable<string[]>({
      value: valueProp,
      defaultValue,
      onChange: onValueChange,
    });

    const toggle = React.useCallback(
      (itemValue: string) => {
        setOpenItems((prev) => {
          const isOpen = prev.includes(itemValue);
          if (isOpen) return prev.filter((v) => v !== itemValue);
          return multiple ? [...prev, itemValue] : [itemValue];
        });
      },
      [multiple, setOpenItems]
    );

    const ctx = React.useMemo(() => ({ openItems, toggle }), [openItems, toggle]);

    return (
      <AccordionContext.Provider value={ctx}>
        <div
          ref={ref}
          data-slot="accordion"
          className={cn(
            "divide-y divide-border overflow-hidden rounded-[var(--radius-lg)] border border-border",
            className
          )}
          {...props}
        />
      </AccordionContext.Provider>
    );
  }
);
AccordionRoot.displayName = "Accordion";

/** Props for {@link AccordionItem}. */
export interface AccordionItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Unique identifier for this accordion section. */
  value: string;
  /** Header text or node displayed in the trigger button. */
  title: React.ReactNode;
}

export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, value, title, children, ...props }, ref) => {
    const ctx = React.useContext(AccordionContext);
    if (!ctx) {
      throw new Error("<Accordion.Item /> must be rendered inside <Accordion />.");
    }
    const isOpen = ctx.openItems.includes(value);
    const panelId = React.useId();

    return (
      <div
        ref={ref}
        data-slot="accordion-item"
        data-state={isOpen ? "open" : "closed"}
        className={cn("bg-card", className)}
        {...props}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => ctx.toggle(value)}
          className={cn(
            "flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            isOpen
              ? "bg-primary/10 font-semibold text-primary"
              : "text-foreground hover:bg-muted/60"
          )}
        >
          <span>{title}</span>
          <span
            aria-hidden="true"
            className={cn(
              "grid h-5 w-5 shrink-0 place-items-center rounded-md border text-sm font-semibold leading-none transition-all duration-200",
              isOpen
                ? "rotate-180 border-primary bg-primary text-primary-foreground"
                : "border-border bg-transparent text-foreground"
            )}
          >
            {isOpen ? "−" : "+"}
          </span>
        </button>

        <div
          id={panelId}
          role="region"
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-250 ease-out",
            isOpen ? "grid-rows-[1fr] opacity-100 border-t border-border" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="px-4 py-3 text-sm text-muted-foreground leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  }
);
AccordionItem.displayName = "AccordionItem";

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
});

export default Accordion;

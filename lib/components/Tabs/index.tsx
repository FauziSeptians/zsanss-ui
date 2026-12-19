import * as React from "react";
import { cn } from "@/utils/cn";
import { useControllable } from "@/primitives";

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
  baseId: string;
  variant: "default" | "underline";
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabsContext(component: string): TabsContextValue {
  const ctx = React.useContext(TabsContext);
  if (!ctx) {
    throw new Error(`<${component} /> must be rendered inside <Tabs />.`);
  }
  return ctx;
}

/** Props for the root {@link Tabs} component. */
export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Controlled active tab value. */
  value?: string;
  /** Initial active tab value when used uncontrolled. */
  defaultValue?: string;
  /** Fired whenever the active tab changes. */
  onValueChange?: (value: string) => void;
  /** Visual style preset for tab triggers. @default "default" */
  variant?: "default" | "underline";
}

/**
 * Accessible native Tabs component with keyboard ArrowLeft/ArrowRight navigation.
 *
 * @example
 * ```tsx
 * <Tabs defaultValue="account">
 *   <Tabs.List>
 *     <Tabs.Trigger value="account">Account</Tabs.Trigger>
 *     <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
 *   </Tabs.List>
 *   <Tabs.Content value="account">Account settings</Tabs.Content>
 *   <Tabs.Content value="billing">Billing details</Tabs.Content>
 * </Tabs>
 * ```
 */
export const TabsRoot = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      className,
      value: valueProp,
      defaultValue = "",
      onValueChange,
      variant = "default",
      ...props
    },
    ref
  ) => {
    const [value, setValue] = useControllable({
      value: valueProp,
      defaultValue,
      onChange: onValueChange,
    });
    const baseId = React.useId();

    const ctx = React.useMemo(
      () => ({ value, setValue, baseId, variant }),
      [value, setValue, baseId, variant]
    );

    return (
      <TabsContext.Provider value={ctx}>
        <div
          ref={ref}
          data-slot="tabs"
          className={cn("flex flex-col gap-3", className)}
          {...props}
        />
      </TabsContext.Provider>
    );
  }
);
TabsRoot.displayName = "Tabs";

/** Container for {@link TabsTrigger} buttons (`role="tablist"`). */
export const TabsList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, onKeyDown, ...props }, ref) => {
  const ctx = useTabsContext("Tabs.List");
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

    const triggers = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]:not([disabled])'
      )
    );
    const index = triggers.indexOf(document.activeElement as HTMLButtonElement);
    if (index === -1 || triggers.length === 0) return;

    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % triggers.length
        : (index - 1 + triggers.length) % triggers.length;
    triggers[nextIndex].focus();
    triggers[nextIndex].click();
  };

  return (
    <div
      ref={ref}
      role="tablist"
      data-slot="tabs-list"
      onKeyDown={handleKeyDown}
      className={cn(
        ctx.variant === "underline"
          ? "flex w-full items-center gap-4 border-b border-border text-muted-foreground"
          : "inline-flex w-fit items-center gap-1 rounded-[var(--radius-md)] bg-muted p-1 text-muted-foreground",
        className
      )}
      {...props}
    />
  );
});
TabsList.displayName = "TabsList";

/** Props for {@link TabsTrigger}. */
export interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Unique identifier matching a {@link TabsContent} `value`. */
  value: string;
}

/** Tab button that activates its paired {@link TabsContent}. */
export const TabsTrigger = React.forwardRef<
  HTMLButtonElement,
  TabsTriggerProps
>(({ className, value, onClick, ...props }, ref) => {
  const ctx = useTabsContext("Tabs.Trigger");
  const isActive = ctx.value === value;

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={`${ctx.baseId}-tab-${value}`}
      aria-selected={isActive}
      aria-controls={`${ctx.baseId}-panel-${value}`}
      tabIndex={isActive ? 0 : -1}
      data-slot="tabs-trigger"
      data-state={isActive ? "active" : "inactive"}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) ctx.setValue(value);
      }}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all cursor-pointer",
        "outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "disabled:pointer-events-none disabled:opacity-50",
        ctx.variant === "underline"
          ? cn(
              "border-b-2 pb-2.5 pt-1 -mb-px",
              isActive
                ? "border-primary text-foreground"
                : "border-transparent hover:text-foreground"
            )
          : cn(
              "rounded-[var(--radius-sm)] px-3 py-1.5",
              isActive
                ? "bg-background text-foreground shadow-xs"
                : "hover:text-foreground"
            ),
        className
      )}
      {...props}
    />
  );
});
TabsTrigger.displayName = "TabsTrigger";

/** Props for {@link TabsContent}. */
export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Unique identifier matching a {@link TabsTrigger} `value`. */
  value: string;
}

/** Tab panel displayed when its `value` matches the active tab. */
export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, ...props }, ref) => {
    const ctx = useTabsContext("Tabs.Content");
    if (ctx.value !== value) return null;

    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${ctx.baseId}-panel-${value}`}
        aria-labelledby={`${ctx.baseId}-tab-${value}`}
        tabIndex={0}
        data-slot="tabs-content"
        className={cn("outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[var(--radius-sm)]", className)}
        {...props}
      />
    );
  }
);
TabsContent.displayName = "TabsContent";

/** Compound native Tabs component. */
export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
});

export default Tabs;

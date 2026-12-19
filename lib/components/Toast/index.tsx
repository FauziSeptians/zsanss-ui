import * as React from "react";
import { cn } from "@/utils/cn";
import { Portal } from "@/primitives";

/** Visual type for a modern single-line pill {@link ToastItem}. */
export type ToastVariant = "success" | "error" | "warning" | "info";

/** Toast entry managed by {@link ToastProvider}. */
export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
  duration?: number;
}

interface ToastContextValue {
  toast: (message: string, variant?: ToastVariant, duration?: number) => void;
  dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

const dotColors: Record<ToastVariant, string> = {
  success: "bg-success text-success-foreground",
  error: "bg-destructive text-destructive-foreground",
  warning: "bg-warning text-warning-foreground",
  info: "bg-blue-500 text-white",
};

const dotIcons: Record<ToastVariant, string> = {
  success: "✓",
  error: "✕",
  warning: "!",
  info: "i",
};

/**
 * Provides a lightweight, ultra-simple modern pill Toast notification system.
 *
 * @example
 * ```tsx
 * <ToastProvider>
 *   <App />
 * </ToastProvider>
 * ```
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);

  const dismiss = React.useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = React.useCallback(
    (message: string, variant: ToastVariant = "info", duration = 3200) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setItems((prev) => [...prev, { id, message, variant, duration }]);
      if (duration > 0) {
        setTimeout(() => dismiss(id), duration);
      }
    },
    [dismiss]
  );

  const ctx = React.useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={ctx}>
      {children}
      {items.length > 0 && (
        <Portal>
          <div
            aria-live="polite"
            data-slot="toaster"
            className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2"
          >
            {items.map((item) => (
              <div
                key={item.id}
                role="status"
                data-slot="toast"
                className="inline-flex items-center gap-2 rounded-full bg-foreground py-2 pl-2.5 pr-3.5 text-xs font-medium text-background shadow-lg zs-animate-toast-in"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid h-4 w-4 shrink-0 place-items-center rounded-full text-[10px] font-bold",
                    dotColors[item.variant]
                  )}
                >
                  {dotIcons[item.variant]}
                </span>
                <span>{item.message}</span>
                <button
                  type="button"
                  aria-label="Dismiss notification"
                  onClick={() => dismiss(item.id)}
                  className="ml-1 cursor-pointer text-background/60 transition-colors hover:text-background"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </Portal>
      )}
    </ToastContext.Provider>
  );
}

/**
 * Hook to trigger modern pill Toast notifications inside {@link ToastProvider}.
 */
export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast() must be used inside <ToastProvider />.");
  }
  return ctx;
}

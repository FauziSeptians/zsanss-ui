import * as React from "react";
import { cn } from "@/utils/cn";
import { useClickOutside, useEscapeKey } from "@/primitives";

/** Single notification item displayed in {@link NotificationBell}. */
export interface NotificationItem {
  id: string;
  title: React.ReactNode;
  time?: string;
  read?: boolean;
}

/** Props for {@link NotificationBell}. */
export interface NotificationBellProps {
  /** Notification list. */
  items: NotificationItem[];
  /** Fired when an item is clicked. */
  onItemClick?: (item: NotificationItem) => void;
  /** Optional callback to mark all notifications as read. */
  onMarkAllRead?: () => void;
  /** Additional CSS class for the root container. */
  className?: string;
}

/** NotificationBell with unread badge count and popover list. */
export function NotificationBell({
  items,
  onItemClick,
  onMarkAllRead,
  className,
}: NotificationBellProps) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const unreadCount = items.filter((i) => !i.read).length;

  useClickOutside(rootRef, () => setOpen(false), open);
  useEscapeKey(() => setOpen(false), open);

  return (
    <div
      ref={rootRef}
      data-slot="notification-bell"
      className={cn("relative inline-block", className)}
    >
      <button
        type="button"
        aria-label={`Notifications (${unreadCount} unread)`}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="relative grid h-9 w-9 cursor-pointer place-items-center rounded-[var(--radius-md)] border border-border bg-transparent text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Notifications"
          className="absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-[var(--radius-md)] border border-border bg-popover text-popover-foreground shadow-lg zs-animate-pop-in"
        >
          <div className="flex items-center justify-between border-b border-border px-3 py-2">
            <span className="text-xs font-semibold">Notifications</span>
            {onMarkAllRead && unreadCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="cursor-pointer text-[11px] font-medium text-primary hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-64 divide-y divide-border overflow-y-auto [scrollbar-width:thin]">
            {items.length === 0 ? (
              <div className="px-3 py-6 text-center text-xs text-muted-foreground">
                No notifications yet.
              </div>
            ) : (
              items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onItemClick?.(item);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-start gap-2 px-3 py-2.5 text-left transition-colors hover:bg-accent",
                    !item.read && "bg-primary/5"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                      item.read ? "bg-transparent" : "bg-primary"
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-foreground">
                      {item.title}
                    </span>
                    {item.time && (
                      <span className="block text-[11px] text-muted-foreground">
                        {item.time}
                      </span>
                    )}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
NotificationBell.displayName = "NotificationBell";

export default NotificationBell;

import * as React from "react";
import { cn } from "@/utils/cn";
import { Button } from "@/components/Button";
import { Drawer } from "@/components/Drawer/Drawer";
import { Separator } from "@/components/Separator";
import { Typography } from "@/components/Typography";
import { UserProfile, type UserProfileProps } from "@/molecules/UserProfile";

/** Single sidebar navigation link for {@link DashboardShell}. */
export interface DashboardNavItem {
  id: string;
  label: React.ReactNode;
  href?: string;
  active?: boolean;
  onClick?: () => void;
}

/** Props for {@link DashboardShell}. */
export interface DashboardShellProps {
  /** Brand title or logo node shown at the top of the sidebar. */
  brand: React.ReactNode;
  /** Navigation links rendered in desktop sidebar and mobile drawer. */
  navItems: DashboardNavItem[];
  /** Optional user profile rendered at the bottom of the sidebar. */
  user?: UserProfileProps;
  /** Optional right-aligned topbar actions (e.g. `NotificationBell`, `Button`). */
  headerActions?: React.ReactNode;
  /** Page heading shown in the topbar. */
  title?: React.ReactNode;
  /** Main dashboard content area. */
  children: React.ReactNode;
  /** Additional CSS classes for the outer shell. */
  className?: string;
}

/**
 * Responsive Admin Dashboard shell organism composed from
 * {@link Drawer}, {@link Button}, {@link Separator}, {@link UserProfile}, and {@link Typography}.
 */
export function DashboardShell({
  brand,
  navItems,
  user,
  headerActions,
  title,
  children,
  className,
}: DashboardShellProps) {
  const renderNav = () => (
    <nav className="grid gap-1">
      {navItems.map((item) => (
        <Button
          key={item.id}
          variant={item.active ? "default" : "ghost"}
          size="sm"
          onClick={item.onClick}
          className="w-full justify-start"
        >
          {item.label}
        </Button>
      ))}
    </nav>
  );

  return (
    <div
      data-slot="dashboard-shell"
      className={cn(
        "grid min-h-[420px] w-full overflow-hidden rounded-[var(--radius-lg)] border border-border bg-background lg:grid-cols-[220px_1fr]",
        className
      )}
    >
      <aside className="hidden flex-col justify-between border-r border-border bg-muted/30 p-4 lg:flex">
        <div className="space-y-4">
          <div className="px-2 font-semibold tracking-tight">{brand}</div>
          {renderNav()}
        </div>
        {user && (
          <div className="space-y-3 pt-4">
            <Separator />
            <UserProfile {...user} />
          </div>
        )}
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="flex h-14 items-center justify-between gap-3 border-b border-border px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Drawer direction="left">
              <Drawer.Trigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                  ☰
                </Button>
              </Drawer.Trigger>
              <Drawer.Content>
                <Drawer.Header>
                  <Drawer.Title>{brand}</Drawer.Title>
                </Drawer.Header>
                <div className="p-4">{renderNav()}</div>
              </Drawer.Content>
            </Drawer>
            {title && <Typography.Title level={5}>{title}</Typography.Title>}
          </div>
          {headerActions && <div className="flex items-center gap-2">{headerActions}</div>}
        </header>

        <main className="flex-1 space-y-6 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
DashboardShell.displayName = "DashboardShell";

import * as React from "react";
import { cn } from "@/utils/cn";
import { Portal, useClickOutside, useEscapeKey } from "@/primitives";

/** Single menu action for {@link ContextMenu}. */
export interface ContextMenuItem {
  id: string;
  label: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

/** Props for {@link ContextMenu}. */
export interface ContextMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Menu items rendered on right-click. */
  items: ContextMenuItem[];
  /** Target area that listens for `onContextMenu`. */
  children: React.ReactNode;
}

/**
 * Native right-click ContextMenu rendered in a Portal.
 *
 * @example
 * ```tsx
 * <ContextMenu items={[{ id: "edit", label: "Edit", onSelect: () => {} }]}>
 *   <div>Right click here</div>
 * </ContextMenu>
 * ```
 */
export function ContextMenu({
  items,
  children,
  className,
  ...props
}: ContextMenuProps) {
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  useClickOutside(menuRef, () => setPos(null), Boolean(pos));
  useEscapeKey(() => setPos(null), Boolean(pos));

  return (
    <div
      data-slot="context-menu-trigger"
      onContextMenu={(e) => {
        e.preventDefault();
        setPos({ x: e.clientX, y: e.clientY });
      }}
      className={cn(className)}
      {...props}
    >
      {children}
      {pos && (
        <Portal>
          <div
            ref={menuRef}
            role="menu"
            data-slot="context-menu"
            style={{ left: pos.x, top: pos.y }}
            className="fixed z-50 grid min-w-[180px] gap-0.5 rounded-[var(--radius-md)] border border-border bg-popover p-1 text-popover-foreground shadow-lg zs-animate-pop-in"
          >
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect();
                  setPos(null);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-50",
                  item.destructive && "text-destructive hover:bg-destructive/10"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </Portal>
      )}
    </div>
  );
}
ContextMenu.displayName = "ContextMenu";

export default ContextMenu;

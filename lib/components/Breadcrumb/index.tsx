import * as React from "react";
import { cn } from "@/utils/cn";

/** Single navigation item for {@link Breadcrumb}. */
export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
}

/** Props for {@link Breadcrumb}. */
export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
}

/** Accessible navigation Breadcrumb component. */
export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, items, separator = "/", ...props }, ref) => (
    <nav
      ref={ref}
      aria-label="Breadcrumb"
      data-slot="breadcrumb"
      className={cn("flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground", className)}
      {...props}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            {idx > 0 && <span aria-hidden="true">{separator}</span>}
            {isLast || !item.href ? (
              <span
                aria-current={isLast ? "page" : undefined}
                className={cn(isLast && "font-medium text-foreground")}
              >
                {item.label}
              </span>
            ) : (
              <a
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  )
);
Breadcrumb.displayName = "Breadcrumb";

export default Breadcrumb;

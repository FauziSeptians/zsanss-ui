import * as React from "react";
import { cn } from "@/utils/cn";
import { Card } from "@/components/Card";
import { Typography } from "@/components/Typography";

/** Props for {@link AuthLayout}. */
export interface AuthLayoutProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Heading inside the auth card (e.g. `"Sign In"`). */
  title: React.ReactNode;
  /** Subtitle below the heading. */
  description?: React.ReactNode;
  /** Optional footer slot (e.g. `"Forgot password?"` or signup link). */
  footer?: React.ReactNode;
}

/**
 * Centered authentication card template composed from {@link Card} and {@link Typography}.
 */
export function AuthLayout({
  className,
  title,
  description,
  footer,
  children,
  ...props
}: AuthLayoutProps) {
  return (
    <div
      data-slot="auth-layout"
      className={cn(
        "grid w-full place-items-center rounded-[var(--radius-lg)] bg-muted/30 px-4 py-10",
        className
      )}
      {...props}
    >
      <Card className="w-full max-w-sm">
        <Card.Header className="text-center">
          <Typography.Title level={4}>{title}</Typography.Title>
          {description && (
            <Typography.Text variant="muted" size="sm">
              {description}
            </Typography.Text>
          )}
        </Card.Header>
        <Card.Content className="space-y-4">{children}</Card.Content>
        {footer && (
          <Card.Footer className="justify-center text-xs text-muted-foreground">
            {footer}
          </Card.Footer>
        )}
      </Card>
    </div>
  );
}
AuthLayout.displayName = "AuthLayout";

import * as React from "react";
import { cn } from "@/utils/cn";
import { Avatar, type AvatarProps } from "@/components/Avatar";

/** Props for {@link UserProfile}. */
export interface UserProfileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Primary display name. */
  name: React.ReactNode;
  /** Secondary line (email, role, or status). */
  subtitle?: React.ReactNode;
  /** Avatar image URL. */
  src?: string;
  /** Fallback initials for the avatar. */
  fallback?: React.ReactNode;
  /** Avatar size preset. @default "sm" */
  size?: AvatarProps["size"];
}

/**
 * Molecule combining {@link Avatar} with a user's display name and subtitle.
 * Ideal for navbars, table rows, and comment headers.
 */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const UserProfile = React.forwardRef<HTMLDivElement, UserProfileProps>(
  ({ className, name, subtitle, src, fallback, size = "sm", ...props }, ref) => (
    <div
      ref={ref}
      data-slot="user-profile"
      className={cn("inline-flex items-center gap-2.5", className)}
      {...props}
    >
      <Avatar
        src={src}
        size={size}
        fallback={fallback ?? (typeof name === "string" ? getInitials(name) : "U")}
      />
      <div className="min-w-0 leading-tight">
        <div className="truncate text-sm font-medium text-foreground">{name}</div>
        {subtitle && (
          <div className="truncate text-xs text-muted-foreground">{subtitle}</div>
        )}
      </div>
    </div>
  )
);
UserProfile.displayName = "UserProfile";

export default UserProfile;

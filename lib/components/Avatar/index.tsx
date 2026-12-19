import * as React from "react";
import { cn } from "@/utils/cn";
import { variants, type VariantProps } from "@/utils/variants";

export const avatarVariants = variants({
  base: "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-muted font-semibold text-foreground select-none",
  variants: {
    size: {
      sm: "h-8 w-8 text-xs",
      md: "h-10 w-10 text-sm",
      lg: "h-12 w-12 text-base",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

/** Props for {@link Avatar}. */
export interface AvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {
  /** Optional image URL. Falls back to `fallback` if missing or failed to load. */
  src?: string;
  /** Accessible alt text for the avatar image. */
  alt?: string;
  /** Fallback initials or node shown when image is unavailable. */
  fallback?: React.ReactNode;
}

/**
 * Lightweight Avatar component with automatic image error fallback.
 *
 * @example
 * ```tsx
 * <Avatar src="/user.jpg" alt="Fauzi" fallback="FS" size="md" />
 * ```
 */
export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size, src, alt = "", fallback, ...props }, ref) => {
    const [failed, setFailed] = React.useState(false);

    React.useEffect(() => {
      setFailed(false);
    }, [src]);

    return (
      <span
        ref={ref}
        data-slot="avatar"
        className={cn(avatarVariants({ size }), className)}
        {...props}
      >
        {src && !failed ? (
          <img
            src={src}
            alt={alt}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span>{fallback ?? alt.slice(0, 2).toUpperCase()}</span>
        )}
      </span>
    );
  }
);
Avatar.displayName = "Avatar";

export default Avatar;

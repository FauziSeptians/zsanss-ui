import * as React from "react";
import { cn } from "@/utils/cn";
import { variants, type VariantProps } from "@/utils/variants";

export const titleVariants = variants({
  base: "font-semibold tracking-tight text-foreground",
  variants: {
    level: {
      1: "text-4xl font-bold leading-tight lg:text-5xl",
      2: "text-3xl leading-tight",
      3: "text-2xl leading-snug",
      4: "text-xl leading-snug",
      5: "text-lg leading-normal",
      6: "text-base leading-normal",
    },
  },
  defaultVariants: {
    level: 2,
  },
});

/** Props for {@link Title}. */
export interface TitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof titleVariants> {
  /** Semantic heading level (`h1`–`h6`). @default 2 */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

/**
 * Semantic heading component (`h1`–`h6`) with consistent typographic scale.
 *
 * @example
 * ```tsx
 * <Typography.Title level={1}>Dashboard Overview</Typography.Title>
 * ```
 */
export const Title = React.forwardRef<HTMLHeadingElement, TitleProps>(
  ({ className, level = 2, ...props }, ref) => {
    const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    return (
      <Tag
        ref={ref}
        data-slot="title"
        className={cn(titleVariants({ level }), className)}
        {...props}
      />
    );
  }
);
Title.displayName = "Title";

export default Title;

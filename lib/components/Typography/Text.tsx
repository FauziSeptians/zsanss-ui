import * as React from "react";
import { cn } from "@/utils/cn";
import { variants, type VariantProps } from "@/utils/variants";

export const textVariants = variants({
  base: "leading-relaxed",
  variants: {
    variant: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      destructive: "text-destructive",
      success: "text-success",
      warning: "text-warning",
    },
    size: {
      xs: "text-xs",
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "sm",
  },
});

export interface TextProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof textVariants> {
  as?: "p" | "span" | "div" | "small";
}

export const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ className, variant, size, as: Tag = "p", ...props }, ref) => (
    <Tag
      ref={ref as React.Ref<never>}
      data-slot="text"
      className={cn(textVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Text.displayName = "Text";

export default Text;

import { describe, it, expect } from "vitest";
import { cn } from "./cn";
import { variants } from "./variants";

describe("cn utility", () => {
  it("merges strings, arrays, and conditional objects", () => {
    expect(cn("btn", ["px-4", false && "hidden"], { "bg-primary": true, "opacity-50": false })).toBe(
      "btn px-4 bg-primary"
    );
  });

  it("ignores falsy values", () => {
    expect(cn(undefined, null, false, "", "text-sm")).toBe("text-sm");
  });
});

describe("variants utility", () => {
  const buttonVariants = variants({
    base: "inline-flex items-center",
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline: "border border-border",
      },
      size: {
        sm: "h-8 px-3",
        md: "h-9 px-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
    compoundVariants: [
      {
        variant: "outline",
        size: "sm",
        className: "text-xs",
      },
    ],
  });

  it("applies default variants", () => {
    expect(buttonVariants()).toBe(
      "inline-flex items-center bg-primary text-primary-foreground h-9 px-4"
    );
  });

  it("applies custom and compound variants plus className", () => {
    expect(buttonVariants({ variant: "outline", size: "sm", className: "w-full" })).toBe(
      "inline-flex items-center border border-border h-8 px-3 text-xs w-full"
    );
  });
});

import { cn, type ClassValue } from "./cn";

type VariantSchema = Record<string, Record<string, string>>;

type VariantSelection<V extends VariantSchema> = {
  [K in keyof V]?: keyof V[K] | null | undefined;
};

type CompoundVariant<V extends VariantSchema> = VariantSelection<V> & {
  class?: ClassValue;
  className?: ClassValue;
};

export interface VariantConfig<V extends VariantSchema> {
  base?: ClassValue;
  variants?: V;
  defaultVariants?: VariantSelection<V>;
  compoundVariants?: CompoundVariant<V>[];
}

export type VariantProps<T extends (...args: never[]) => string> =
  Parameters<T>[0] extends undefined
    ? Record<string, never>
    : Omit<NonNullable<Parameters<T>[0]>, "class" | "className">;

/**
 * Lightweight zero-dependency variant builder (replaces `class-variance-authority`).
 */
export function variants<V extends VariantSchema = Record<string, never>>(
  config: VariantConfig<V>
) {
  return (
    props?: VariantSelection<V> & { class?: ClassValue; className?: ClassValue }
  ): string => {
    const classes: ClassValue[] = [config.base];

    const resolved: Record<string, string | undefined> = {};
    if (config.variants) {
      for (const key of Object.keys(config.variants) as (keyof V)[]) {
        const value = (props?.[key] ?? config.defaultVariants?.[key]) as
          | string
          | undefined;
        resolved[key as string] = value;
        if (value && config.variants[key][value]) {
          classes.push(config.variants[key][value]);
        }
      }
    }

    if (config.compoundVariants) {
      for (const compound of config.compoundVariants) {
        const matches = Object.keys(compound).every((key) => {
          if (key === "class" || key === "className") return true;
          return resolved[key] === (compound as Record<string, unknown>)[key];
        });
        if (matches) {
          classes.push(compound.class, compound.className);
        }
      }
    }

    classes.push(props?.class, props?.className);
    return cn(...classes);
  };
}

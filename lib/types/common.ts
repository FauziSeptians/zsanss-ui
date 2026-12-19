/**
 * Shared size scale used across core primitives such as {@link Button}, {@link Spinner}, and {@link Avatar}.
 */
export type Size = "sm" | "md" | "lg";

/**
 * Extended size scale including extra-small and extra-large presets.
 */
export type ExtendedSize = "xs" | Size | "xl";

/**
 * Border radius preset mapped to semantic `--radius-*` CSS variables.
 */
export type Radius = "sm" | "md" | "lg" | "full";

/**
 * Semantic status tone used by {@link Badge}, {@link Alert}, {@link StatCard}, and {@link StatusDot}.
 */
export type StatusTone = "default" | "success" | "warning" | "destructive";

/**
 * Generic key-value option shape used by {@link Select}, {@link MultiSelect}, and {@link DropdownMenu}.
 */
export interface OptionItem<TValue extends string = string> {
  /** Unique machine-readable value stored when selected. */
  value: TValue;
  /** Human-readable label displayed in the UI. */
  label: string;
  /** Disables selection for this option. */
  disabled?: boolean;
}

import * as React from "react";
import { cn } from "@/utils/cn";
import { useClickOutside, useControllable, useEscapeKey } from "@/primitives";
import { Tag } from "../Tag";

/** Single option item for {@link MultiSelect}. */
export interface MultiSelectOption {
  value: string;
  label: string;
}

/** Props for {@link MultiSelect}. */
export interface MultiSelectProps {
  /** Selectable option list. */
  options: MultiSelectOption[];
  /** Controlled selected values. */
  value?: string[];
  /** Initial selected values when uncontrolled. @default [] */
  defaultValue?: string[];
  /** Fired whenever the selected list changes. */
  onValueChange?: (values: string[]) => void;
  /** Placeholder shown when empty. @default "Select options..." */
  placeholder?: string;
  /** Additional CSS class for the root container. */
  className?: string;
}

/** Native MultiSelect dropdown displaying chosen items as removable {@link Tag} chips. */
export function MultiSelect({
  options,
  value: valueProp,
  defaultValue = [],
  onValueChange,
  placeholder = "Select options...",
  className,
}: MultiSelectProps) {
  const [selected, setSelected] = useControllable<string[]>({
    value: valueProp,
    defaultValue,
    onChange: onValueChange,
  });
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  useClickOutside(rootRef, () => setOpen(false), open);
  useEscapeKey(() => setOpen(false), open);

  const toggle = (val: string) => {
    setSelected((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  return (
    <div ref={rootRef} data-slot="multi-select" className={cn("relative w-full", className)}>
      <div
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((prev) => !prev);
          }
        }}
        className="flex min-h-9 w-full cursor-pointer flex-wrap items-center gap-1.5 rounded-[var(--radius-md)] border border-input bg-transparent px-2.5 py-1.5 outline-none transition-[border-color,box-shadow] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25"
      >
        {selected.length === 0 ? (
          <span className="text-sm text-muted-foreground">{placeholder}</span>
        ) : (
          selected.map((val) => {
            const label = options.find((o) => o.value === val)?.label ?? val;
            return (
              <Tag
                key={val}
                onRemove={() => toggle(val)}
                onClick={(e) => e.stopPropagation()}
              >
                {label}
              </Tag>
            );
          })
        )}
      </div>

      {open && (
        <div
          role="listbox"
          aria-multiselectable="true"
          className="absolute z-50 mt-1.5 grid max-h-56 w-full gap-0.5 overflow-y-auto rounded-[var(--radius-md)] border border-border bg-popover p-1 shadow-md zs-animate-pop-in [scrollbar-width:thin]"
        >
          {options.map((option) => {
            const isPicked = selected.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isPicked}
                onClick={() => toggle(option.value)}
                className="flex w-full cursor-pointer items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-accent"
              >
                <span>{option.label}</span>
                {isPicked && <span className="font-bold text-primary">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
MultiSelect.displayName = "MultiSelect";

export default MultiSelect;

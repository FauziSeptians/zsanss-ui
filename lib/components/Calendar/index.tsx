import * as React from "react";
import { cn } from "@/utils/cn";

/** Inclusive date range represented as ISO `YYYY-MM-DD` strings. */
export interface DateRange {
  start: string | null;
  end: string | null;
}

/** Props for {@link Calendar}. */
export interface CalendarProps {
  /** Selection mode: single date or date range. @default "single" */
  mode?: "single" | "range";
  /** Controlled ISO date string (`YYYY-MM-DD`) for `single` mode. */
  value?: string | null;
  /** Fired when a date is picked in `single` mode. */
  onChange?: (date: string) => void;
  /** Controlled date range for `range` mode. */
  rangeValue?: DateRange;
  /** Fired when a range is updated in `range` mode. */
  onRangeChange?: (range: DateRange) => void;
  /** Initial visible month (0-indexed). Defaults to current month. */
  defaultMonth?: number;
  /** Initial visible year. Defaults to current year. */
  defaultYear?: number;
  /** Additional CSS class for the calendar container. */
  className?: string;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const formatIso = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/**
 * Lightweight native Calendar supporting both `single` and `range` selection
 * with zero date-library dependencies.
 *
 * @example
 * ```tsx
 * <Calendar mode="range" rangeValue={range} onRangeChange={setRange} />
 * ```
 */
export function Calendar({
  mode = "single",
  value,
  onChange,
  rangeValue,
  onRangeChange,
  defaultMonth,
  defaultYear,
  className,
}: CalendarProps) {
  const now = new Date();
  const [year, setYear] = React.useState(defaultYear ?? now.getFullYear());
  const [month, setMonth] = React.useState(defaultMonth ?? now.getMonth());
  const [internalSingle, setInternalSingle] = React.useState<string | null>(null);
  const [internalRange, setInternalRange] = React.useState<DateRange>({
    start: null,
    end: null,
  });

  const activeSingle = value !== undefined ? value : internalSingle;
  const activeRange = rangeValue !== undefined ? rangeValue : internalRange;

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const shiftMonth = (delta: number) => {
    const next = new Date(year, month + delta, 1);
    setYear(next.getFullYear());
    setMonth(next.getMonth());
  };

  const handleSelect = (iso: string) => {
    if (mode === "single") {
      if (value === undefined) setInternalSingle(iso);
      onChange?.(iso);
      return;
    }

    let next: DateRange;
    if (!activeRange.start || (activeRange.start && activeRange.end)) {
      next = { start: iso, end: null };
    } else if (iso < activeRange.start) {
      next = { start: iso, end: activeRange.start };
    } else {
      next = { start: activeRange.start, end: iso };
    }

    if (rangeValue === undefined) setInternalRange(next);
    onRangeChange?.(next);
  };

  return (
    <div
      data-slot="calendar"
      className={cn(
        "w-full max-w-[300px] rounded-[var(--radius-lg)] border border-border bg-card p-3 text-card-foreground shadow-xs",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => shiftMonth(-1)}
          className="grid h-7 w-7 cursor-pointer place-items-center rounded-[var(--radius-sm)] border border-border hover:bg-accent"
        >
          ‹
        </button>
        <span className="text-sm font-semibold">
          {MONTHS[month]} {year}
        </span>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => shiftMonth(1)}
          className="grid h-7 w-7 cursor-pointer place-items-center rounded-[var(--radius-sm)] border border-border hover:bg-accent"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 text-center">
        {DAYS.map((day) => (
          <div
            key={day}
            className="py-1 text-[11px] font-medium text-muted-foreground"
          >
            {day}
          </div>
        ))}

        {Array.from({ length: firstDay }, (_, i) => (
          <span key={`empty-${i}`} />
        ))}

        {Array.from({ length: totalDays }, (_, i) => {
          const day = i + 1;
          const iso = formatIso(year, month, day);
          const isSingleSelected = mode === "single" && iso === activeSingle;
          const isStart = mode === "range" && iso === activeRange.start;
          const isEnd = mode === "range" && iso === activeRange.end;
          const inRange =
            mode === "range" &&
            Boolean(activeRange.start && activeRange.end) &&
            iso > activeRange.start! &&
            iso < activeRange.end!;

          return (
            <button
              key={iso}
              type="button"
              aria-label={iso}
              aria-pressed={isSingleSelected || isStart || isEnd}
              onClick={() => handleSelect(iso)}
              className={cn(
                "h-8 cursor-pointer text-xs transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isSingleSelected && "rounded-[var(--radius-sm)] bg-primary font-semibold text-primary-foreground",
                (isStart || isEnd) && "bg-primary font-semibold text-primary-foreground",
                isStart && activeRange.end ? "rounded-l-[var(--radius-sm)]" : isStart && "rounded-[var(--radius-sm)]",
                isEnd && "rounded-r-[var(--radius-sm)]",
                inRange && "bg-primary/15 text-primary font-medium",
                !isSingleSelected && !isStart && !isEnd && !inRange && "rounded-[var(--radius-sm)] hover:bg-accent"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
Calendar.displayName = "Calendar";

export default Calendar;

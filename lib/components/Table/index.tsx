import * as React from "react";
import { cn } from "@/utils/cn";
import { Pagination } from "../Pagination";
import { Spinner } from "../Spinner";

/** Wrapper for composable native HTML tables with responsive horizontal scroll. */
export const TableRoot = React.forwardRef<
  HTMLTableElement,
  React.TableHTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  <div
    data-slot="table-container"
    className="relative w-full overflow-x-auto rounded-[var(--radius-lg)] border border-border"
  >
    <table
      ref={ref}
      data-slot="table"
      className={cn("w-full caption-bottom text-sm", className)}
      {...props}
    />
  </div>
));
TableRoot.displayName = "Table";

export const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead
    ref={ref}
    data-slot="table-header"
    className={cn("bg-muted/50 [&_tr]:border-b", className)}
    {...props}
  />
));
TableHeader.displayName = "TableHeader";

export const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    data-slot="table-body"
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />
));
TableBody.displayName = "TableBody";

export const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    data-slot="table-row"
    className={cn(
      "border-b border-border transition-colors hover:bg-muted/40",
      className
    )}
    {...props}
  />
));
TableRow.displayName = "TableRow";

export const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    data-slot="table-head"
    className={cn(
      "h-10 px-4 text-left align-middle text-xs font-semibold text-muted-foreground whitespace-nowrap",
      className
    )}
    {...props}
  />
));
TableHead.displayName = "TableHead";

export const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    data-slot="table-cell"
    className={cn("px-4 py-3 align-middle text-foreground", className)}
    {...props}
  />
));
TableCell.displayName = "TableCell";

/** Column definition for the zero-dependency {@link DataTable} component. */
export interface Column<TData> {
  /** Unique column identifier. */
  key: string;
  /** Header text or node rendered in `<th>`. */
  header: React.ReactNode;
  /** Property key on `TData` used when `cell` is not provided. */
  accessorKey?: keyof TData;
  /** Custom cell renderer for full control over output. */
  cell?: (row: TData, rowIndex: number) => React.ReactNode;
  /** Optional alignment or width classes for the column. */
  className?: string;
}

/** Props for {@link DataTable}. */
export interface DataTableProps<TData extends object> {
  /** Typed array of column definitions. */
  columns: Column<TData>[];
  /** Row data array to display. */
  data: TData[];
  /** Optional key extractor for React list reconciliation. */
  getRowKey?: (row: TData, index: number) => React.Key;
  /** Shows a subtle loading overlay while fetching data. @default false */
  loading?: boolean;
  /** Message shown when `data` is empty. @default "No data available." */
  emptyMessage?: React.ReactNode;
  /** Optional current page (1-based) to render built-in {@link Pagination}. */
  currentPage?: number;
  /** Total number of pages for built-in {@link Pagination}. */
  totalPages?: number;
  /** Callback fired when the user changes page. */
  onPageChange?: (page: number) => void;
  /** Additional CSS class for the root container. */
  className?: string;
}

/**
 * Lightweight, zero-dependency DataTable built without `@tanstack/react-table`.
 *
 * @example
 * ```tsx
 * <DataTable
 *   columns={[
 *     { key: "name", header: "Project", accessorKey: "name" },
 *     { key: "status", header: "Status", cell: (row) => <Badge>{row.status}</Badge> },
 *   ]}
 *   data={projects}
 *   currentPage={page}
 *   totalPages={5}
 *   onPageChange={setPage}
 * />
 * ```
 */
export function DataTable<TData extends object>({
  columns,
  data,
  getRowKey,
  loading = false,
  emptyMessage = "No data available.",
  currentPage,
  totalPages,
  onPageChange,
  className,
}: DataTableProps<TData>) {
  return (
    <div data-slot="data-table" className={cn("grid w-full gap-4", className)}>
      <div className="relative">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-[var(--radius-lg)] bg-background/60 backdrop-blur-[1px]">
            <Spinner size="lg" />
          </div>
        )}
        <TableRoot>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {columns.map((col) => (
                <TableHead key={col.key} className={col.className}>
                  {col.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={columns.length}
                  className="py-10 text-center text-muted-foreground"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              data.map((row, rowIndex) => (
                <TableRow
                  key={getRowKey ? getRowKey(row, rowIndex) : rowIndex}
                >
                  {columns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      {col.cell
                        ? col.cell(row, rowIndex)
                        : col.accessorKey
                          ? String(row[col.accessorKey] ?? "")
                          : null}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </TableRoot>
      </div>

      {currentPage !== undefined &&
        totalPages !== undefined &&
        onPageChange !== undefined && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        )}
    </div>
  );
}

/** Compound native Table component. */
export const Table = Object.assign(TableRoot, {
  Header: TableHeader,
  Body: TableBody,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
});

export default DataTable;

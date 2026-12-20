import * as React from "react";
import { cn } from "@/utils/cn";
import { Breadcrumb, type BreadcrumbItem } from "@/components/Breadcrumb";
import { Button } from "@/components/Button";
import { DataTable, type Column } from "@/components/Table";
import { Typography } from "@/components/Typography";
import { ConfirmDialog, FilterToolbar } from "@/molecules/ConfirmDialog";
import { SearchBar } from "@/molecules/SearchBar";

/** Props for {@link CrudPage}. */
export interface CrudPageProps<TData extends object> {
  /** Page heading. */
  title: React.ReactNode;
  /** Optional subtitle below the title. */
  description?: React.ReactNode;
  /** Optional breadcrumb trail. */
  breadcrumbs?: BreadcrumbItem[];
  /** Search query value (renders {@link SearchBar} when `onSearchChange` is provided). */
  searchValue?: string;
  /** Search query change handler. */
  onSearchChange?: (query: string) => void;
  /** Primary create button label. @default "Add New" */
  createLabel?: string;
  /** Fired when primary create button is clicked. */
  onCreate?: () => void;
  /** Extra filter controls placed beside the search bar. */
  filters?: React.ReactNode;
  /** Table column definitions. */
  columns: Column<TData>[];
  /** Row data array. */
  data: TData[];
  /** Loading overlay flag. */
  loading?: boolean;
  /** Current 1-based page. */
  currentPage?: number;
  /** Total page count. */
  totalPages?: number;
  /** Page change callback. */
  onPageChange?: (page: number) => void;
  /** Optional controlled delete confirmation dialog state. */
  confirmDeleteOpen?: boolean;
  /** Fired when delete dialog requests close. */
  onConfirmDeleteOpenChange?: (open: boolean) => void;
  /** Fired when user confirms deletion. */
  onConfirmDelete?: () => void;
  /** Additional CSS classes. */
  className?: string;
}

/**
 * Complete CRUD management page template composed from
 * {@link Breadcrumb}, {@link Typography}, {@link FilterToolbar}, {@link SearchBar},
 * {@link Button}, {@link DataTable}, and {@link ConfirmDialog}.
 */
export function CrudPage<TData extends object>({
  title,
  description,
  breadcrumbs,
  searchValue = "",
  onSearchChange,
  createLabel = "Add New",
  onCreate,
  filters,
  columns,
  data,
  loading,
  currentPage,
  totalPages,
  onPageChange,
  confirmDeleteOpen = false,
  onConfirmDeleteOpenChange,
  onConfirmDelete,
  className,
}: CrudPageProps<TData>) {
  return (
    <div data-slot="crud-page" className={cn("grid w-full gap-5", className)}>
      <div className="space-y-1.5">
        {breadcrumbs && <Breadcrumb items={breadcrumbs} />}
        <Typography.Title level={3}>{title}</Typography.Title>
        {description && (
          <Typography.Text variant="muted">{description}</Typography.Text>
        )}
      </div>

      <FilterToolbar
        left={
          <>
            {onSearchChange && (
              <SearchBar
                value={searchValue}
                onChange={onSearchChange}
                className="max-w-xs"
              />
            )}
            {filters}
          </>
        }
        right={
          onCreate && (
            <Button size="sm" onClick={onCreate}>
              + {createLabel}
            </Button>
          )
        }
      />

      <DataTable
        columns={columns}
        data={data}
        loading={loading}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

      {onConfirmDeleteOpenChange && onConfirmDelete && (
        <ConfirmDialog
          open={confirmDeleteOpen}
          onOpenChange={onConfirmDeleteOpenChange}
          title="Delete item?"
          description="This action cannot be undone."
          destructive
          confirmLabel="Delete"
          onConfirm={onConfirmDelete}
        />
      )}
    </div>
  );
}
CrudPage.displayName = "CrudPage";

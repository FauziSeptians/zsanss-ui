import * as React from "react";
import { cn } from "@/utils/cn";

/** Props for {@link FileUpload}. */
export interface FileUploadProps {
  /** Accepted MIME types or extensions (e.g. `image/*,.pdf`). */
  accept?: string;
  /** Allows selecting multiple files. @default false */
  multiple?: boolean;
  /** Disables interaction. @default false */
  disabled?: boolean;
  /** Primary dropzone title. @default "Click or drag file here" */
  title?: React.ReactNode;
  /** Helper caption under the title. @default "PNG, JPG, or PDF up to 5MB" */
  description?: React.ReactNode;
  /** Callback fired with the selected `File[]`. */
  onFilesChange?: (files: File[]) => void;
  /** Additional CSS class for the dropzone. */
  className?: string;
}

/** Accessible native drag-and-drop FileUpload dropzone with selected file preview. */
export function FileUpload({
  accept,
  multiple = false,
  disabled = false,
  title = "Click or drag file here",
  description = "PNG, JPG, or PDF up to 5MB",
  onFilesChange,
  className,
}: FileUploadProps) {
  const [dragging, setDragging] = React.useState(false);
  const [files, setFiles] = React.useState<File[]>([]);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const commitFiles = (list: FileList | null) => {
    if (!list) return;
    const next = Array.from(list);
    setFiles(next);
    onFilesChange?.(next);
  };

  return (
    <div
      data-slot="file-upload"
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        if (!disabled) commitFiles(e.dataTransfer.files);
      }}
      onClick={() => !disabled && inputRef.current?.click()}
      role="button"
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      className={cn(
        "flex flex-col items-center justify-center gap-1.5 rounded-[var(--radius-lg)] border-[1.5px] border-dashed px-6 py-7 text-center transition-colors outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring",
        dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/60",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => commitFiles(e.target.files)}
      />
      <span aria-hidden="true" className="text-lg text-muted-foreground">
        ↑
      </span>
      <span className="text-sm font-semibold text-foreground">{title}</span>
      <span className="text-xs text-muted-foreground">{description}</span>
      {files.length > 0 && (
        <ul className="mt-2 space-y-1 text-xs text-foreground">
          {files.map((file, idx) => (
            <li key={`${file.name}-${idx}`}>
              {file.name} ({(file.size / 1024).toFixed(1)} KB)
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
FileUpload.displayName = "FileUpload";

export default FileUpload;

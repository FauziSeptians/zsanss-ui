import * as React from "react";
import { cn } from "@/utils/cn";
import { Label } from "@/components/Label";

/** Props for {@link FormField}. */
export interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Field label displayed above the control. */
  label?: React.ReactNode;
  /** Matches the child control's `id` for accessible `<label htmlFor>`. */
  htmlFor?: string;
  /** Displays a required asterisk indicator on the label. */
  required?: boolean;
  /** Helper caption shown below the control when there is no error. */
  helperText?: React.ReactNode;
  /** Validation error message shown in destructive color below the control. */
  error?: React.ReactNode;
}

/**
 * Molecule combining {@link Label}, any form control (`Input`, `Textarea`, `Select`),
 * helper text, and accessible error message.
 *
 * @example
 * ```tsx
 * <FormField label="Email" htmlFor="email" required error={errors.email}>
 *   <Input id="email" invalid={Boolean(errors.email)} />
 * </FormField>
 * ```
 */
export const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
  (
    { className, label, htmlFor, required, helperText, error, children, ...props },
    ref
  ) => (
    <div
      ref={ref}
      data-slot="form-field"
      className={cn("grid w-full gap-1.5", className)}
      {...props}
    >
      {label && (
        <Label htmlFor={htmlFor} required={required}>
          {label}
        </Label>
      )}
      {children}
      {error ? (
        <p role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : (
        helperText && (
          <p className="text-xs text-muted-foreground">{helperText}</p>
        )
      )}
    </div>
  )
);
FormField.displayName = "FormField";

export default FormField;

import type { ReactNode } from 'react';

interface FormFieldProps {
  label: string;
  htmlFor?: string;
  children: ReactNode;
}

/** A label + control pair, laid out like the original form-section. */
export function FormField({ label, htmlFor, children }: FormFieldProps) {
  return (
    <div className="form-group">
      <div className="col-lg-3">
        <label htmlFor={htmlFor}>{label}</label>
      </div>
      <div className="col-lg-9">{children}</div>
    </div>
  );
}

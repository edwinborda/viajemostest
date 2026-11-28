import type { ReactNode } from 'react';

type AlertType = 'error' | 'success' | 'warning';

const ALERT_CLASSES: Record<AlertType, string> = {
  error: 'alert alert-danger',
  success: 'alert alert-success',
  warning: 'alert alert-warning',
};

interface AlertProps {
  type: AlertType;
  children: ReactNode;
}

export function Alert({ type, children }: AlertProps) {
  return (
    <div className={ALERT_CLASSES[type]} role="alert">
      {children}
    </div>
  );
}

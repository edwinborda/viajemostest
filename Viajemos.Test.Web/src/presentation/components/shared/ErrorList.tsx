'use client';

import { useEffect, useRef } from 'react';
import { Alert } from './Alert';

/**
 * Shows a list of error messages, or nothing when the list is empty.
 * Scrolls itself into view so the user sees the errors after submitting a long form.
 */
export function ErrorList({ errors }: { errors: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (errors.length > 0) {
      containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [errors]);

  if (errors.length === 0) {
    return null;
  }

  return (
    <div ref={containerRef}>
      <Alert type="error">{errors.join(', ')}</Alert>
    </div>
  );
}

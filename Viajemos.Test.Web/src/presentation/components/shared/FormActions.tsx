'use client';

import { Button } from 'primereact/button';

interface FormActionsProps {
  isSubmitting: boolean;
  onCancel: () => void;
}

/** "Guardar" (submit) and "Cancelar" buttons at the bottom of a form. */
export function FormActions({ isSubmitting, onCancel }: FormActionsProps) {
  return (
    <div className="form-actions">
      <Button type="submit" label="Guardar" severity="success" outlined loading={isSubmitting} />
      <Button type="button" label="Cancelar" severity="danger" outlined onClick={onCancel} />
    </div>
  );
}

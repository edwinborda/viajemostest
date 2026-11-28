'use client';

import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import type { SelectedAuthor } from '../../hooks/useBookForm';

interface SelectedAuthorsTableProps {
  authors: SelectedAuthor[];
  onRemove: (key: string) => void;
}

export function SelectedAuthorsTable({ authors, onRemove }: SelectedAuthorsTableProps) {
  const removeTemplate = (author: SelectedAuthor) => (
    <Button
      type="button"
      icon="pi pi-times"
      severity="danger"
      outlined
      size="small"
      aria-label={`Quitar ${author.name} ${author.lastName}`}
      onClick={() => onRemove(author.key)}
    />
  );

  return (
    <DataTable
      value={authors}
      dataKey="key"
      className="section-grid"
      emptyMessage="No se han agregado autores."
    >
      <Column field="name" header="Nombre" />
      <Column field="lastName" header="Apellido" />
      <Column body={removeTemplate} style={{ width: '4rem' }} />
    </DataTable>
  );
}

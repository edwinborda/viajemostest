'use client';

import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import type { Editorial } from '@/domain/entities/Editorial';

interface EditorialTableProps {
  editorials: Editorial[];
}

export function EditorialTable({ editorials }: EditorialTableProps) {
  return (
    <DataTable
      value={editorials}
      dataKey="id"
      className="section-grid"
      emptyMessage="No hay editoriales creadas."
    >
      <Column field="name" header="Nombre" />
      <Column field="campus" header="Sede" />
    </DataTable>
  );
}

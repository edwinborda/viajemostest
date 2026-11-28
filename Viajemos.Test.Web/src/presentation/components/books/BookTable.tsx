'use client';

import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { formatAuthorName } from '@/domain/entities/Author';
import type { Book } from '@/domain/entities/Book';
import { Alert } from '../shared/Alert';

interface BookTableProps {
  books: Book[];
}

const authorsTemplate = (book: Book) => book.authors.map(formatAuthorName).join(', ');
const editorialTemplate = (book: Book) => book.editorial.name;

export function BookTable({ books }: BookTableProps) {
  if (books.length === 0) {
    return (
      <Alert type="warning">No hay libros creados, por favor de clic en agregar libros.</Alert>
    );
  }

  return (
    <DataTable value={books} dataKey="isbn" className="section-grid">
      <Column field="isbn" header="ISBN" />
      <Column field="title" header="Titulo" />
      <Column field="synopsis" header="Sipnosis" />
      <Column field="numberOfPages" header="No. de Páginas" />
      <Column header="Editorial" body={editorialTemplate} />
      <Column header="Autores" body={authorsTemplate} />
    </DataTable>
  );
}

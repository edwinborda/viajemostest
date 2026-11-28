'use client';

import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { useState } from 'react';
import type { Author } from '@/domain/entities/Author';
import { formatEditorial, type Editorial } from '@/domain/entities/Editorial';
import { useBookForm } from '../../hooks/useBookForm';
import { ErrorList } from '../shared/ErrorList';
import { FormActions } from '../shared/FormActions';
import { FormField } from '../shared/FormField';
import { AuthorDialog } from './AuthorDialog';
import { SelectedAuthorsTable } from './SelectedAuthorsTable';

interface BookFormProps {
  editorials: Editorial[];
  authors: Author[];
}

export function BookForm({ editorials, authors }: BookFormProps) {
  const form = useBookForm();
  const { values, setField } = form;
  const [isAuthorDialogOpen, setIsAuthorDialogOpen] = useState(false);

  const editorialOptions = editorials.map((e) => ({ label: formatEditorial(e), value: e }));

  return (
    <>
      <ErrorList errors={form.errors} />

      <div className="card">
        <div className="card-body">
          <form className="create-form" onSubmit={form.submit} noValidate>
            <FormField label="ISBN:" htmlFor="isbn">
              <InputNumber
                inputId="isbn"
                className="w-full"
                useGrouping={false}
                value={values.isbn}
                onValueChange={(e) => setField('isbn', e.value ?? null)}
              />
            </FormField>

            <FormField label="Título:" htmlFor="title">
              <InputText
                id="title"
                className="w-full"
                value={values.title}
                onChange={(e) => setField('title', e.target.value)}
              />
            </FormField>

            <FormField label="Sipnosis:" htmlFor="synopsis">
              <InputTextarea
                id="synopsis"
                className="w-full"
                rows={6}
                value={values.synopsis}
                onChange={(e) => setField('synopsis', e.target.value)}
              />
            </FormField>

            <FormField label="Editorial:" htmlFor="editorial">
              <Dropdown
                inputId="editorial"
                className="w-full"
                value={values.editorial}
                options={editorialOptions}
                dataKey="id"
                placeholder="Seleccione"
                onChange={(e) => setField('editorial', e.value)}
              />
            </FormField>

            <FormField label="Número de páginas:" htmlFor="numberOfPages">
              <InputNumber
                inputId="numberOfPages"
                className="w-full"
                useGrouping={false}
                min={1}
                value={values.numberOfPages}
                onValueChange={(e) => setField('numberOfPages', e.value ?? null)}
              />
            </FormField>

            <FormField label="Autores:">
              <Button
                type="button"
                label="Agregar autores"
                outlined
                onClick={() => setIsAuthorDialogOpen(true)}
              />
              <SelectedAuthorsTable authors={form.authors} onRemove={form.removeAuthor} />
            </FormField>

            <FormActions isSubmitting={form.isSubmitting} onCancel={form.cancel} />
          </form>
        </div>
      </div>

      <AuthorDialog
        visible={isAuthorDialogOpen}
        authors={authors}
        onAdd={form.addAuthor}
        onClose={() => setIsAuthorDialogOpen(false)}
      />
    </>
  );
}

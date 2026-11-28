'use client';

import { InputText } from 'primereact/inputtext';
import { useEditorialForm } from '../../hooks/useEditorialForm';
import { ErrorList } from '../shared/ErrorList';
import { FormActions } from '../shared/FormActions';
import { FormField } from '../shared/FormField';

export function EditorialForm() {
  const { values, errors, isSubmitting, setField, submit, cancel } = useEditorialForm();

  return (
    <>
      <ErrorList errors={errors} />

      <div className="card">
        <div className="card-body">
          <form className="create-form" onSubmit={submit} noValidate>
            <FormField label="Nombre:" htmlFor="name">
              <InputText
                id="name"
                className="w-full"
                value={values.name}
                onChange={(e) => setField('name', e.target.value)}
              />
            </FormField>

            <FormField label="Sede:" htmlFor="campus">
              <InputText
                id="campus"
                className="w-full"
                value={values.campus}
                onChange={(e) => setField('campus', e.target.value)}
              />
            </FormField>

            <FormActions isSubmitting={isSubmitting} onCancel={cancel} />
          </form>
        </div>
      </div>
    </>
  );
}

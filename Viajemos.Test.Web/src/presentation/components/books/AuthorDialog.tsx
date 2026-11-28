'use client';

import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { useState } from 'react';
import type { AuthorDraft } from '@/application/drafts';
import { validateAuthor } from '@/application/validation/validators';
import { formatAuthorName, type Author } from '@/domain/entities/Author';
import { Alert } from '../shared/Alert';
import { FormField } from '../shared/FormField';

interface AuthorDialogProps {
  visible: boolean;
  authors: Author[];
  onAdd: (author: Author) => void;
  onClose: () => void;
}

type Feedback = { type: 'error' | 'success'; message: string } | null;

const EMPTY_AUTHOR: AuthorDraft = { id: null, name: '', lastName: '' };

/**
 * Lets the user pick an existing author or type a new one ("Crear nuevo").
 * The dialog stays open after adding, so several authors can be added in a row.
 */
export function AuthorDialog({ visible, authors, onAdd, onClose }: AuthorDialogProps) {
  const [author, setAuthor] = useState<AuthorDraft>(EMPTY_AUTHOR);
  const [isNewAuthor, setIsNewAuthor] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  const reset = () => {
    setAuthor(EMPTY_AUTHOR);
    setIsNewAuthor(false);
    setFeedback(null);
  };

  const selectExisting = (id: number | null) => {
    const selected = authors.find((a) => a.id === id);
    setAuthor(selected ? { ...selected } : EMPTY_AUTHOR);
  };

  const startNewAuthor = () => {
    setIsNewAuthor(true);
    setAuthor(EMPTY_AUTHOR);
  };

  const save = () => {
    if (!validateAuthor(author).isValid) {
      setFeedback({ type: 'error', message: 'Nombre y apellido son obligatorios!' });
      return;
    }

    onAdd({ id: author.id, name: author.name.trim(), lastName: author.lastName.trim() });
    setAuthor(EMPTY_AUTHOR);
    setFeedback({ type: 'success', message: 'Autor agregado correctamente!' });
  };

  const footer = (
    <div className="form-actions">
      <Button type="button" label="Guardar" severity="success" outlined onClick={save} />
      <Button type="button" label="Cancelar" severity="danger" outlined onClick={onClose} />
    </div>
  );

  const authorOptions = authors.map((a) => ({ label: formatAuthorName(a), value: a.id }));

  return (
    <Dialog
      header="Agregar autor"
      visible={visible}
      onShow={reset}
      onHide={onClose}
      footer={footer}
      style={{ width: '32rem' }}
      breakpoints={{ '576px': '95vw' }}
    >
      {feedback && <Alert type={feedback.type}>{feedback.message}</Alert>}

      <p>Seleccione un autor; si no aparece, dé clic en el botón nuevo para agregarlo.</p>

      <FormField label="Autor:" htmlFor="existingAuthor">
        <Dropdown
          inputId="existingAuthor"
          className="w-full"
          value={author.id}
          options={authorOptions}
          placeholder="Seleccione"
          filter
          disabled={isNewAuthor}
          onChange={(e) => selectExisting(e.value)}
        />
      </FormField>

      <div className="form-group">
        <Button type="button" label="Crear nuevo" outlined onClick={startNewAuthor} />
      </div>

      <FormField label="Nombre:" htmlFor="authorName">
        <InputText
          id="authorName"
          className="w-full"
          value={author.name}
          disabled={!isNewAuthor}
          onChange={(e) => setAuthor({ ...author, name: e.target.value })}
        />
      </FormField>

      <FormField label="Apellido:" htmlFor="authorLastName">
        <InputText
          id="authorLastName"
          className="w-full"
          value={author.lastName}
          disabled={!isNewAuthor}
          onChange={(e) => setAuthor({ ...author, lastName: e.target.value })}
        />
      </FormField>
    </Dialog>
  );
}

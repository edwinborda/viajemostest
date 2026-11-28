'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState, type FormEvent } from 'react';
import type { BookDraft } from '@/application/drafts';
import { validateBook } from '@/application/validation/validators';
import { ROUTES } from '@/config/routes';
import type { Author } from '@/domain/entities/Author';
import type { Editorial } from '@/domain/entities/Editorial';
import { createBookAction } from '../actions/bookActions';

/** An author added to the form, with a local key so it can be removed. */
export interface SelectedAuthor extends Author {
  key: string;
}

export interface BookFormValues {
  isbn: number | null;
  title: string;
  synopsis: string;
  numberOfPages: number | null;
  editorial: Editorial | null;
}

const EMPTY_BOOK: BookFormValues = {
  isbn: null,
  title: '',
  synopsis: '',
  numberOfPages: null,
  editorial: null,
};

const stripKey = ({ key: _key, ...author }: SelectedAuthor): Author => author;

export function useBookForm() {
  const router = useRouter();
  const [values, setValues] = useState<BookFormValues>(EMPTY_BOOK);
  const [authors, setAuthors] = useState<SelectedAuthor[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nextAuthorKey = useRef(0);

  const setField = <K extends keyof BookFormValues>(field: K, value: BookFormValues[K]) =>
    setValues((current) => ({ ...current, [field]: value }));

  const addAuthor = (author: Author) => {
    const key = String(nextAuthorKey.current++);
    setAuthors((current) => [...current, { ...author, key }]);
  };

  const removeAuthor = (key: string) =>
    setAuthors((current) => current.filter((author) => author.key !== key));

  const submit = async (event: FormEvent) => {
    event.preventDefault();

    const draft: BookDraft = { ...values, authors: authors.map(stripKey) };
    const validation = validateBook(draft);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    const result = await createBookAction(draft);
    setIsSubmitting(false);

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    router.push(ROUTES.BOOKS);
  };

  const cancel = () => router.push(ROUTES.BOOKS);

  return {
    values,
    authors,
    errors,
    isSubmitting,
    setField,
    addAuthor,
    removeAuthor,
    submit,
    cancel,
  };
}

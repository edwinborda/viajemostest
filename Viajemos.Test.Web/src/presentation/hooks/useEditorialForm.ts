'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import type { EditorialDraft } from '@/application/drafts';
import { validateEditorial } from '@/application/validation/validators';
import { ROUTES } from '@/config/routes';
import { createEditorialAction } from '../actions/editorialActions';

const EMPTY_EDITORIAL: EditorialDraft = { name: '', campus: '' };

export function useEditorialForm() {
  const router = useRouter();
  const [values, setValues] = useState<EditorialDraft>(EMPTY_EDITORIAL);
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = (field: keyof EditorialDraft, value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();

    const validation = validateEditorial(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    const result = await createEditorialAction(values);
    setIsSubmitting(false);

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    router.push(ROUTES.EDITORIALS);
  };

  const cancel = () => router.push(ROUTES.EDITORIALS);

  return { values, errors, isSubmitting, setField, submit, cancel };
}

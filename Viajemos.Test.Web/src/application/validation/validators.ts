import type { AuthorDraft, BookDraft, EditorialDraft } from '../drafts';
import { isBlank, validate, type Rule, type ValidationResult } from './ValidationResult';

/* Same rules and messages as the original FluentValidation validators. */

const editorialRules: Rule<EditorialDraft>[] = [
  (e) => (isBlank(e.name) ? 'Nombre es obligatorio' : null),
  (e) => (isBlank(e.campus) ? 'Sede es obligatorio' : null),
];

const authorRules: Rule<AuthorDraft>[] = [
  (a) => (isBlank(a.name) ? 'Nombre es requerido' : null),
  (a) => (isBlank(a.lastName) ? 'Apellido es requerido' : null),
];

const bookRules: Rule<BookDraft>[] = [
  (b) => (!b.isbn ? 'ISBN es obligatorio' : null),
  (b) => (isBlank(b.title) ? 'Título es obligatorio' : null),
  (b) => (isBlank(b.synopsis) ? 'Sipnosis es obligatorio' : null),
  (b) => (!b.numberOfPages ? 'Número de páginas es obligatorio' : null),
  (b) => (b.authors.length === 0 ? 'Autores es obligatorio' : null),
  (b) => (b.editorial === null ? 'Editorial es obligatorio' : null),
];

export const validateEditorial = (draft: EditorialDraft): ValidationResult =>
  validate(draft, editorialRules);

export const validateAuthor = (draft: AuthorDraft): ValidationResult =>
  validate(draft, authorRules);

export const validateBook = (draft: BookDraft): ValidationResult =>
  validate(draft, bookRules);

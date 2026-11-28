import type { Author } from '@/domain/entities/Author';
import type { Editorial } from '@/domain/entities/Editorial';

/**
 * Drafts are the data captured by the forms before validation.
 * Fields that the user may not have filled in yet are nullable.
 */
export interface EditorialDraft {
  name: string;
  campus: string;
}

export interface BookDraft {
  isbn: number | null;
  title: string;
  synopsis: string;
  numberOfPages: number | null;
  editorial: Editorial | null;
  authors: Author[];
}

export interface AuthorDraft {
  id: number | null;
  name: string;
  lastName: string;
}

import type { Author } from './Author';
import type { Editorial } from './Editorial';

export interface Book {
  isbn: number;
  title: string;
  synopsis: string;
  numberOfPages: number;
  editorial: Editorial;
  authors: Author[];
}

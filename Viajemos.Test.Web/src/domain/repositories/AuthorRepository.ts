import type { Author } from '../entities/Author';

export interface AuthorRepository {
  getAll(): Promise<Author[]>;
}

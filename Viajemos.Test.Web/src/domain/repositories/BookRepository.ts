import type { Book } from '../entities/Book';

export interface BookRepository {
  getAll(): Promise<Book[]>;
  create(book: Book): Promise<void>;
}

import type { Book } from '@/domain/entities/Book';
import type { BookRepository } from '@/domain/repositories/BookRepository';
import type { BookDraft } from '../drafts';
import { assertValid } from '../validation/ValidationResult';
import { validateBook } from '../validation/validators';

export class GetBooksUseCase {
  constructor(private readonly books: BookRepository) {}

  execute(): Promise<Book[]> {
    return this.books.getAll();
  }
}

export class CreateBookUseCase {
  constructor(private readonly books: BookRepository) {}

  async execute(draft: BookDraft): Promise<void> {
    assertValid(validateBook(draft));

    // After validation the nullable fields are guaranteed to have a value.
    await this.books.create({
      isbn: draft.isbn as number,
      title: draft.title.trim(),
      synopsis: draft.synopsis.trim(),
      numberOfPages: draft.numberOfPages as number,
      editorial: draft.editorial!,
      authors: draft.authors,
    });
  }
}

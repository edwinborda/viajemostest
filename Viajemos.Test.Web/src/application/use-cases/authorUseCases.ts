import type { Author } from '@/domain/entities/Author';
import type { AuthorRepository } from '@/domain/repositories/AuthorRepository';

export class GetAuthorsUseCase {
  constructor(private readonly authors: AuthorRepository) {}

  execute(): Promise<Author[]> {
    return this.authors.getAll();
  }
}

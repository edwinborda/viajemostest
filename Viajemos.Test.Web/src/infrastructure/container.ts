import 'server-only';
import { GetAuthorsUseCase } from '@/application/use-cases/authorUseCases';
import { CreateBookUseCase, GetBooksUseCase } from '@/application/use-cases/bookUseCases';
import {
  CreateEditorialUseCase,
  GetEditorialsUseCase,
} from '@/application/use-cases/editorialUseCases';
import { HttpAuthorRepository } from './repositories/HttpAuthorRepository';
import { HttpBookRepository } from './repositories/HttpBookRepository';
import { HttpEditorialRepository } from './repositories/HttpEditorialRepository';

/**
 * Composition root: the only place that knows which concrete repositories
 * implement the domain interfaces. Pages and server actions use these use cases.
 */
const editorialRepository = new HttpEditorialRepository();
const authorRepository = new HttpAuthorRepository();
const bookRepository = new HttpBookRepository();

export const container = {
  getEditorials: new GetEditorialsUseCase(editorialRepository),
  createEditorial: new CreateEditorialUseCase(editorialRepository),
  getAuthors: new GetAuthorsUseCase(authorRepository),
  getBooks: new GetBooksUseCase(bookRepository),
  createBook: new CreateBookUseCase(bookRepository),
} as const;

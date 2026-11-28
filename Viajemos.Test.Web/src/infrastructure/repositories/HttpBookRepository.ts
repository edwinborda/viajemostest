import 'server-only';
import { API_PATHS } from '@/config/app_constants';
import type { Book } from '@/domain/entities/Book';
import type { BookRepository } from '@/domain/repositories/BookRepository';
import type { BookDto } from '../dtos/apiDtos';
import { getList, postJson } from '../http/httpClient';
import { toBook, toBookDto } from '../mappers/apiMappers';

export class HttpBookRepository implements BookRepository {
  async getAll(): Promise<Book[]> {
    const dtos = await getList<BookDto>(API_PATHS.BOOKS);
    return dtos.map(toBook);
  }

  async create(book: Book): Promise<void> {
    await postJson(API_PATHS.BOOKS, toBookDto(book));
  }
}

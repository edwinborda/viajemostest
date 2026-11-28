import 'server-only';
import { API_PATHS } from '@/config/app_constants';
import type { Author } from '@/domain/entities/Author';
import type { AuthorRepository } from '@/domain/repositories/AuthorRepository';
import type { AuthorDto } from '../dtos/apiDtos';
import { getList } from '../http/httpClient';
import { toAuthor } from '../mappers/apiMappers';

export class HttpAuthorRepository implements AuthorRepository {
  async getAll(): Promise<Author[]> {
    const dtos = await getList<AuthorDto>(API_PATHS.AUTHORS);
    return dtos.map(toAuthor);
  }
}

import 'server-only';
import { API_PATHS } from '@/config/app_constants';
import type { Editorial } from '@/domain/entities/Editorial';
import type { EditorialRepository } from '@/domain/repositories/EditorialRepository';
import type { EditorialDto } from '../dtos/apiDtos';
import { getList, postJson } from '../http/httpClient';
import { toEditorial, toEditorialDto } from '../mappers/apiMappers';

export class HttpEditorialRepository implements EditorialRepository {
  async getAll(): Promise<Editorial[]> {
    const dtos = await getList<EditorialDto>(API_PATHS.EDITORIALS);
    return dtos.map(toEditorial);
  }

  async create(editorial: Editorial): Promise<void> {
    await postJson(API_PATHS.EDITORIALS, toEditorialDto(editorial));
  }
}

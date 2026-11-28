import type { Editorial } from '../entities/Editorial';

export interface EditorialRepository {
  getAll(): Promise<Editorial[]>;
  create(editorial: Editorial): Promise<void>;
}

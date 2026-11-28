import type { Editorial } from '@/domain/entities/Editorial';
import type { EditorialRepository } from '@/domain/repositories/EditorialRepository';
import type { EditorialDraft } from '../drafts';
import { assertValid } from '../validation/ValidationResult';
import { validateEditorial } from '../validation/validators';

export class GetEditorialsUseCase {
  constructor(private readonly editorials: EditorialRepository) {}

  execute(): Promise<Editorial[]> {
    return this.editorials.getAll();
  }
}

export class CreateEditorialUseCase {
  constructor(private readonly editorials: EditorialRepository) {}

  async execute(draft: EditorialDraft): Promise<void> {
    assertValid(validateEditorial(draft));

    await this.editorials.create({
      id: null,
      name: draft.name.trim(),
      campus: draft.campus.trim(),
    });
  }
}

'use server';

import { revalidatePath } from 'next/cache';
import type { EditorialDraft } from '@/application/drafts';
import { ROUTES } from '@/config/routes';
import { container } from '@/infrastructure/container';
import { failure, success, type ActionResult } from './ActionResult';

export async function createEditorialAction(draft: EditorialDraft): Promise<ActionResult> {
  try {
    await container.createEditorial.execute(draft);
    revalidatePath(ROUTES.EDITORIALS);
    return success();
  } catch (error) {
    return failure(error, 'No fue posible crear una editorial');
  }
}

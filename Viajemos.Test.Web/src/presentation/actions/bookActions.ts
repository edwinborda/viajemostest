'use server';

import { revalidatePath } from 'next/cache';
import type { BookDraft } from '@/application/drafts';
import { ROUTES } from '@/config/routes';
import { container } from '@/infrastructure/container';
import { failure, success, type ActionResult } from './ActionResult';

export async function createBookAction(draft: BookDraft): Promise<ActionResult> {
  try {
    await container.createBook.execute(draft);
    revalidatePath(ROUTES.BOOKS);
    return success();
  } catch (error) {
    return failure(error, 'No fue posible crear un libro');
  }
}

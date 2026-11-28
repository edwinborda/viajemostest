import { ValidationError } from '@/application/validation/ValidationResult';

/** Result returned by every server action to the client components. */
export type ActionResult = { ok: true } | { ok: false; errors: string[] };

export const success = (): ActionResult => ({ ok: true });

export function failure(error: unknown, fallbackMessage: string): ActionResult {
  if (error instanceof ValidationError) {
    return { ok: false, errors: error.errors };
  }

  console.error(error);
  return { ok: false, errors: [fallbackMessage] };
}

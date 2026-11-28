export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/** A rule returns an error message when it fails, or null when it passes. */
export type Rule<T> = (value: T) => string | null;

export const isBlank = (value: string | null | undefined): boolean =>
  value === null || value === undefined || value.trim() === '';

export function validate<T>(value: T, rules: Rule<T>[]): ValidationResult {
  const errors = rules
    .map((rule) => rule(value))
    .filter((error): error is string => error !== null);

  return { isValid: errors.length === 0, errors };
}

export class ValidationError extends Error {
  constructor(public readonly errors: string[]) {
    super(errors.join(', '));
    this.name = 'ValidationError';
  }
}

export function assertValid(result: ValidationResult): void {
  if (!result.isValid) {
    throw new ValidationError(result.errors);
  }
}

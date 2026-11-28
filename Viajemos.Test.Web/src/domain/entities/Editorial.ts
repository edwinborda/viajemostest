export interface Editorial {
  /** Null when the editorial has not been saved yet. */
  id: number | null;
  name: string;
  campus: string;
}

export const formatEditorial = (editorial: Editorial): string =>
  `${editorial.name} - ${editorial.campus}`;

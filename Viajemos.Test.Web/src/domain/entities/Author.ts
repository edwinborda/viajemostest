export interface Author {
  /** Null when the author is new and will be created together with the book. */
  id: number | null;
  name: string;
  lastName: string;
}

export const formatAuthorName = (author: Author): string =>
  `${author.name} ${author.lastName}`;

/**
 * Shapes of the JSON exchanged with the Book API (through the gateway).
 * They mirror Viajemos.Test.Book.API/Application/Models and keep the API's
 * own spelling (e.g. "sypnosis", "numberPages").
 */
export interface EditorialDto {
  id: number | null;
  name: string;
  campus: string;
}

export interface AuthorDto {
  id: number | null;
  name: string;
  lastName: string;
}

export interface BookDto {
  isbn: number;
  title: string;
  sypnosis: string;
  numberPages: string;
  editorial: EditorialDto;
  authors: AuthorDto[];
}

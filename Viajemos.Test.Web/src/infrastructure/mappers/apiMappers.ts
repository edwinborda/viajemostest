import type { Author } from '@/domain/entities/Author';
import type { Book } from '@/domain/entities/Book';
import type { Editorial } from '@/domain/entities/Editorial';
import type { AuthorDto, BookDto, EditorialDto } from '../dtos/apiDtos';

export const toEditorial = (dto: EditorialDto): Editorial => ({
  id: dto.id ?? null,
  name: dto.name,
  campus: dto.campus,
});

export const toEditorialDto = (editorial: Editorial): EditorialDto => ({ ...editorial });

export const toAuthor = (dto: AuthorDto): Author => ({
  id: dto.id ?? null,
  name: dto.name,
  lastName: dto.lastName,
});

export const toAuthorDto = (author: Author): AuthorDto => ({ ...author });

export const toBook = (dto: BookDto): Book => ({
  isbn: dto.isbn,
  title: dto.title,
  synopsis: dto.sypnosis,
  numberOfPages: Number(dto.numberPages),
  editorial: toEditorial(dto.editorial),
  authors: (dto.authors ?? []).map(toAuthor),
});

export const toBookDto = (book: Book): BookDto => ({
  isbn: book.isbn,
  title: book.title,
  sypnosis: book.synopsis,
  numberPages: String(book.numberOfPages),
  editorial: toEditorialDto(book.editorial),
  authors: book.authors.map(toAuthorDto),
});

import { ROUTES } from '@/config/routes';
import { container } from '@/infrastructure/container';
import { BookTable } from '@/presentation/components/books/BookTable';
import { PageLayout } from '@/presentation/components/layout/PageLayout';
import { NewItemButton } from '@/presentation/components/shared/NewItemButton';

export const dynamic = 'force-dynamic';

export default async function BooksPage() {
  const books = await container.getBooks.execute();

  return (
    <PageLayout title="Libros">
      <NewItemButton label="Agregar nuevo libro" href={ROUTES.CREATE_BOOK} />
      <BookTable books={books} />
    </PageLayout>
  );
}

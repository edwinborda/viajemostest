import { container } from '@/infrastructure/container';
import { BookForm } from '@/presentation/components/books/BookForm';
import { PageLayout } from '@/presentation/components/layout/PageLayout';

export const dynamic = 'force-dynamic';

export default async function CreateBookPage() {
  // Both lists are loaded on the server, so the browser never calls the API directly.
  const [editorials, authors] = await Promise.all([
    container.getEditorials.execute(),
    container.getAuthors.execute(),
  ]);

  return (
    <PageLayout title="Crear libro">
      <BookForm editorials={editorials} authors={authors} />
    </PageLayout>
  );
}

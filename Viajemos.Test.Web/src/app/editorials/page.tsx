import { ROUTES } from '@/config/routes';
import { container } from '@/infrastructure/container';
import { EditorialTable } from '@/presentation/components/editorials/EditorialTable';
import { PageLayout } from '@/presentation/components/layout/PageLayout';
import { NewItemButton } from '@/presentation/components/shared/NewItemButton';

export const dynamic = 'force-dynamic';

export default async function EditorialsPage() {
  const editorials = await container.getEditorials.execute();

  return (
    <PageLayout title="Editorial">
      <NewItemButton label="Agregar nueva editorial" href={ROUTES.CREATE_EDITORIAL} />
      <EditorialTable editorials={editorials} />
    </PageLayout>
  );
}

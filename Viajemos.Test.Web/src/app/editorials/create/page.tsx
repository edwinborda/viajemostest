import { EditorialForm } from '@/presentation/components/editorials/EditorialForm';
import { PageLayout } from '@/presentation/components/layout/PageLayout';

export default function CreateEditorialPage() {
  return (
    <PageLayout title="Crear Editorial">
      <EditorialForm />
    </PageLayout>
  );
}

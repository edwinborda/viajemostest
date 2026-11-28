'use client';

import { Button } from 'primereact/button';
import { PageLayout } from '@/presentation/components/layout/PageLayout';
import { Alert } from '@/presentation/components/shared/Alert';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Shown when a page cannot load its data (for example, the API Gateway is down). */
export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <PageLayout title="Error">
      <Alert type="error">
        No fue posible conectar con el servidor. Verifique que el API Gateway esté en ejecución.
      </Alert>
      <Button type="button" label="Reintentar" severity="secondary" outlined onClick={reset} />
    </PageLayout>
  );
}

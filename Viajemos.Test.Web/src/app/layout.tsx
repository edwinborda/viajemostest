import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AppProviders } from '@/presentation/providers/AppProviders';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'primereact/resources/themes/bootstrap4-light-blue/theme.css';
import 'primeicons/primeicons.css';
import '@/presentation/styles/globals.css';

export const metadata: Metadata = {
  title: 'Viajemos',
  description: 'Administración de editoriales y libros',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
      <footer>
        <p>&copy; 2024 Viajemos</p>
        <p>Jorge Pertuz y Edwin Borda</p>
      </footer>
    </html>
  );
}

'use client';

import { PrimeReactProvider } from 'primereact/api';
import type { ReactNode } from 'react';

export function AppProviders({ children }: { children: ReactNode }) {
  return <PrimeReactProvider value={{ ripple: true }}>{children}</PrimeReactProvider>;
}

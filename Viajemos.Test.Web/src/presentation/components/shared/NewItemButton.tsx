'use client';

import { useRouter } from 'next/navigation';
import { Button } from 'primereact/button';

interface NewItemButtonProps {
  label: string;
  href: string;
}

/** "Agregar nuevo ..." button shown above each list. */
export function NewItemButton({ label, href }: NewItemButtonProps) {
  const router = useRouter();

  return (
    <div className="section-buttongroup">
      <Button
        type="button"
        label={label}
        severity="secondary"
        outlined
        onClick={() => router.push(href)}
      />
    </div>
  );
}

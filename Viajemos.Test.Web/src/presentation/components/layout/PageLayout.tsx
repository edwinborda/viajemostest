import type { ReactNode } from 'react';
import { NavBar } from './NavBar';

interface PageLayoutProps {
  title: string;
  children: ReactNode;
}

/** The main card: title, navigation bar and page content (old _Layout.cshtml). */
export function PageLayout({ title, children }: PageLayoutProps) {
  return (
    <div className="card principal-card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
      </div>
      <NavBar />
      <div className="card-body">{children}</div>
    </div>
  );
}

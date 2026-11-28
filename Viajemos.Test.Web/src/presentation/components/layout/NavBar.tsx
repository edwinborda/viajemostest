import Link from 'next/link';
import { NAV_ITEMS } from '@/config/routes';

export function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light">
      <ul className="navbar-nav">
        {NAV_ITEMS.map((item) => (
          <li key={item.href} className="nav-item">
            <Link className="nav-link" href={item.href}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

import { redirect } from 'next/navigation';
import { ROUTES } from '@/config/routes';

/** The home page was the editorial list in the MVC app. */
export default function HomePage() {
  redirect(ROUTES.EDITORIALS);
}

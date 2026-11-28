/** Front-end routes (safe to use in both server and client components). */
export const ROUTES = {
  HOME: '/',
  EDITORIALS: '/editorials',
  CREATE_EDITORIAL: '/editorials/create',
  BOOKS: '/books',
  CREATE_BOOK: '/books/create',
} as const;

export const NAV_ITEMS = [
  { label: 'Editorial', href: ROUTES.EDITORIALS },
  { label: 'Libros', href: ROUTES.BOOKS },
] as const;

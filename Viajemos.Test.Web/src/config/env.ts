import 'server-only';

/**
 * Reads and validates the environment variables defined in the .env file.
 * Server-only: the API URL is never shipped to the browser.
 */
function readRequired(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable "${name}". Define it in the .env file.`);
  }

  return value;
}

const removeTrailingSlash = (url: string): string => url.replace(/\/+$/, '');

export const env = {
  apiBaseUrl: removeTrailingSlash(readRequired('API_BASE_URL')),
} as const;

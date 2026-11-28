import 'server-only';
import { env } from './env';

/**
 * API paths exposed by the API Gateway (see Viajemos.Test.ApiGateway/ocelot.json).
 * The base URL comes from the .env file (API_BASE_URL).
 */
export const API_VERSION = 'v1';

const apiRoot = `${env.apiBaseUrl}/api/${API_VERSION}`;

export const API_PATHS = {
  BOOKS: `${apiRoot}/books`,
  EDITORIALS: `${apiRoot}/editorials`,
  AUTHORS: `${apiRoot}/authors`,
} as const;

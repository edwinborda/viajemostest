import 'server-only';

export class HttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly url: string,
  ) {
    super(`Request to ${url} failed with status ${status}`);
    this.name = 'HttpError';
  }
}

const JSON_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json' };

async function send(url: string, init: RequestInit): Promise<Response> {
  // no-store: the lists must always reflect the latest data from the API.
  const response = await fetch(url, { ...init, cache: 'no-store' });

  if (!response.ok) {
    throw new HttpError(response.status, url);
  }

  return response;
}

export async function getJson<T>(url: string): Promise<T> {
  const response = await send(url, { method: 'GET', headers: JSON_HEADERS });
  return (await response.json()) as T;
}

export async function postJson<TBody>(url: string, body: TBody): Promise<void> {
  await send(url, { method: 'POST', headers: JSON_HEADERS, body: JSON.stringify(body) });
}

/**
 * The Book API answers 404 when a list is empty.
 * This helper turns that case into an empty array.
 */
export async function getList<T>(url: string): Promise<T[]> {
  try {
    return await getJson<T[]>(url);
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) {
      return [];
    }
    throw error;
  }
}

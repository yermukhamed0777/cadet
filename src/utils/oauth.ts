/**
 * Helpers for the OAuth return leg. The backend delivers the session token in
 * the query string; we must consume it and remove it from the address bar so it
 * is not left in browser history, copied URLs or Referer headers.
 */

/** Keep the callback route while removing parameters in either router mode. */
export function callbackPath(url: string): string {
  try {
    const parsed = new URL(url);
    const [hashRoute] = parsed.hash.split('?');
    return parsed.pathname + (hashRoute === '#/auth/callback' ? hashRoute : '');
  } catch {
    return url;
  }
}

/** True when a callback URL carries a token in its query string. */
export function hasTokenInQuery(url: string): boolean {
  try {
    return new URL(url).searchParams.has('token');
  } catch {
    return false;
  }
}

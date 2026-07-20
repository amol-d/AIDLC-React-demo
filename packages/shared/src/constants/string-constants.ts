/** Transport header names. */
export const HeaderConstants = {
  authorization: 'Authorization',
  contentType: 'Content-Type',
  json: 'application/json',
} as const;

/**
 * Storage keys. The session token lives in a cookie (so SSR middleware
 * can read it for route guarding); the language preference lives in
 * localStorage.
 */
export const StorageKeys = {
  sessionToken: 'aidlc.session.token',
  language: 'aidlc.language',
} as const;

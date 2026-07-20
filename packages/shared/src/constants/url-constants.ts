import { Flavor } from '../model/flavor';

/**
 * Per-flavor API base URL. All three flavors point at the public
 * dummyjson API here — the three switch arms exist to demonstrate the
 * per-environment pattern (mirrors the Flutter repo's `UrlConstants`).
 */
export function authBaseUrl(flavor: Flavor): string {
  switch (flavor) {
    case Flavor.prod:
      return 'https://dummyjson.com';
    case Flavor.preprod:
      return 'https://dummyjson.com';
    case Flavor.dev:
    default:
      return 'https://dummyjson.com';
  }
}

/** Endpoint paths, relative to {@link authBaseUrl}. */
export const UrlConstants = {
  loginPath: '/auth/login',
  mePath: '/auth/me',
} as const;

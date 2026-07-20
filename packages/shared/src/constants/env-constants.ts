import { Flavor, flavorFromString } from '../model/flavor';
import { authBaseUrl } from './url-constants';

/** Resolved runtime environment (mirrors the Flutter repo's `EnvConstants`). */
export interface AppEnv {
  readonly flavor: Flavor;
  readonly apiBaseUrl: string;
}

/**
 * Read the active environment from `NEXT_PUBLIC_*` variables. These are
 * inlined by Next at build time (per flavor via apphosting.<env>.yaml)
 * and are safe to read on both server and client.
 */
export function readEnv(): AppEnv {
  const flavor = flavorFromString(process.env['NEXT_PUBLIC_APP_FLAVOR']);
  const apiBaseUrl =
    process.env['NEXT_PUBLIC_API_BASE_URL'] ?? authBaseUrl(flavor);
  return { flavor, apiBaseUrl };
}

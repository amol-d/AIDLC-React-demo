import { readEnv } from '@aidlc/shared';
import { APP_VERSION } from './version';

/** Resolved runtime environment + app version (single import point). */
export const appEnv = readEnv();
export const appVersion = process.env['NEXT_PUBLIC_APP_VERSION'] ?? APP_VERSION;

import { flavorLabel } from '@aidlc/shared';
import { appEnv } from '../lib/app-config';

/** Small badge showing the active environment (DEV / PREPROD / PROD). */
export function FlavorBadge() {
  return (
    <span className="flavor-badge" data-testid="flavor-badge">
      {flavorLabel(appEnv.flavor)}
    </span>
  );
}

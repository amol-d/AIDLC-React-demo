'use client';

import { container } from '../lib/container';

/** Shows the app version, resolved through the GetAppVersion use case. */
export function VersionLabel({ bold = false }: { bold?: boolean }) {
  const version = container.useCases.getAppVersion.execute();
  return (
    <span data-testid="version-label" style={{ fontWeight: bold ? 700 : 400 }}>
      v{version}
    </span>
  );
}

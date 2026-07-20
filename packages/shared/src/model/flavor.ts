/**
 * Runtime environment flavor. Mirrors the Flutter repo's `Flavor` enum
 * (dev / preprod / prod). The active flavor is injected via the
 * `NEXT_PUBLIC_APP_FLAVOR` env var and surfaced in the UI as a badge.
 */
export enum Flavor {
  dev = 'dev',
  preprod = 'preprod',
  prod = 'prod',
}

/** Parse a raw string into a {@link Flavor}, defaulting to `dev`. */
export function flavorFromString(value: string | undefined | null): Flavor {
  switch ((value ?? '').toLowerCase()) {
    case 'prod':
    case 'production':
      return Flavor.prod;
    case 'preprod':
    case 'staging':
      return Flavor.preprod;
    default:
      return Flavor.dev;
  }
}

/** Human-readable label for a flavor (used by the env badge). */
export function flavorLabel(flavor: Flavor): string {
  return flavor.toUpperCase();
}

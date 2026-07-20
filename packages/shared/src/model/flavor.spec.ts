import { describe, expect, it } from 'vitest';
import { Flavor, flavorFromString, flavorLabel } from './flavor';

describe('Flavor', () => {
  it('parses known values (case-insensitive, with aliases)', () => {
    expect(flavorFromString('prod')).toBe(Flavor.prod);
    expect(flavorFromString('PRODUCTION')).toBe(Flavor.prod);
    expect(flavorFromString('preprod')).toBe(Flavor.preprod);
    expect(flavorFromString('staging')).toBe(Flavor.preprod);
    expect(flavorFromString('dev')).toBe(Flavor.dev);
  });

  it('defaults unknown/empty to dev', () => {
    expect(flavorFromString(undefined)).toBe(Flavor.dev);
    expect(flavorFromString('')).toBe(Flavor.dev);
    expect(flavorFromString('nonsense')).toBe(Flavor.dev);
  });

  it('labels are upper-cased', () => {
    expect(flavorLabel(Flavor.dev)).toBe('DEV');
    expect(flavorLabel(Flavor.prod)).toBe('PROD');
  });
});

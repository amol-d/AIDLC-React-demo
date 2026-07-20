import { describe, expect, it } from 'vitest';
import { mapError } from './error-mapper';
import { AppError, RemoteError, UnknownError } from './errors';

describe('mapError', () => {
  it('returns AppError instances unchanged', () => {
    const remote = new RemoteError('nope', 404);
    expect(mapError(remote)).toBe(remote);
  });

  it('wraps a native Error in UnknownError, preserving the message', () => {
    const mapped = mapError(new Error('native'));
    expect(mapped).toBeInstanceOf(UnknownError);
    expect(mapped).toBeInstanceOf(AppError);
    expect(mapped.message).toBe('native');
  });

  it('wraps a non-Error value in UnknownError', () => {
    const mapped = mapError('just a string');
    expect(mapped).toBeInstanceOf(UnknownError);
    expect(mapped.code).toBe('unknown_error');
  });
});

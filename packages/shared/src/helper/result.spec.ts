import { describe, expect, it } from 'vitest';
import { ValidationError } from '../errors/errors';
import { err, isErr, isOk, ok } from './result';

describe('Result', () => {
  it('ok() carries the value and narrows via isOk', () => {
    const result = ok(42);
    expect(result.ok).toBe(true);
    expect(isOk(result)).toBe(true);
    if (isOk(result)) {
      expect(result.value).toBe(42);
    }
  });

  it('err() carries the error and narrows via isErr', () => {
    const result = err<number>(new ValidationError('bad'));
    expect(result.ok).toBe(false);
    expect(isErr(result)).toBe(true);
    if (isErr(result)) {
      expect(result.error).toBeInstanceOf(ValidationError);
    }
  });
});

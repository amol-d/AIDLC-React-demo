import { describe, expect, it } from 'vitest';
import { RemoteError, UnknownError } from '../errors/errors';
import { runCatching } from './run-catching';

describe('runCatching', () => {
  it('wraps a resolved value in ok', async () => {
    const result = await runCatching(async () => 'value');
    expect(result).toEqual({ ok: true, value: 'value' });
  });

  it('passes an AppError through unchanged', async () => {
    const remote = new RemoteError('boom', 500);
    const result = await runCatching(async () => {
      throw remote;
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBe(remote);
    }
  });

  it('wraps a plain Error in UnknownError', async () => {
    const result = await runCatching(async () => {
      throw new Error('kaboom');
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBeInstanceOf(UnknownError);
      expect(result.error.message).toBe('kaboom');
    }
  });
});

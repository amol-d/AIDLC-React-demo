import { describe, expect, it } from 'vitest';
import { effectiveAccessToken, LoginResponseSchema } from './login-response';

describe('LoginResponseSchema', () => {
  it('parses the modern shape with accessToken', () => {
    const dto = LoginResponseSchema.parse({
      id: 1,
      username: 'emilys',
      email: 'e@x.com',
      firstName: 'Emily',
      lastName: 'Stone',
      image: 'img',
      accessToken: 'aaa',
      refreshToken: 'rrr',
    });
    expect(effectiveAccessToken(dto)).toBe('aaa');
  });

  it('falls back to the legacy `token` key', () => {
    const dto = LoginResponseSchema.parse({
      id: 1,
      username: 'emilys',
      token: 'legacy-token',
    });
    expect(effectiveAccessToken(dto)).toBe('legacy-token');
  });

  it('tolerates missing nullable fields and yields empty token', () => {
    const dto = LoginResponseSchema.parse({ id: 2, username: 'bob' });
    expect(effectiveAccessToken(dto)).toBe('');
  });

  it('rejects a response missing required id', () => {
    expect(() => LoginResponseSchema.parse({ username: 'no-id' })).toThrow();
  });
});

import { RemoteError } from '@aidlc/shared';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AppApiService } from '../api/app-api-service';
import { InMemoryPreferenceStorage } from '../storage/preference-storage';
import { InMemoryTokenStorage } from '../storage/token-storage';
import { RepositoryImpl } from './repository-impl';

function makeApi(overrides: Partial<AppApiService> = {}): AppApiService {
  return {
    login: vi.fn(),
    getMe: vi.fn(),
    ...overrides,
  } as unknown as AppApiService;
}

describe('RepositoryImpl', () => {
  let tokens: InMemoryTokenStorage;
  let prefs: InMemoryPreferenceStorage;

  beforeEach(() => {
    tokens = new InMemoryTokenStorage();
    prefs = new InMemoryPreferenceStorage();
  });

  it('login persists the token and returns a mapped user', async () => {
    const api = makeApi({
      login: vi.fn().mockResolvedValue({
        id: 1,
        username: 'emilys',
        email: 'e@x.com',
        firstName: 'Emily',
        lastName: null,
        image: null,
        accessToken: 'tok-123',
      }),
    });
    const repo = new RepositoryImpl(api, tokens, prefs, '1.0.0');

    const user = await repo.login({ username: 'emilys', password: 'p' });

    expect(tokens.get()).toBe('tok-123');
    expect(user.username).toBe('emilys');
    expect(user.lastName).toBe('');
    expect(repo.isLoggedIn()).toBe(true);
  });

  it('login throws when the response carries no token', async () => {
    const api = makeApi({
      login: vi.fn().mockResolvedValue({ id: 1, username: 'emilys' }),
    });
    const repo = new RepositoryImpl(api, tokens, prefs, '1.0.0');

    await expect(
      repo.login({ username: 'emilys', password: 'p' })
    ).rejects.toBeInstanceOf(RemoteError);
    expect(tokens.get()).toBeNull();
  });

  it('logout clears the session', async () => {
    tokens.set('tok');
    const repo = new RepositoryImpl(makeApi(), tokens, prefs, '1.0.0');
    expect(repo.isLoggedIn()).toBe(true);
    await repo.logout();
    expect(repo.isLoggedIn()).toBe(false);
  });

  it('exposes the injected app version', () => {
    const repo = new RepositoryImpl(makeApi(), tokens, prefs, '2.3.4');
    expect(repo.getAppVersion()).toBe('2.3.4');
  });
});

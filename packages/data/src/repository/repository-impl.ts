import { RemoteError, type SupportedLanguage } from '@aidlc/shared';
import type { LoginParams, Repository, User } from '@aidlc/domain';
import type { AppApiService } from '../api/app-api-service';
import { effectiveAccessToken } from '../model/auth/login-response';
import { UserDataMapper } from '../mapper/user-data-mapper';
import type { PreferenceStorage } from '../storage/preference-storage';
import type { TokenStorage } from '../storage/token-storage';

/**
 * Concrete {@link Repository}. Orchestrates the API service, mappers and
 * storage — mirrors the Flutter repo's `RepositoryImpl`. Handles both
 * thrown transport errors and business errors inside 200 responses (the
 * missing-token check).
 */
export class RepositoryImpl implements Repository {
  private readonly userMapper = new UserDataMapper();

  constructor(
    private readonly api: AppApiService,
    private readonly tokens: TokenStorage,
    private readonly prefs: PreferenceStorage,
    private readonly appVersion: string
  ) {}

  async login(params: LoginParams): Promise<User> {
    const dto = await this.api.login(params);
    const token = effectiveAccessToken(dto);
    if (!token) {
      throw new RemoteError(
        'Login response did not include an access token',
        200
      );
    }
    this.tokens.set(token);
    return this.userMapper.map(dto);
  }

  async getCurrentUser(): Promise<User> {
    const dto = await this.api.getMe();
    return this.userMapper.map(dto);
  }

  isLoggedIn(): boolean {
    return this.tokens.get() != null;
  }

  async logout(): Promise<void> {
    this.tokens.clear();
  }

  getLanguage(): SupportedLanguage {
    return this.prefs.getLanguage();
  }

  setLanguage(language: SupportedLanguage): void {
    this.prefs.setLanguage(language);
  }

  getAppVersion(): string {
    return this.appVersion;
  }
}

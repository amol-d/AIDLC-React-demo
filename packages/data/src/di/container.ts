import type { AppEnv } from '@aidlc/shared';
import {
  CheckLoginStatusUseCase,
  GetAppVersionUseCase,
  GetCurrentUserUseCase,
  GetLanguageUseCase,
  LoginUseCase,
  LogoutUseCase,
  type Repository,
  SetLanguageUseCase,
} from '@aidlc/domain';
import { AppApiService } from '../api/app-api-service';
import { RestApiClient } from '../api/rest-api-client';
import { RepositoryImpl } from '../repository/repository-impl';
import {
  LocalStoragePreferenceStorage,
  type PreferenceStorage,
} from '../storage/preference-storage';
import {
  CookieTokenStorage,
  type TokenStorage,
} from '../storage/token-storage';

/** Everything the UI layer resolves — repository + use cases. */
export interface Container {
  readonly repository: Repository;
  readonly useCases: {
    readonly login: LoginUseCase;
    readonly logout: LogoutUseCase;
    readonly getCurrentUser: GetCurrentUserUseCase;
    readonly checkLoginStatus: CheckLoginStatusUseCase;
    readonly getLanguage: GetLanguageUseCase;
    readonly setLanguage: SetLanguageUseCase;
    readonly getAppVersion: GetAppVersionUseCase;
  };
}

export interface ContainerConfig {
  readonly env: AppEnv;
  readonly appVersion: string;
  /** Overridable for tests. */
  readonly tokenStorage?: TokenStorage;
  readonly preferenceStorage?: PreferenceStorage;
}

/**
 * Composition root. Builds the object graph in order
 * (storage -> api -> repository -> use cases) and is injected into the
 * Redux store as the thunk `extraArgument` — the React counterpart to the
 * Flutter repo's get_it/injectable wiring.
 */
export function createContainer(config: ContainerConfig): Container {
  const tokens = config.tokenStorage ?? new CookieTokenStorage();
  const prefs = config.preferenceStorage ?? new LocalStoragePreferenceStorage();
  const client = new RestApiClient(config.env.apiBaseUrl, tokens);
  const api = new AppApiService(client);
  const repository = new RepositoryImpl(api, tokens, prefs, config.appVersion);

  return {
    repository,
    useCases: {
      login: new LoginUseCase(repository),
      logout: new LogoutUseCase(repository),
      getCurrentUser: new GetCurrentUserUseCase(repository),
      checkLoginStatus: new CheckLoginStatusUseCase(repository),
      getLanguage: new GetLanguageUseCase(repository),
      setLanguage: new SetLanguageUseCase(repository),
      getAppVersion: new GetAppVersionUseCase(repository),
    },
  };
}

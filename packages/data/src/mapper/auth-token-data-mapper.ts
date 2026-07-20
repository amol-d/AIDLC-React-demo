import type { AuthToken } from '@aidlc/domain';
import { BaseDataMapper } from './base-data-mapper';
import {
  effectiveAccessToken,
  type LoginResponse,
} from '../model/auth/login-response';

/** Maps a login response to a non-null {@link AuthToken}. */
export class AuthTokenDataMapper extends BaseDataMapper<
  LoginResponse,
  AuthToken
> {
  map(response: LoginResponse): AuthToken {
    return {
      accessToken: effectiveAccessToken(response),
      refreshToken: response.refreshToken ?? '',
    };
  }
}

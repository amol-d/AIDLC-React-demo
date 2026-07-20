import { RemoteError, UrlConstants } from '@aidlc/shared';
import {
  LoginResponseSchema,
  type LoginResponse,
} from '../model/auth/login-response';
import type { LoginRequest } from '../model/auth/login-request';
import {
  UserResponseSchema,
  type UserResponse,
} from '../model/auth/user-response';
import type { RestApiClient } from './rest-api-client';

/**
 * The typed API surface. Parses raw JSON through zod schemas so an
 * unexpected wire shape fails loudly (as a RemoteError) rather than
 * silently — mirrors the Flutter repo's `AppApiService`.
 */
export class AppApiService {
  constructor(private readonly client: RestApiClient) {}

  async login(params: LoginRequest): Promise<LoginResponse> {
    const raw = await this.client.post<unknown>(UrlConstants.loginPath, params);
    const parsed = LoginResponseSchema.safeParse(raw);
    if (!parsed.success) {
      throw new RemoteError(
        'Unexpected login response shape',
        200,
        parsed.error
      );
    }
    return parsed.data;
  }

  async getMe(): Promise<UserResponse> {
    const raw = await this.client.get<unknown>(UrlConstants.mePath);
    const parsed = UserResponseSchema.safeParse(raw);
    if (!parsed.success) {
      throw new RemoteError(
        'Unexpected profile response shape',
        200,
        parsed.error
      );
    }
    return parsed.data;
  }
}

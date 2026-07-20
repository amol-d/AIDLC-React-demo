/** Domain entity for an authenticated session's tokens. */
export interface AuthToken {
  readonly accessToken: string;
  readonly refreshToken: string;
}

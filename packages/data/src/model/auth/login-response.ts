import { z } from 'zod';

/**
 * Response DTO for `POST /auth/login`. Fields are kept nullable/tolerant
 * (transport shape), and the access token is read with a legacy `token`
 * fallback — mirrors the Flutter repo's `LoginResponse.effectiveAccessToken`,
 * so a change in the API's token key does not silently break login.
 */
export const LoginResponseSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string().nullish(),
  firstName: z.string().nullish(),
  lastName: z.string().nullish(),
  image: z.string().nullish(),
  accessToken: z.string().nullish(),
  // Legacy key some versions of the API used.
  token: z.string().nullish(),
  refreshToken: z.string().nullish(),
});

export type LoginResponse = z.infer<typeof LoginResponseSchema>;

/** The access token, preferring `accessToken` then legacy `token`. */
export function effectiveAccessToken(dto: LoginResponse): string {
  return dto.accessToken ?? dto.token ?? '';
}

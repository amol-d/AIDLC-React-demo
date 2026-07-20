import { z } from 'zod';

/** Response DTO for `GET /auth/me`. Nullable transport fields. */
export const UserResponseSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string().nullish(),
  firstName: z.string().nullish(),
  lastName: z.string().nullish(),
  image: z.string().nullish(),
});

export type UserResponse = z.infer<typeof UserResponseSchema>;

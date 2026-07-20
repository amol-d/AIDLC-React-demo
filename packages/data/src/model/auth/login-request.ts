import { z } from 'zod';

/** Request body for `POST /auth/login`. */
export const LoginRequestSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export type LoginRequest = z.infer<typeof LoginRequestSchema>;

import type { User } from '@aidlc/domain';
import { BaseDataMapper } from './base-data-mapper';

/** The user-shaped subset common to login and `/auth/me` responses. */
export interface UserLike {
  id: number;
  username: string;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  image?: string | null;
}

/** Maps a user-shaped DTO to a non-null {@link User} entity. */
export class UserDataMapper extends BaseDataMapper<UserLike, User> {
  map(response: UserLike): User {
    return {
      id: response.id,
      username: response.username,
      email: response.email ?? '',
      firstName: response.firstName ?? '',
      lastName: response.lastName ?? '',
      image: response.image ?? '',
    };
  }
}

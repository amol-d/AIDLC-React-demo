import { describe, expect, it } from 'vitest';
import { UserDataMapper } from './user-data-mapper';

describe('UserDataMapper', () => {
  const mapper = new UserDataMapper();

  it('maps a full DTO to a User', () => {
    const user = mapper.map({
      id: 1,
      username: 'emilys',
      email: 'e@x.com',
      firstName: 'Emily',
      lastName: 'Stone',
      image: 'img',
    });
    expect(user).toEqual({
      id: 1,
      username: 'emilys',
      email: 'e@x.com',
      firstName: 'Emily',
      lastName: 'Stone',
      image: 'img',
    });
  });

  it('defaults null/undefined transport fields to empty strings', () => {
    const user = mapper.map({ id: 2, username: 'bob', email: null });
    expect(user.email).toBe('');
    expect(user.firstName).toBe('');
    expect(user.image).toBe('');
  });
});

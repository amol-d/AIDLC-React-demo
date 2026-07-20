import { ValidationError } from '@aidlc/shared';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { User } from '../../entity/user';
import type { Repository } from '../../repository/repository';
import { LoginUseCase } from './login-use-case';

const user: User = {
  id: 1,
  username: 'emilys',
  email: 'emily@example.com',
  firstName: 'Emily',
  lastName: 'Stone',
  image: 'https://example.com/e.png',
};

function mockRepository(): Repository {
  return {
    login: vi.fn().mockResolvedValue(user),
    getCurrentUser: vi.fn(),
    isLoggedIn: vi.fn(),
    logout: vi.fn(),
    getLanguage: vi.fn(),
    setLanguage: vi.fn(),
    getAppVersion: vi.fn(),
  };
}

describe('LoginUseCase', () => {
  let repository: Repository;
  let useCase: LoginUseCase;

  beforeEach(() => {
    repository = mockRepository();
    useCase = new LoginUseCase(repository);
  });

  it('forwards valid credentials to the repository and returns the user', async () => {
    const result = await useCase.execute({
      username: 'emilys',
      password: 'emilyspass',
    });
    expect(result).toBe(user);
    expect(repository.login).toHaveBeenCalledWith({
      username: 'emilys',
      password: 'emilyspass',
    });
  });

  it('throws ValidationError on empty input and never calls the repository', async () => {
    await expect(
      useCase.execute({ username: '  ', password: '' })
    ).rejects.toBeInstanceOf(ValidationError);
    expect(repository.login).not.toHaveBeenCalled();
  });
});

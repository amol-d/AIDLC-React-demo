import { ValidationError } from '@aidlc/shared';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Repository } from '../../repository/repository';
import { SetLanguageUseCase } from './set-language-use-case';

function mockRepository(): Repository {
  return {
    login: vi.fn(),
    getCurrentUser: vi.fn(),
    isLoggedIn: vi.fn(),
    logout: vi.fn(),
    getLanguage: vi.fn(),
    setLanguage: vi.fn(),
    getAppVersion: vi.fn(),
  };
}

describe('SetLanguageUseCase', () => {
  let repository: Repository;
  let useCase: SetLanguageUseCase;

  beforeEach(() => {
    repository = mockRepository();
    useCase = new SetLanguageUseCase(repository);
  });

  it('persists a supported language', () => {
    useCase.execute('hi');
    expect(repository.setLanguage).toHaveBeenCalledWith('hi');
  });

  it('rejects an unsupported language', () => {
    expect(() => useCase.execute('fr' as unknown as 'en')).toThrow(
      ValidationError
    );
    expect(repository.setLanguage).not.toHaveBeenCalled();
  });
});

import { ValidationError } from '@aidlc/shared';
import type { User } from '../../entity/user';
import type { Repository } from '../../repository/repository';
import { BaseFutureUseCase } from '../base/base-use-case';

export interface LoginInput {
  readonly username: string;
  readonly password: string;
}

/** Validate credentials, then delegate to the repository. */
export class LoginUseCase extends BaseFutureUseCase<LoginInput, User> {
  constructor(private readonly repository: Repository) {
    super();
  }

  async execute(input: LoginInput): Promise<User> {
    if (!input.username.trim() || !input.password.trim()) {
      throw new ValidationError('Username and password are required.');
    }
    return this.repository.login({
      username: input.username,
      password: input.password,
    });
  }
}

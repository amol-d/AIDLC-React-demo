import type { User } from '../../entity/user';
import type { Repository } from '../../repository/repository';
import { BaseFutureUseCase, NoInput } from '../base/base-use-case';

export class GetCurrentUserUseCase extends BaseFutureUseCase<NoInput, User> {
  constructor(private readonly repository: Repository) {
    super();
  }

  async execute(): Promise<User> {
    return this.repository.getCurrentUser();
  }
}

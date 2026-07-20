import type { Repository } from '../../repository/repository';
import { BaseFutureUseCase, NoInput } from '../base/base-use-case';

export class LogoutUseCase extends BaseFutureUseCase<NoInput, void> {
  constructor(private readonly repository: Repository) {
    super();
  }

  async execute(): Promise<void> {
    await this.repository.logout();
  }
}

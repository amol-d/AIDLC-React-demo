import type { Repository } from '../../repository/repository';
import { BaseSyncUseCase, NoInput } from '../base/base-use-case';

export class CheckLoginStatusUseCase extends BaseSyncUseCase<NoInput, boolean> {
  constructor(private readonly repository: Repository) {
    super();
  }

  execute(): boolean {
    return this.repository.isLoggedIn();
  }
}

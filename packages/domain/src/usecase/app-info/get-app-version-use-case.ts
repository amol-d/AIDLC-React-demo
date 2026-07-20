import type { Repository } from '../../repository/repository';
import { BaseSyncUseCase, NoInput } from '../base/base-use-case';

export class GetAppVersionUseCase extends BaseSyncUseCase<NoInput, string> {
  constructor(private readonly repository: Repository) {
    super();
  }

  execute(): string {
    return this.repository.getAppVersion();
  }
}

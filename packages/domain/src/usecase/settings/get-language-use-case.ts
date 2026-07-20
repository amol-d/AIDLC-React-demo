import type { SupportedLanguage } from '@aidlc/shared';
import type { Repository } from '../../repository/repository';
import { BaseSyncUseCase, NoInput } from '../base/base-use-case';

export class GetLanguageUseCase extends BaseSyncUseCase<
  NoInput,
  SupportedLanguage
> {
  constructor(private readonly repository: Repository) {
    super();
  }

  execute(): SupportedLanguage {
    return this.repository.getLanguage();
  }
}

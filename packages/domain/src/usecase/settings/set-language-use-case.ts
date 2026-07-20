import {
  isSupportedLanguage,
  type SupportedLanguage,
  ValidationError,
} from '@aidlc/shared';
import type { Repository } from '../../repository/repository';
import { BaseSyncUseCase } from '../base/base-use-case';

export class SetLanguageUseCase extends BaseSyncUseCase<
  SupportedLanguage,
  void
> {
  constructor(private readonly repository: Repository) {
    super();
  }

  execute(language: SupportedLanguage): void {
    if (!isSupportedLanguage(language)) {
      throw new ValidationError(`Unsupported language: ${language}`);
    }
    this.repository.setLanguage(language);
  }
}

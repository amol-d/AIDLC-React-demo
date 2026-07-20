import { AppError, UnknownError } from './errors';

/**
 * Normalise any thrown value into an {@link AppError}. `AppError`s pass
 * through untouched; everything else is wrapped in {@link UnknownError}
 * (mirrors the Flutter repo's `exception_mapper`). Layer-specific mapping
 * (e.g. axios errors -> RemoteError) happens in the data layer.
 */
export function mapError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }
  if (error instanceof Error) {
    return new UnknownError(error.message, error);
  }
  return new UnknownError('Something went wrong', error);
}

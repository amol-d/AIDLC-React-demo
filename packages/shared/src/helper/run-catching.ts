import { mapError } from '../errors/error-mapper';
import { err, ok, Result } from './result';

/**
 * Run an async operation and capture the outcome as a {@link Result},
 * normalising any thrown value via {@link mapError} (mirrors the Flutter
 * repo's `runCatching`).
 */
export async function runCatching<T>(
  operation: () => Promise<T>
): Promise<Result<T>> {
  try {
    return ok(await operation());
  } catch (error) {
    return err(mapError(error));
  }
}

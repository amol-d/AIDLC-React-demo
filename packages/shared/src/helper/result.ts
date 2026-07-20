import { AppError } from '../errors/errors';

/**
 * A success/failure container (mirrors the Flutter repo's `Result`).
 * Success carries a value; failure carries an {@link AppError}.
 */
export type Result<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: AppError };

export function ok<T>(value: T): Result<T> {
  return { ok: true, value };
}

export function err<T = never>(error: AppError): Result<T> {
  return { ok: false, error };
}

/** Narrowing helpers. */
export function isOk<T>(result: Result<T>): result is { ok: true; value: T } {
  return result.ok;
}

export function isErr<T>(
  result: Result<T>
): result is { ok: false; error: AppError } {
  return !result.ok;
}

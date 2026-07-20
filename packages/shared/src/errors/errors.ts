/**
 * Error hierarchy shared across layers. Mirrors the Flutter repo's
 * exception types (AppException / RemoteException / ValidationException /
 * UnknownException). The data layer throws these; the domain and UI
 * layers catch `AppError`.
 */
export abstract class AppError extends Error {
  readonly code: string;
  readonly cause?: unknown;

  protected constructor(code: string, message: string, cause?: unknown) {
    super(message);
    this.name = new.target.name;
    this.code = code;
    this.cause = cause;
    // Restore prototype chain (TS + transpiled classes).
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/** A failure originating from a remote call (non-2xx, network, parse). */
export class RemoteError extends AppError {
  readonly statusCode?: number;

  constructor(message: string, statusCode?: number, cause?: unknown) {
    super('remote_error', message, cause);
    this.statusCode = statusCode;
  }
}

/** Invalid input caught before/at a use-case boundary. */
export class ValidationError extends AppError {
  constructor(message: string, cause?: unknown) {
    super('validation_error', message, cause);
  }
}

/** Anything we could not classify. */
export class UnknownError extends AppError {
  constructor(message = 'Something went wrong', cause?: unknown) {
    super('unknown_error', message, cause);
  }
}

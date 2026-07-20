/**
 * Use-case base classes (mirror the Flutter repo's BaseFutureUseCase /
 * BaseSyncUseCase). A use case wraps exactly one business operation,
 * validates its input first, then delegates to the Repository.
 */
export abstract class BaseFutureUseCase<Input, Output> {
  abstract execute(input: Input): Promise<Output>;
}

export abstract class BaseSyncUseCase<Input, Output> {
  abstract execute(input: Input): Output;
}

/** Marker for use cases that take no input. */
export class NoInput {}

export const noInput = new NoInput();

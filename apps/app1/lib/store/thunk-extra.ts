import type { Container } from '@aidlc/data';

/** The `extraArgument` supplied to every thunk / RTK Query `queryFn`. */
export interface ThunkExtra {
  readonly container: Container;
}

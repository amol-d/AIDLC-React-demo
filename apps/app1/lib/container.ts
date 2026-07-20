import { createContainer, type Container } from '@aidlc/data';
import { appEnv, appVersion } from './app-config';

/**
 * The app's composition root — the object graph (repository + use cases)
 * built once and injected into the Redux store as the thunk
 * `extraArgument`. React counterpart to the Flutter repo's get_it wiring.
 */
export const container: Container = createContainer({
  env: appEnv,
  appVersion,
});

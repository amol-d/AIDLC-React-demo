import { flavorLabel, readEnv, resources } from '@aidlc/shared';

/**
 * Minimal second app. It depends only on `@aidlc/shared`, proving the
 * monorepo shares packages across apps (mirrors the Flutter repo's app2).
 */
export default function Index() {
  const env = readEnv();
  return (
    <main className="app2">
      <h1>{resources.en.translation.app.name}</h1>
      <p>
        Environment: <strong>{flavorLabel(env.flavor)}</strong>
      </p>
      <p className="muted">
        Minimal second app — proves cross-app sharing of{' '}
        <code>@aidlc/shared</code>.
      </p>
    </main>
  );
}

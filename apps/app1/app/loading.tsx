/** Splash / loading screen shown during route transitions and suspense. */
export default function Loading() {
  return (
    <div className="splash" role="status" aria-live="polite">
      <div className="splash__spinner" />
      <span>Loading…</span>
    </div>
  );
}

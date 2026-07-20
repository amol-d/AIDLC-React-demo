import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

/**
 * Component/unit test config for app1 (Vitest + Testing Library, jsdom).
 * Kept as `vitest.config.ts` (not `vite.config.ts`) so it does not clash
 * with the Next.js `build` target owned by @nx/next.
 */
export default defineConfig(() => ({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/apps/app1',
  plugins: [react(), nxViteTsPaths()],
  test: {
    watch: false,
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./test-setup.ts'],
    include: ['{app,components,lib}/**/*.{test,spec}.{ts,tsx}'],
    reporters: ['default'],
  },
}));

import { expect, test } from '@playwright/test';

/**
 * End-to-end smoke test — the React counterpart to the Flutter repo's
 * manual browser script. Exercises the SSR auth guard and the real
 * login round-trip against the public dummyjson API.
 */

test('unauthenticated users are redirected to login', async ({ page }) => {
  await page.goto('/home');
  await expect(page).toHaveURL(/\/login$/);
});

test('login -> home -> settings -> logout', async ({ page }) => {
  await page.goto('/login');

  // The form is prefilled with the demo credentials (emilys / emilyspass).
  await page.getByTestId('login-submit').click();

  await expect(page).toHaveURL(/\/home$/);
  await expect(page.getByTestId('home-welcome')).toContainText('Emily');

  await page.getByRole('link', { name: /settings/i }).click();
  await expect(page).toHaveURL(/\/settings$/);
  await expect(page.getByTestId('version-label')).toHaveText('v1.0.0');

  await page.getByTestId('settings-logout').click();
  await expect(page).toHaveURL(/\/login$/);
});

test('switching the language updates the UI (en -> hi)', async ({ page }) => {
  await page.goto('/login');
  await page.getByTestId('login-submit').click();
  await expect(page).toHaveURL(/\/home$/);

  await page.getByRole('link', { name: /settings/i }).click();
  await page.getByTestId('language-hi').check();
  await expect(page.getByRole('heading', { name: 'सेटिंग्स' })).toBeVisible();
});

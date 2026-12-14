import { expect, test } from '@playwright/test';

test('light and dark themes expose distinct semantic surface and text tokens', async ({ page }) => {
  await page.goto('/');
  const readTokens = () => page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    return {
      page: styles.getPropertyValue('--surface-page').trim(),
      raised: styles.getPropertyValue('--surface-raised').trim(),
      primary: styles.getPropertyValue('--text-primary').trim(),
      secondary: styles.getPropertyValue('--text-secondary').trim(),
      selection: styles.getPropertyValue('--selection-bg').trim()
    };
  });

  const light = await readTokens();
  expect(light.page).not.toBe('');
  expect(light.raised).not.toBe('');
  expect(light.primary).not.toBe('');
  expect(light.secondary).not.toBe('');

  await page.getByRole('button', { name: 'Reading and appearance settings' }).click();
  const preferences = page.getByRole('dialog', { name: 'Reading preferences' });
  await preferences.getByRole('combobox').nth(0).selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const dark = await readTokens();
  expect(dark.page).not.toBe(light.page);
  expect(dark.raised).not.toBe(light.raised);
  expect(dark.selection).not.toBe('');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('main')).toBeVisible();
});

test('theme refinements preserve visible keyboard focus and forced-colors affordances', async ({ page }) => {
  await page.goto('/');
  // Route navigation intentionally focuses the page heading; clear that
  // programmatic focus before starting a fresh keyboard-only focus sequence.
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  });
  await page.keyboard.press('Tab');
  const focused = page.locator(':focus-visible').first();
  await expect(focused).toBeVisible();
  await expect(focused).toHaveCSS('outline-style', 'solid');

  await page.emulateMedia({ forcedColors: 'active' });
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus-visible').first()).toBeVisible();
});

import { expect, test } from '@playwright/test';

test('reading preferences apply immediately and persist after reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Reading and appearance settings' }).click();

  const dialog = page.getByRole('dialog', { name: 'Reading preferences' });
  const controls = dialog.locator('select.preference-select');
  await expect(controls).toHaveCount(4);

  await controls.nth(0).selectOption('dark');
  await controls.nth(1).selectOption('20');
  await controls.nth(2).selectOption('wide');
  await controls.nth(3).selectOption('1.9');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveCSS('--reader-font-size', '20px');
  await expect(page.locator('html')).toHaveCSS('--reader-line-height', '1.9');
  await expect(page.locator('html')).toHaveCSS('--reader-content-width', '82ch');

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('forgekit-reader-preferences') ?? '{}'));
  expect(stored).toEqual({
    theme: 'dark',
    fontSize: 20,
    contentWidth: 'wide',
    lineHeight: 1.9
  });

  await page.reload();
  await page.getByRole('button', { name: 'Reading and appearance settings' }).click();
  const restored = page.getByRole('dialog', { name: 'Reading preferences' }).locator('select.preference-select');
  await expect(restored.nth(0)).toHaveValue('dark');
  await expect(restored.nth(1)).toHaveValue('20');
  await expect(restored.nth(2)).toHaveValue('wide');
  await expect(restored.nth(3)).toHaveValue('1.9');
});

test('reading preferences can be reset to their documented defaults', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('forgekit-reader-preferences', JSON.stringify({
      theme: 'dark',
      fontSize: 20,
      contentWidth: 'wide',
      lineHeight: 1.9
    }));
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Reading and appearance settings' }).click();

  const dialog = page.getByRole('dialog', { name: 'Reading preferences' });
  await dialog.getByRole('button', { name: 'Reset to defaults' }).click();

  const controls = dialog.locator('select.preference-select');
  await expect(controls.nth(0)).toHaveValue('system');
  await expect(controls.nth(1)).toHaveValue('16');
  await expect(controls.nth(2)).toHaveValue('comfortable');
  await expect(controls.nth(3)).toHaveValue('1.7');
  await expect(page.locator('html')).toHaveCSS('--reader-font-size', '16px');
  await expect(page.locator('html')).toHaveCSS('--reader-line-height', '1.7');
  await expect(page.locator('html')).toHaveCSS('--reader-content-width', '70ch');
});

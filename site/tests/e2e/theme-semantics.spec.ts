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
  // Move backward from the first site-header link to the skip link. This
  // tests the actual sequential keyboard order without depending on route focus.
  const skipLink = page.getByRole('link', { name: 'Skip to content' });
  await page.locator('.site-header a').first().focus();
  await page.keyboard.press('Shift+Tab');
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await expect(skipLink).toHaveCSS('outline-style', 'solid');

  await page.emulateMedia({ forcedColors: 'active' });
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus-visible').first()).toBeVisible();
});


test('muted and brand utility text follow the active theme tokens', async ({ page }) => {
  await page.goto('/');
  const readColors = () => page.evaluate(() => {
    const muted = document.createElement('span');
    muted.className = 'text-muted';
    const brand = document.createElement('span');
    brand.className = 'text-brand';
    document.body.append(muted, brand);
    const result = {
      muted: getComputedStyle(muted).color,
      brand: getComputedStyle(brand).color
    };
    muted.remove();
    brand.remove();
    return result;
  });

  const light = await readColors();
  expect(light.muted).not.toBe('');
  expect(light.brand).not.toBe('');

  await page.getByRole('button', { name: 'Reading and appearance settings' }).click();
  await page.getByRole('dialog', { name: 'Reading preferences' }).getByRole('combobox').nth(0).selectOption('dark');
  await expect.poll(async () => (await readColors()).muted).not.toBe(light.muted);
  const dark = await readColors();
  expect(dark.brand).not.toBe(light.brand);
});

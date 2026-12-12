import { expect, test } from '@playwright/test';

test('Ctrl or Command K opens semantic local search and Enter navigates to a result', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => document.documentElement.dataset.forgekitReady === 'true');
  await page.keyboard.press('Control+k');

  const dialog = page.getByRole('dialog', { name: 'Search the ForgeKit library' });
  await expect(dialog).toBeVisible();
  const search = dialog.getByRole('combobox');
  await expect(search).toBeFocused();
  await search.fill('quality gates');

  const option = dialog.getByRole('option').first();
  await expect(option).toContainText('Quality gates');
  await search.press('Enter');

  await expect(page).toHaveURL(/\/ForgeKit\/guides\/quality-gates\/$/);
  await expect(page.locator('article > header h1')).toBeVisible();
});

test('Escape closes search and restores focus to the search trigger', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('button', { name: /Search ForgeKit/ });
  await trigger.click();

  const search = page.getByRole('combobox');
  await expect(search).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Search the ForgeKit library' })).toBeHidden();
  await expect(trigger).toBeFocused();
});

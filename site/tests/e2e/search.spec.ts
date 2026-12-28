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


test('search offers a retry after a failed index request', async ({ page }) => {
  let requests = 0;
  await page.route('**/search-index.json', async (route) => {
    requests += 1;
    if (requests === 1) {
      await route.fulfill({ status: 503, body: 'Temporarily unavailable' });
      return;
    }
    await route.continue();
  });

  await page.goto('/');
  await page.getByRole('button', { name: /Search ForgeKit/ }).click();

  const dialog = page.getByRole('dialog', { name: 'Search the ForgeKit library' });
  await expect(dialog.getByText('Search could not load.')).toBeVisible();
  const retry = dialog.getByRole('button', { name: 'Try again' });
  await expect(retry).toBeVisible();
  await retry.click();

  await expect(dialog.getByText(/resources indexed/)).toBeVisible();
  await expect(dialog.getByRole('combobox')).toBeFocused();
  await expect.poll(() => requests).toBe(2);

  await dialog.getByRole('combobox').fill('quality gates');
  await expect(dialog.getByRole('option').first()).toContainText('Quality gates');
});

test('global search discovers the Engineering Workbench and its core tools', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => document.documentElement.dataset.forgekitReady === 'true');
  await page.getByRole('button', { name: /Search ForgeKit/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Search the ForgeKit library' });
  const search = dialog.getByRole('combobox');
  await expect(search).toBeFocused();
  await expect(dialog.getByText(/resources indexed/)).toBeVisible();
  await search.fill('Workbench');
  const option = dialog.getByRole('option').filter({ hasText: 'Engineering Workbench' }).first();
  await expect(option).toBeVisible();
  await search.press('Enter');
  await expect(page).toHaveURL(/\/workbench\/$/);
  await expect(page.getByRole('heading', { name: 'Engineering Workbench' })).toBeVisible();

  await page.goto('/');
  await page.getByRole('button', { name: /Search ForgeKit/ }).click();
  await page.getByRole('combobox').fill('architecture diagrams');
  await expect(page.getByRole('option').filter({ hasText: 'Engineering Workbench' }).first()).toBeVisible();
});

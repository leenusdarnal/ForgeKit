import { expect, test } from '@playwright/test';

test('keyboard search selection scrolls the active result into view', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Search ForgeKit/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Search the ForgeKit library' });
  const search = dialog.getByRole('combobox');
  await expect(search).toBeFocused();
  await search.fill('project');

  const listbox = dialog.getByRole('listbox', { name: 'ForgeKit search results' });
  await expect(listbox.getByRole('option').first()).toBeVisible();
  const optionCount = await listbox.getByRole('option').count();
  expect(optionCount).toBeGreaterThan(2);

  for (let index = 0; index < Math.min(optionCount - 1, 6); index += 1) {
    await search.press('ArrowDown');
  }

  const activeId = await search.getAttribute('aria-activedescendant');
  expect(activeId).toBeTruthy();
  await expect(page.locator('#' + activeId)).toHaveAttribute('aria-selected', 'true');
  await expect.poll(() => listbox.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
});

test('search no-match state offers a keyboard-accessible way back to browsing', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Search ForgeKit/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Search the ForgeKit library' });
  const search = dialog.getByRole('combobox');
  await search.fill('zzzz-no-forgekit-match');
  await expect(dialog.getByText('No matches found')).toBeVisible();
  const clear = dialog.getByRole('button', { name: 'Clear search' });
  await clear.click();
  await expect(search).toHaveValue('');
  await expect(search).toBeFocused();
});

import { expect, test } from '@playwright/test';

test('reading settings change theme and typography and persist in this browser', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Reading and appearance settings' }).click();

  const dialog = page.getByRole('dialog', { name: 'Reading preferences' });
  await expect(dialog).toBeVisible();
  const selectors = dialog.getByRole('combobox');
  await selectors.nth(0).selectOption('dark');
  await selectors.nth(1).selectOption('18');
  await selectors.nth(2).selectOption('wide');
  await selectors.nth(3).selectOption('1.9');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveCSS('--reader-font-size', '18px');
  await dialog.getByRole('button', { name: 'Done' }).click();

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveCSS('--reader-content-width', '82ch');
});

test('code blocks have an accessible copy action', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('guides/interface-design-and-data-visualization/');

  const copyButton = page.getByRole('button', { name: 'Copy code block' }).first();
  await expect(copyButton).toBeVisible();
  await copyButton.click();

  await expect(page.getByRole('button', { name: 'Code copied' }).first()).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('prefersReducedMotion');
});

test('template pages provide a copy action for canonical Markdown', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('templates/project-brief/');

  const copyButton = page.getByRole('button', { name: 'Copy template' });
  await expect(copyButton).toBeVisible();
  await copyButton.click();
  await expect(page.getByRole('status').filter({ hasText: 'Template copied' })).toBeVisible();

  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied.length).toBeGreaterThan(80);
  expect(copied).toContain('Project');
});

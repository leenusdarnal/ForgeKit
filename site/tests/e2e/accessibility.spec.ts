import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((violation) =>
    violation.impact === 'critical' || violation.impact === 'serious'
  );
  expect(serious, serious.map((item) => item.id + ': ' + item.help).join('\n')).toEqual([]);
}

test('home and article reading views have no serious accessibility violations', async ({ page }) => {
  await page.goto('/');
  await expectNoSeriousAxeViolations(page);

  await page.goto('guides/interface-design-and-data-visualization/');
  await expect(page.getByRole('article')).toBeVisible();
  await expectNoSeriousAxeViolations(page);
});

test('search dialog and keyboard navigation are accessible', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => document.documentElement.dataset.forgekitReady === 'true');
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog', { name: 'Search the ForgeKit library' })).toBeVisible();
  await expectNoSeriousAxeViolations(page);
});

test('mobile layout does not create page-level horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('guides/interface-design-and-data-visualization/');
  const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(hasOverflow).toBe(false);
});

import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('design specification standard explains evidence, authority and minimum completeness', async ({ page }) => {
  await page.goto('guides/design-specification-standard/');

  const article = page.getByRole('article');
  await expect(article).toBeVisible();
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(article.getByRole('heading', { name: 'Evidence and confidence' })).toBeVisible();
  await expect(article.getByRole('heading', { name: 'Minimum completeness test' })).toBeVisible();
  await expect(article).toContainText('Observed');
  await expect(article).toContainText('Verified');
  await expect(article).toContainText('Inferred');
  await expect(article).toContainText('Assumed');
  await expect(article).toContainText('Unknown');

  await page.goto('guides/ai-agent-guide/');
  const guide = page.getByRole('article');
  const templateLink = guide.getByRole('link', { name: /DESIGN\.md template/i });
  await expect(templateLink).toHaveAttribute('href', '/ForgeKit/templates/design-specification/');
  await templateLink.click();
  await expect(page).toHaveURL(/\/ForgeKit\/templates\/design-specification\/$/);
  await expect(page.locator('main h1')).toHaveText('Design specification');
});

test('design workflow exercises expose all three contexts and their verification limits', async ({ page }) => {
  await page.goto('examples/design-specification-workflow-exercises/');

  const article = page.getByRole('article');
  await expect(article.getByRole('heading', { name: /Operational dashboard/ })).toBeVisible();
  await expect(article.getByRole('heading', { name: /Documentation website/ })).toBeVisible();
  await expect(article.getByRole('heading', { name: /Small utility application/ })).toBeVisible();
  await expect(article).toContainText(/model-assisted desk exercises/i);
  await expect(article).toContainText('not independent-agent runs');
  await expect(article).toContainText('Phase 4 implementation/browser verification');
});

test('design standard and template remain readable without horizontal overflow on narrow screens', async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('guides/design-specification-standard/');
    await expect(page.getByRole('article')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      `design standard overflows at ${width}px`
    ).toBe(true);

    await page.goto('templates/design-specification/');
    await expect(page.getByRole('article')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      `design template overflows at ${width}px`
    ).toBe(true);
  }
});

test('design standard article has no serious automated accessibility violations', async ({ page }) => {
  await page.goto('guides/design-specification-standard/');
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((violation) =>
    violation.impact === 'critical' || violation.impact === 'serious'
  );
  expect(serious, serious.map((item) => item.id + ': ' + item.help).join('\n')).toEqual([]);
});

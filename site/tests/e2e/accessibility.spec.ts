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

test('mobile navigation dialog passes accessibility checks', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByRole('dialog', { name: 'Explore ForgeKit' })).toBeVisible();
  await expectNoSeriousAxeViolations(page);
});

test('interactive icon and code-copy controls have 44px hit areas', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const iconSizes = await page.locator('.icon-button:visible').evaluateAll((elements) =>
    elements.map((element) => {
      const rect = element.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    })
  );
  expect(iconSizes.length).toBeGreaterThan(0);
  expect(iconSizes.every(({ width, height }) => width >= 44 && height >= 44)).toBe(true);

  await page.goto('guides/interface-design-and-data-visualization/');
  const copyButton = page.locator('.code-copy-button').first();
  await expect(copyButton).toBeVisible();
  const copySize = await copyButton.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return { width: rect.width, height: rect.height };
  });
  expect(copySize.height).toBeGreaterThanOrEqual(44);
});

test('mobile layout does not create page-level horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('guides/interface-design-and-data-visualization/');
  const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(hasOverflow).toBe(false);
});


test('worked diagrams remain named, readable and accessible across narrow and wide viewports', async ({ page }) => {
  const viewports = [320, 360, 390, 768, 1024, 1440];

  for (const width of viewports) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('guides/interface-design-and-data-visualization/');
    const diagrams = page.locator('.article-content img[src*="/diagrams/"]');

    await expect(diagrams).toHaveCount(3);
    for (const diagram of await diagrams.all()) {
      await expect(diagram).toBeVisible();
      await expect(diagram).toHaveAttribute('alt', /.+/);
      const dimensions = await diagram.evaluate((element: HTMLImageElement) => ({
        complete: element.complete,
        naturalWidth: element.naturalWidth,
        width: element.getBoundingClientRect().width,
        parentWidth: element.parentElement?.getBoundingClientRect().width ?? 0
      }));
      expect(dimensions.complete).toBe(true);
      expect(dimensions.naturalWidth).toBeGreaterThan(0);
      expect(dimensions.width).toBeLessThanOrEqual(dimensions.parentWidth + 1);
    }

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, 'horizontal page overflow at ' + width + 'px').toBe(false);

    if (width === 320 || width === 1440) await expectNoSeriousAxeViolations(page);
  }
});

test('diagram alternatives expose meaningful accessible names', async ({ page }) => {
  await page.goto('guides/interface-design-and-data-visualization/');
  await expect(page.getByRole('img', { name: /System context diagram showing a maintainer/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Sequence diagram showing a browser save request/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /Decision flow showing request validation/ })).toBeVisible();
});


test('home, collection and article templates pass axe and viewport bounds at every supported width', async ({ page }) => {
  // Make contrast measurements deterministic and exercise the site's reduced-motion support.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const routes = ['/', 'guides/', 'guides/quality-gates/'];
  const widths = [320, 360, 390, 768, 1024, 1440];

  for (const route of routes) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);

      const bounds = await page.locator('main').first().evaluate((element) => {
        const rect = element.getBoundingClientRect();
        return { left: rect.left, right: rect.right };
      });

      expect(bounds.left, route + ' main starts outside viewport at ' + width + 'px').toBeGreaterThanOrEqual(0);
      expect(bounds.right, route + ' main ends outside viewport at ' + width + 'px').toBeLessThanOrEqual(width);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, route + ' has horizontal overflow at ' + width + 'px').toBe(false);

      await expectNoSeriousAxeViolations(page);
    }
  }
});

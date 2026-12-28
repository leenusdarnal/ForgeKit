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


test('programmatically focused route headings do not show a focus ring while keyboard controls retain one', async ({ page }) => {
  await page.goto('/');

  const heading = page.locator('#main-content h1');
  await expect(heading).toBeFocused();
  await expect(heading).toHaveCSS('outline-style', 'none');

  await page.keyboard.press('Tab');
  const focusedControl = page.locator(':focus-visible');
  await expect(focusedControl).toBeVisible();
  await expect(focusedControl).toHaveCSS('outline-style', 'solid');
});

test('search dialog and keyboard navigation are accessible', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => document.documentElement.dataset.forgekitReady === 'true');
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog', { name: 'Search the ForgeKit library' })).toBeVisible();
  await expectNoSeriousAxeViolations(page);
});

test('search dialog restores focus to its opener after Escape and close', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const trigger = page.locator('.search-trigger');
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Search the ForgeKit library' });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole('combobox')).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.getByRole('button', { name: 'Close search' }).click();
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test('search opened from the mobile drawer restores focus to the menu trigger', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menuTrigger = page.getByRole('button', { name: 'Open navigation menu' });
  await menuTrigger.click();
  await page.getByRole('button', { name: /Search the library/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Search the ForgeKit library' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(menuTrigger).toBeFocused();
});

test('reading preferences dialog restores focus to its opener', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Reading and appearance settings' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Reading preferences' });
  await expect(dialog).toBeVisible();
  await page.getByRole('button', { name: 'Done' }).click();
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test('reading preferences opened from mobile drawer restores focus to menu trigger', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menuTrigger = page.getByRole('button', { name: 'Open navigation menu' });
  await menuTrigger.click();
  await page.getByRole('button', { name: 'Reading settings' }).click();
  const dialog = page.getByRole('dialog', { name: 'Reading preferences' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(menuTrigger).toBeFocused();
});

test('mobile navigation dialog passes accessibility checks', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  const drawer = page.getByRole('dialog', { name: 'Explore ForgeKit' });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByRole('link', { name: /Workbench/ })).toBeVisible();
  const actions = drawer.locator('.mobile-nav-action');
  await expect(actions).toHaveCount(2);
  for (const action of await actions.all()) {
    const bounds = await action.boundingBox();
    expect(bounds?.height, 'mobile drawer action targets should be at least 44px high').toBeGreaterThanOrEqual(44);
  }
  await expectNoSeriousAxeViolations(page);
});

test('footer navigation links have 44px touch targets on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const footer = page.locator('footer');
  const links = footer.getByRole('link');
  await expect(links).toHaveCount(3);
  for (const link of await links.all()) {
    const bounds = await link.boundingBox();
    expect(bounds?.height, 'footer links should be at least 44px high').toBeGreaterThanOrEqual(44);
  }
});

test('desktop navigation and search controls have 44px touch targets', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const navigation = page.getByRole('navigation', { name: 'Primary navigation' });
  await expect(navigation.getByRole('link', { name: 'Workbench' })).toBeVisible();
  const links = await navigation.getByRole('link').all();
  expect(links.length).toBeGreaterThan(0);

  for (const link of links) {
    const bounds = await link.boundingBox();
    expect(bounds?.height, 'primary navigation links should be at least 44px high').toBeGreaterThanOrEqual(44);
  }

  const search = page.locator('.search-trigger');
  await expect(search).toBeVisible();
  const searchBounds = await search.boundingBox();
  expect(searchBounds?.height, 'desktop search trigger should be at least 44px high').toBeGreaterThanOrEqual(44);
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
  const routes = ['/', 'guides/', 'guides/quality-gates/', 'workbench/'];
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

test('long code samples can wrap on narrow screens without changing copied text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('guides/interface-design-and-data-visualization/');

  const codeBlocks = page.locator('.article-content pre');
  await expect(codeBlocks.first().locator('.code-wrap-button')).toBeVisible();

  const overflowingIndex = await codeBlocks.evaluateAll((elements) =>
    elements.findIndex((element) => element.scrollWidth > element.clientWidth + 1)
  );
  expect(
    overflowingIndex,
    'the guide should include a long code sample at 320px'
  ).toBeGreaterThanOrEqual(0);

  const codeBlock = codeBlocks.nth(overflowingIndex);
  const code = codeBlock.locator('code');
  const originalText = await code.textContent();
  const wrapButton = codeBlock.getByRole('button', { name: 'Wrap code lines' });
  await expect(wrapButton).toHaveAttribute('aria-pressed', 'false');

  const [blockBounds, wrapBounds] = await Promise.all([
    codeBlock.boundingBox(),
    wrapButton.boundingBox()
  ]);
  expect(blockBounds).not.toBeNull();
  expect(wrapBounds).not.toBeNull();
  expect(wrapBounds!.height).toBeGreaterThanOrEqual(44);
  expect(wrapBounds!.x).toBeGreaterThanOrEqual(blockBounds!.x);
  expect(wrapBounds!.x + wrapBounds!.width).toBeLessThanOrEqual(
    blockBounds!.x + blockBounds!.width + 1
  );

  await wrapButton.click();
  await expect(wrapButton).toHaveAttribute('aria-pressed', 'true');
  await expect(wrapButton).toHaveAccessibleName('Wrap code lines');
  await expect(codeBlock).toHaveClass(/code-wrap/);

  const wrappedDimensions = await codeBlock.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth
  }));
  expect(wrappedDimensions.scrollWidth).toBeLessThanOrEqual(
    wrappedDimensions.clientWidth + 1
  );
  expect(await code.textContent()).toBe(originalText);

  await wrapButton.click();
  await expect(wrapButton).toHaveAttribute('aria-pressed', 'false');
  await expect(codeBlock).not.toHaveClass(/code-wrap/);
  expect(await code.textContent()).toBe(originalText);
});



test('Workbench remains readable and accessible in explicit light and dark themes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('workbench/');

  for (const theme of ['light', 'dark'] as const) {
    await page.evaluate((selectedTheme) => {
      localStorage.setItem('forgekit-reader-preferences', JSON.stringify({
        theme: selectedTheme,
        contentWidth: 'comfortable',
        fontSize: 16,
        lineHeight: 1.7
      }));
    }, theme);
    await page.reload();
    await page.waitForFunction((expectedTheme) => (
      document.documentElement.dataset.theme === expectedTheme
    ), theme);

    const palette = await page.evaluate(() => ({
      paper: getComputedStyle(document.documentElement).getPropertyValue('--color-paper').trim(),
      ink: getComputedStyle(document.documentElement).getPropertyValue('--color-ink').trim(),
      scheme: getComputedStyle(document.documentElement).colorScheme
    }));
    expect(palette.paper).not.toBe('');
    expect(palette.ink).not.toBe('');
    expect(palette.scheme).toBe(theme);
    await expectNoSeriousAxeViolations(page);
  }
});

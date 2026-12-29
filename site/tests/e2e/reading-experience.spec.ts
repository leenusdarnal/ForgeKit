import { expect, test } from '@playwright/test';

test('article reading progress tracks scroll and Back to top is keyboard accessible', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('guides/interface-design-and-data-visualization/');

  const progress = page.getByRole('progressbar', { name: 'Article reading progress' });
  await expect(progress).toHaveAttribute('aria-valuenow', '0');
  await expect(progress).toHaveAttribute('aria-valuetext', '0% read');

  await page.evaluate(() => window.scrollTo(0, 900));
  await expect.poll(async () => Number(await progress.getAttribute('aria-valuenow'))).toBeGreaterThan(0);
  await expect.poll(async () => Number(await progress.getAttribute('aria-valuenow'))).toBeLessThan(100);

  const progressBeforeResize = Number(await progress.getAttribute('aria-valuenow'));
  await page.getByRole('button', { name: 'Reading and appearance settings' }).click();
  const preferences = page.getByRole('dialog', { name: 'Reading preferences' });
  await preferences.getByRole('combobox').nth(1).selectOption('20');
  await preferences.getByRole('button', { name: 'Done' }).click();
  await expect.poll(async () => Number(await progress.getAttribute('aria-valuenow'))).not.toBe(progressBeforeResize);

  const backToTop = page.getByRole('button', { name: 'Back to top' });
  await expect(backToTop).toBeVisible();
  const hitArea = await backToTop.boundingBox();
  expect(hitArea).not.toBeNull();
  expect(hitArea!.width).toBeGreaterThanOrEqual(44);
  expect(hitArea!.height).toBeGreaterThanOrEqual(44);

  await backToTop.focus();
  await expect(backToTop).toBeFocused();
  await page.keyboard.press('Enter');
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(0);
  await expect(backToTop).toHaveCount(0);
  await expect(progress).toHaveAttribute('aria-valuenow', '0');

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(progress).toHaveAttribute('aria-valuenow', '100');
});

test('reading controls are limited to article detail pages', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('progressbar', { name: 'Article reading progress' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Back to top' })).toHaveCount(0);

  await page.goto('guides/');
  await expect(page.getByRole('progressbar', { name: 'Article reading progress' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Back to top' })).toHaveCount(0);
});


test('desktop article navigation stays within a short viewport and follows the active heading', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto('about/repository-roadmap/');

  const sidebar = page.locator('.article-sidebar');
  const toc = sidebar.getByRole('navigation', { name: 'On this page' });
  const nextStep = sidebar.locator('.article-sidebar-next');

  await expect(sidebar).toBeVisible();
  await expect(toc).toBeVisible();
  await expect(nextStep).toBeVisible();

  const initialMetrics = await toc.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
    overflowY: getComputedStyle(element).overflowY
  }));
  expect(initialMetrics.overflowY).toBe('auto');
  expect(initialMetrics.scrollHeight).toBeGreaterThan(initialMetrics.clientHeight);

  const viewportHeight = await page.evaluate(() => window.innerHeight);
  const nextStepBounds = await nextStep.boundingBox();
  expect(nextStepBounds).not.toBeNull();
  expect(nextStepBounds!.y).toBeGreaterThanOrEqual(0);
  expect(nextStepBounds!.y + nextStepBounds!.height).toBeLessThanOrEqual(viewportHeight);

  const pageScrollBeforeTocScroll = await page.evaluate(() => window.scrollY);
  await toc.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await expect.poll(() => toc.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(pageScrollBeforeTocScroll);

  const activeLink = toc.getByRole('link').nth(8);
  const target = await activeLink.getAttribute('href');
  expect(target).toMatch(/^#/);
  await page.locator(target!).evaluate((element) => {
    const headingTop = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: headingTop - window.innerHeight * 0.18, behavior: 'instant' });
  });
  await expect(activeLink).toHaveAttribute('aria-current', 'location');

  const activeLinkIsVisible = await activeLink.evaluate((element) => {
    const link = element.getBoundingClientRect();
    const container = element.closest('nav')!.getBoundingClientRect();
    return link.top >= container.top && link.bottom <= container.bottom;
  });
  expect(activeLinkIsVisible).toBe(true);
});

test('long mobile table of contents scrolls independently without taking over the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto('about/repository-roadmap/');

  const toc = page.locator('details.mobile-toc');
  await expect(toc).toBeVisible();
  await toc.locator('summary').click();

  const links = toc.getByRole('navigation', { name: 'On this page' });
  await expect(links).toBeVisible();
  const tocLinks = await links.getByRole('link').all();
  expect(tocLinks.length).toBeGreaterThan(0);
  for (const link of tocLinks) {
    const bounds = await link.boundingBox();
    expect(bounds?.height, 'mobile table-of-contents links should be at least 44px high').toBeGreaterThanOrEqual(44);
  }

  const metrics = await links.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
    overflowY: getComputedStyle(element).overflowY
  }));
  expect(metrics.overflowY).toBe('auto');
  expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight);

  const pageScrollBeforeTocScroll = await page.evaluate(() => window.scrollY);
  await links.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await expect.poll(() => links.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(pageScrollBeforeTocScroll);
});


test('wide Markdown tables are named keyboard-scrollable regions on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('guides/interface-design-and-data-visualization/');

  const tableRegion = page.getByRole('region', { name: 'Scrollable table: Need, Useful primitive, Verify before adopting' }).first();
  await expect(tableRegion).toBeVisible();

  const dimensions = await tableRegion.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
    overflowX: getComputedStyle(element).overflowX
  }));
  expect(dimensions.overflowX).toBe('auto');
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);

  await tableRegion.focus();
  await expect(tableRegion).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => tableRegion.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const pageWidth = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(pageWidth.document).toBeLessThanOrEqual(pageWidth.viewport);
});


test('documentation articles use a clean, readable print layout', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ media: 'print' });
  await page.goto('guides/interface-design-and-data-visualization/');

  const article = page.locator('.article-content');
  await expect(article).toBeVisible();
  await expect(page.locator('.site-header')).toBeHidden();
  await expect(page.locator('article > header')).toBeVisible();
  await expect(page.locator('footer')).toBeHidden();
  await expect(page.locator('.article-sidebar')).toBeHidden();
  await expect(page.locator('.article-reading-progress')).toBeHidden();
  await expect(page.locator('.article-back-to-top')).toBeHidden();

  const printMetrics = await page.evaluate(() => ({
    bodyBackground: getComputedStyle(document.body).backgroundColor,
    bodyColor: getComputedStyle(document.body).color,
    articleWidth: getComputedStyle(document.querySelector('.article-content')!).width,
    tableOverflow: getComputedStyle(document.querySelector('.table-scroll-region')!).overflowX
  }));
  expect(printMetrics.bodyBackground).toBe('rgb(255, 255, 255)');
  expect(printMetrics.bodyColor).toBe('rgb(17, 24, 39)');
  expect(Number.parseFloat(printMetrics.articleWidth)).toBeGreaterThan(0);
  expect(printMetrics.tableOverflow).toBe('visible');

  const table = article.locator('.table-scroll-region table').first();
  await expect(table).toBeVisible();
  expect(await table.evaluate((element) => getComputedStyle(element).minWidth)).toBe('0px');

  await page.goto('guides/interface-design-and-data-visualization/');
  const codeBlock = page.locator('.article-content pre').first();
  await expect(codeBlock).toBeVisible();
  const codeStyles = await codeBlock.evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    color: getComputedStyle(element).color,
    whiteSpace: getComputedStyle(element).whiteSpace,
    overflow: getComputedStyle(element).overflow
  }));
  expect(codeStyles.background).toBe('rgb(243, 244, 246)');
  expect(codeStyles.color).toBe('rgb(17, 24, 39)');
  expect(codeStyles.whiteSpace).toBe('pre-wrap');
  expect(codeStyles.overflow).toBe('visible');
});


test('article navigation stays secondary to the reading surface', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('about/repository-roadmap/');

  const sidebar = page.locator('.article-sidebar');
  const toc = sidebar.getByRole('navigation', { name: 'On this page' });
  const nextStep = sidebar.locator('.article-sidebar-next');

  await expect(toc).toBeVisible();
  await expect(nextStep).toBeVisible();

  const nextStepStyles = await nextStep.evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    color: getComputedStyle(element).color,
    border: getComputedStyle(element).borderTopWidth
  }));
  expect(nextStepStyles.background).not.toBe('rgb(15, 23, 42)');
  expect(nextStepStyles.border).not.toBe('0px');

  const related = page.getByRole('region', { name: 'Related reading' });
  if (await related.count()) {
    const relatedLinks = related.getByRole('link');
    await expect(relatedLinks.first()).toBeVisible();
    const linkStyles = await relatedLinks.first().evaluate((element) => ({
      border: getComputedStyle(element).borderTopWidth,
      background: getComputedStyle(element).backgroundColor
    }));
    expect(linkStyles.border).toBe('0px');
  }
});

test('code block wrapping and copying remain usable on narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('guides/interface-design-and-data-visualization/');

  const codeBlock = page.locator('.article-content pre.code-block').first();
  await expect(codeBlock).toBeVisible();

  const code = codeBlock.locator('code');
  const initial = await codeBlock.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
    overflowX: getComputedStyle(element).overflowX
  }));
  expect(initial.overflowX).toBe('auto');
  expect(initial.scrollWidth).toBeGreaterThan(initial.clientWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth)
  );
  expect(await page.evaluate(() => window.scrollX)).toBe(0);

  const wrap = codeBlock.getByRole('button', { name: 'Wrap code lines' });
  await wrap.click();
  await expect(wrap).toHaveAttribute('aria-pressed', 'true');
  await expect(wrap).toHaveAccessibleName('Wrap code lines');
  await expect.poll(() => codeBlock.evaluate((element) => getComputedStyle(element).whiteSpace)).toBe('pre-wrap');
  await expect.poll(() => codeBlock.evaluate((element) => getComputedStyle(element).overflowX)).toBe('hidden');
  const wrappedPageMetrics = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
    scrollX: window.scrollX
  }));
  expect(wrappedPageMetrics.document).toBeLessThanOrEqual(wrappedPageMetrics.client);
  expect(wrappedPageMetrics.scrollX).toBe(0);

  await wrap.click();
  await expect(wrap).toHaveAttribute('aria-pressed', 'false');
  await expect.poll(() => codeBlock.evaluate((element) => getComputedStyle(element).overflowX)).toBe('auto');

  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (value: string) => {
          (window as typeof window & { __forgekitCopiedText?: string }).__forgekitCopiedText = value;
        }
      }
    });
  });
  const expectedCode = await code.textContent();
  const copy = codeBlock.getByRole('button', { name: 'Copy code block' });
  await copy.click();
  await expect(codeBlock.locator('.code-copy-button')).toHaveAccessibleName('Code copied');
  const copiedCode = await page.evaluate(
    () => (window as typeof window & { __forgekitCopiedText?: string }).__forgekitCopiedText
  );
  expect(copiedCode).toBe(expectedCode);
});

test('documentation tables stay inside the viewport and align row content from the top', async ({ page }) => {
  await page.goto('guides/ai-agent-compatibility/');

  const widths = [320, 360, 390, 480, 768, 980, 1024, 1440];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator('.article-content .table-scroll-region').first()).toBeVisible();

    const measurements = await page.evaluate(() => {
      const viewport = window.innerWidth;
      const documentWidth = document.documentElement.scrollWidth;
      const bodyWidth = document.body.scrollWidth;
      const regions = Array.from(document.querySelectorAll<HTMLElement>('.article-content .table-scroll-region'));
      return {
        viewport,
        clientWidth: document.documentElement.clientWidth,
        documentWidth,
        bodyWidth,
        scrollX: window.scrollX,
        regions: regions.map((region) => {
          const bounds = region.getBoundingClientRect();
          return {
            clientWidth: region.clientWidth,
            scrollWidth: region.scrollWidth,
            left: bounds.left,
            right: bounds.right
          };
        }),
        cellVerticalAlign: getComputedStyle(document.querySelector('.article-content table td')!).verticalAlign
      };
    });

    expect(measurements.documentWidth, 'document overflow beyond the usable viewport at ' + width + 'px').toBeLessThanOrEqual(measurements.clientWidth);
    expect(measurements.bodyWidth, 'body overflow beyond the usable viewport at ' + width + 'px').toBeLessThanOrEqual(measurements.clientWidth);
    expect(measurements.scrollX, 'unexpected page-level horizontal scroll at ' + width + 'px').toBe(0);
    expect(measurements.regions.length, 'expected at least one responsive table region at ' + width + 'px').toBeGreaterThanOrEqual(1);
    for (const region of measurements.regions) {
      expect(region.left, 'table region starts outside viewport at ' + width + 'px').toBeGreaterThanOrEqual(-1);
      expect(region.right, 'table region ends outside viewport at ' + width + 'px').toBeLessThanOrEqual(width + 1);
      expect(region.clientWidth, 'table region has no usable width at ' + width + 'px').toBeGreaterThan(0);
    }
    expect(measurements.cellVerticalAlign).toBe('top');
  }
});

test('code toolbars, diagrams and prose do not widen documentation pages', async ({ page }) => {
  const widths = [320, 360, 390, 480, 768, 980, 1024, 1440];
  for (const route of [
    'guides/interface-design-and-data-visualization/',
    'templates/agent-instructions/'
  ]) {
    await page.goto(route);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });

      const pageMetrics = await page.evaluate(() => ({
        viewport: window.innerWidth,
        client: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
        scrollX: window.scrollX
      }));
      expect(pageMetrics.document, route + ' document overflow at ' + width + 'px').toBeLessThanOrEqual(pageMetrics.client);
      expect(pageMetrics.body, route + ' body overflow at ' + width + 'px').toBeLessThanOrEqual(pageMetrics.client);
      expect(pageMetrics.scrollX, route + ' horizontal page scroll at ' + width + 'px').toBe(0);

      const blocks = page.locator('.article-content pre.code-block');
      if (await blocks.count()) {
        const first = blocks.first();
        await expect(first).toBeVisible();
        const metrics = await first.evaluate((block) => {
          const bounds = block.getBoundingClientRect();
          const toolbar = block.querySelector<HTMLElement>('.code-toolbar-actions');
          const label = block.querySelector<HTMLElement>('.code-language-label');
          const toolbarBounds = toolbar?.getBoundingClientRect();
          const labelBounds = label?.getBoundingClientRect();
          return {
            blockLeft: bounds.left,
            blockRight: bounds.right,
            toolbarLeft: toolbarBounds?.left ?? null,
            toolbarRight: toolbarBounds?.right ?? null,
            labelLeft: labelBounds?.left ?? null,
            labelRight: labelBounds?.right ?? null
          };
        });
        expect(metrics.blockLeft).toBeGreaterThanOrEqual(-1);
        expect(metrics.blockRight).toBeLessThanOrEqual(width + 1);
        expect(metrics.toolbarLeft).not.toBeNull();
        expect(metrics.toolbarRight).toBeLessThanOrEqual(metrics.blockRight + 1);
        expect(metrics.labelLeft).not.toBeNull();
        expect(metrics.labelRight).toBeLessThanOrEqual(metrics.blockRight + 1);
        expect(metrics.labelRight).toBeLessThanOrEqual(metrics.toolbarLeft + 2);
      }
    }
  }
});

test('mobile table regions can scroll independently without widening the page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('guides/ai-agent-compatibility/');

  const region = page.locator('.article-content .table-scroll-region').first();
  const dimensions = await region.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
    overflowX: getComputedStyle(element).overflowX
  }));
  expect(dimensions.overflowX).toBe('auto');
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);

  await region.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  const pageWidth = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
    scrollX: window.scrollX
  }));
  expect(pageWidth.document).toBeLessThanOrEqual(pageWidth.client);
  expect(pageWidth.scrollX).toBe(0);
});


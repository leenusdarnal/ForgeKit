import { expect, test } from '@playwright/test';

test('article typography follows a readable hierarchy and spacing rhythm', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('guides/interface-design-and-data-visualization/');

  const article = page.locator('.article-content');
  await expect(article).toBeVisible();
  const metrics = await article.evaluate((element) => {
    const heading = element.querySelector('h2');
    const paragraph = element.querySelector('p');
    const headingStyle = heading ? getComputedStyle(heading) : null;
    const paragraphStyle = paragraph ? getComputedStyle(paragraph) : null;
    return {
      fontSize: Number.parseFloat(getComputedStyle(element).fontSize),
      lineHeight: Number.parseFloat(getComputedStyle(element).lineHeight),
      headingSize: headingStyle ? Number.parseFloat(headingStyle.fontSize) : 0,
      headingMarginTop: headingStyle ? Number.parseFloat(headingStyle.marginTop) : 0,
      paragraphLineHeight: paragraphStyle ? Number.parseFloat(paragraphStyle.lineHeight) : 0
    };
  });

  expect(metrics.fontSize).toBeGreaterThanOrEqual(16);
  expect(metrics.lineHeight / metrics.fontSize).toBeGreaterThanOrEqual(1.5);
  expect(metrics.headingSize).toBeGreaterThan(metrics.fontSize);
  expect(metrics.headingMarginTop).toBeGreaterThan(0);
  expect(metrics.paragraphLineHeight / metrics.fontSize).toBeGreaterThanOrEqual(1.5);
});

test('long headings wrap without causing page-level horizontal overflow', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('about/repository-audit/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `unexpected horizontal overflow at ${width}px`).toBe(false);
    await expect(page.locator('main h1')).toBeVisible();
  }
});

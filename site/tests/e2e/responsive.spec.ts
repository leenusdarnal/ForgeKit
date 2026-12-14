import { expect, test } from '@playwright/test';

const viewportWidths = [320, 360, 390, 768, 1024, 1440];
const representativeRoutes = [
  '/',
  'guides/',
  'guides/quality-gates/'
];

for (const route of representativeRoutes) {
  test(`responsive layout stays within the viewport on ${route}`, async ({ page }) => {
    for (const width of viewportWidths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);

      const layout = await page.evaluate(() => {
        const main = document.querySelector('main');
        const bounds = main?.getBoundingClientRect();

        return {
          viewportWidth: window.innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          mainLeft: bounds?.left ?? null,
          mainRight: bounds?.right ?? null
        };
      });

      expect(layout.documentWidth, `document overflow at ${width}px on ${route}`).toBeLessThanOrEqual(width);
      expect(layout.bodyWidth, `body overflow at ${width}px on ${route}`).toBeLessThanOrEqual(width);
      expect(layout.mainLeft, `main starts outside viewport at ${width}px on ${route}`).toBeGreaterThanOrEqual(0);
      expect(layout.mainRight, `main ends outside viewport at ${width}px on ${route}`).toBeLessThanOrEqual(width);
    }
  });
}

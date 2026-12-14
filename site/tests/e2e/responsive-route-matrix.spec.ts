import { expect, test } from '@playwright/test';

test('every published documentation route stays within desktop, mobile and narrow viewports', async ({ page, request }) => {
  test.setTimeout(180_000);
  const sitemap = await request.get('sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  const routes = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((match) => new URL(match[1]).pathname)
    .map((pathname) => pathname.replace(/^\/ForgeKit\//, '').replace(/\/$/, '') || '/')
    .filter((route) => !route.endsWith('.xml'));

  expect(routes.length).toBeGreaterThanOrEqual(40);
  const viewports = [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
    { width: 320, height: 844 }
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    for (const route of routes) {
      await page.goto(route === '/' ? '/' : route + '/', { waitUntil: 'domcontentloaded' });
      const metrics = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        pageTitle: document.querySelector('main > article > header > h1, main > header h1, main > h1') !== null
      }));
      expect(
        metrics.document,
        `document overflow on "${route}" at ${viewport.width}px`
      ).toBeLessThanOrEqual(metrics.viewport);
      expect(
        metrics.pageTitle,
        `expected a primary page title on "${route}" at ${viewport.width}px`
      ).toBe(true);
    }
  }
});

test('mobile navigation remains within the viewport on representative route types', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  for (const route of ['/', 'guides/', 'skills/', 'templates/', 'about/repository-audit/']) {
    await page.goto(route);
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    const drawer = page.getByRole('dialog', { name: 'Explore ForgeKit' });
    await expect(drawer).toBeVisible();
    const bounds = await drawer.boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(320);
    await page.keyboard.press('Escape');
    await expect(drawer).toHaveCount(0);
  }
});

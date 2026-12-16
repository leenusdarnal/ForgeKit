import { expect, test } from '@playwright/test';

test('all public section and detail route types expose the shared large social preview image', async ({ page, request }) => {
  const routes = [
    '/',
    'get-started/',
    'guides/',
    'guides/product-charter/',
    'skills/',
    'skills/research-and-documentation/',
    'templates/',
    'templates/project-brief/',
    'examples/',
    'examples/end-to-end-project-lifecycle/',
    'about/',
    'about/repository-roadmap/'
  ];

  for (const route of routes) {
    await page.goto(route);
    const imageUrl = 'https://leenusdarnal.github.io/ForgeKit/og-default.png';
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', imageUrl);
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /ForgeKit/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', imageUrl);
  }

  const response = await request.get('og-default.png');
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('image/png');
  const bytes = await response.body();
  expect(bytes.toString('hex', 0, 8)).toBe('89504e470d0a1a0a');
  expect(bytes.readUInt32BE(16)).toBe(1200);
  expect(bytes.readUInt32BE(20)).toBe(630);
});

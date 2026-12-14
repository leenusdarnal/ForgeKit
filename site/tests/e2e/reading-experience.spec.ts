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

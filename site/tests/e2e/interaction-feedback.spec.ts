import { expect, test } from '@playwright/test';

test('interactive controls retain visible keyboard focus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const trigger = page.locator('.search-trigger');
  await trigger.focus();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveCSS('outline-style', 'solid');
});

test('reduced motion removes non-essential entrance and scroll motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('guides/interface-design-and-data-visualization/');
  const metrics = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const animated = document.querySelector('.motion-enter, .article-back-to-top');
    return {
      scrollBehavior: root.scrollBehavior,
      animationDuration: animated ? getComputedStyle(animated).animationDuration : '0s'
    };
  });
  expect(metrics.scrollBehavior).toBe('auto');
  expect(metrics.animationDuration).toMatch(/0s|0\.01ms/);
});

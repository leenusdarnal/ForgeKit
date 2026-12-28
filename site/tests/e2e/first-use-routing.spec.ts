import { expect, test } from '@playwright/test';

test('get-started routes new projects, existing projects, bug fixes and UI changes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('get-started/');

  const section = page.getByRole('region', { name: 'Start with the work in front of you.' });
  await expect(section).toBeVisible();

  const paths = [
    { name: /Start a new project/, href: /\/ForgeKit\/guides\/first-project-workflow\/$/ },
    { name: /Improve an existing project/, href: /\/ForgeKit\/guides\/first-project-workflow\/#choose-the-smallest-reading-set$/ },
    { name: /Fix a bug/, href: /\/ForgeKit\/skills\/debug-and-verify\/$/ },
    { name: /Change a user interface/, href: /\/ForgeKit\/guides\/agent-design-guide\/$/ }
  ];

  for (const path of paths) {
    await expect(section.getByRole('link', { name: path.name })).toHaveAttribute('href', path.href);
  }

  await section.getByRole('link', { name: /Fix a bug/ }).click();
  await expect(page).toHaveURL(/\/ForgeKit\/skills\/debug-and-verify\/$/);
  await expect(page.getByRole('heading', { name: 'Debug and Verify' })).toBeVisible();
});

import { expect, test } from '@playwright/test';

test('engineering workbench generates usable project artifacts', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('visuals/');

  await expect(page.getByRole('heading', { name: 'Engineering Workbench' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Workbench tools' }).getByRole('link')).toHaveCount(6);

  await page.getByLabel('Project name').fill('Field Notes');
  await page.getByLabel('Problem to solve').fill('Teams lose project context.');
  await page.getByLabel('Intended users').fill('Small engineering teams.');
  await page.getByLabel('Desired outcome').fill('Create a reusable project brief.');
  await page.getByLabel('Constraints').fill('No paid services.');
  await expect(page.locator('#project-brief .workbench-output pre')).toContainText('Field Notes');
  await expect(page.locator('#project-brief .workbench-output pre')).toContainText('Teams lose project context.');

  await page.getByLabel('Requirements, one per line').fill('Users can create a project brief\nUsers can export a brief as Markdown');
  const requirements = page.locator('#requirements .workbench-output pre');
  await expect(requirements).toContainText('REQ-01');
  await expect(requirements).toContainText('AC-02');

  await page.getByLabel('Components, one per line (up to 8)').fill('Web client\nAPI service\nDatabase');
  const architecture = page.locator('#architecture svg');
  await expect(architecture).toBeVisible();
  await expect(architecture).toContainText('Web client');
  await expect(architecture).toContainText('API service');
  await expect(page.locator('#architecture button', { hasText: 'Download SVG' })).toBeEnabled();

  const tasks = page.getByLabel('Task definitions');
  await tasks.fill('TASK-03 | Verify | TASK-02\nTASK-01 | Define scope\nTASK-02 | Build | TASK-01');
  const ordered = page.locator('#implementation-plan .plan-order');
  await expect(ordered.locator('li')).toHaveCount(3);
  await expect(ordered.locator('li').nth(0)).toContainText('TASK-01');
  await expect(ordered.locator('li').nth(1)).toContainText('TASK-02');
  await expect(ordered.locator('li').nth(2)).toContainText('TASK-03');

  await tasks.fill('TASK-01 | A | TASK-02\nTASK-02 | B | TASK-01');
  await expect(page.getByRole('alert')).toContainText('Dependency cycle detected');
  await expect(page.locator('#implementation-plan button', { hasText: 'Copy plan' })).toBeDisabled();

  await page.getByLabel('Task definitions').fill('TASK-01 | Define scope\nTASK-02 | Build | TASK-01');
  await expect(page.locator('#agent-task .workbench-output pre')).toContainText('Field Notes');
  await expect(page.locator('#agent-task .workbench-output pre')).toContainText('TASK-01');

  await page.getByLabel('Scope and non-goals are agreed').check();
  await page.getByLabel('Automated tests pass').check();
  await expect(page.locator('.gate-summary')).toContainText('2 of 8');
  await expect(page.locator('#release-readiness .workbench-output pre')).toContainText('[x] Scope and non-goals are agreed');
  await expect(page.locator('#release-readiness .workbench-output pre')).toContainText('[ ] Security and privacy have been reviewed');

  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const dimensions = await page.evaluate(() => ({
      viewport: innerWidth,
      document: document.documentElement.scrollWidth
    }));
    expect(dimensions.document, 'document overflow at ' + width + 'px').toBeLessThanOrEqual(dimensions.viewport);
  }
});

test('architecture SVG escapes user-provided markup and stays within the node limit', async ({ page }) => {
  await page.goto('visuals/#architecture');
  await page.getByLabel('Components, one per line (up to 8)').fill('<script>alert(1)</script>\nAPI\nDatabase\nCache\nQueue\nWorker\nStorage\nLogs\nExtra node');
  const svg = page.locator('#architecture svg');
  await expect(svg).toBeVisible();
  await expect(svg.locator('title')).toHaveText('Editable project architecture flow');
  await expect(svg.locator('script')).toHaveCount(0);
  await expect(svg.locator('rect')).toHaveCount(8);
  await expect(svg).toContainText('<script>alert(1)</script>');
});

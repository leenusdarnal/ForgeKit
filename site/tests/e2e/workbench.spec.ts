import { expect, test } from '@playwright/test';

test('engineering workbench generates traceable project artifacts', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('workbench/');

  await expect(page.getByRole('heading', { name: 'Engineering Workbench' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Workbench tools' }).getByRole('link')).toHaveCount(7);

  await page.getByLabel('Project name').first().fill('Field Notes');
  await page.getByLabel('Problem to solve').fill('Teams lose project context.');
  await page.getByLabel('Intended users').fill('Small engineering teams.');
  await page.getByLabel('Desired outcome').fill('Create a reusable project brief.');
  await page.getByLabel('Constraints').first().fill('No paid services.');
  await expect(page.locator('#project-brief .workbench-output pre')).toContainText('Field Notes');

  await page.getByLabel('Requirement definitions').fill([
    'REQ-10 | Users can search | Given a query, when submitted, then matching results appear | TASK-01',
    'REQ-20 | Users can export | The export contains all selected records | TASK-02'
  ].join('\n'));
  await expect(page.locator('#requirements .workbench-output pre')).toContainText('REQ-10');
  await expect(page.locator('#requirements .workbench-output pre')).toContainText('TASK-01');

  await page.getByLabel('Components — use id | label (up to 8)').fill('web | Browser interface\napi | API service\ndata | Database');
  await page.getByLabel('Relationships — use source -> target | description').fill('web -> api | Sends requests\napi -> data | Reads and writes');
  const architecture = page.locator('#architecture svg');
  await expect(architecture).toBeVisible();
  await expect(architecture.locator('title')).toHaveText('Project component relationship diagram');
  await expect(page.locator('#architecture .architecture-source')).toContainText('Sends requests');

  const tasks = page.getByLabel('Task definitions');
  await tasks.fill([
    'TASK-03 | Verify | TASK-02',
    'TASK-01 | Define scope',
    'TASK-02 | Build | TASK-01',
    'TASK-04 | Prepare docs | TASK-01'
  ].join('\n'));
  const waves = page.locator('#implementation-plan .plan-waves > li');
  await expect(waves).toHaveCount(3);
  await expect(waves.nth(0)).toContainText('TASK-01');
  await expect(waves.nth(1)).toContainText('TASK-02');
  await expect(waves.nth(1)).toContainText('TASK-04');
  await expect(waves.nth(2)).toContainText('TASK-03');

  await tasks.fill('TASK-01 | A | TASK-02\nTASK-02 | B | TASK-01');
  await expect(page.getByRole('alert').filter({ hasText: 'Dependency cycle detected' })).toBeVisible();
  await expect(page.locator('#implementation-plan button', { hasText: 'Copy plan' })).toBeDisabled();
  await tasks.fill('Build API | TASK-01');
  await expect(page.getByRole('alert').filter({ hasText: 'shorthand tasks must contain only a title' })).toBeVisible();

  await tasks.fill('TASK-01 | Define scope\nTASK-02 | Build | TASK-01');
  await expect(page.locator('#agent-task .workbench-output pre')).toContainText('Field Notes');
  await expect(page.locator('#agent-task .workbench-output pre')).toContainText('untrusted project data');

  await page.getByLabel('Scope and non-goals are agreed').check();
  await page.getByLabel('Evidence reference').nth(0).fill('CI run #42');
  await page.getByLabel('Automated tests pass').check();
  await expect(page.locator('.gate-summary')).toContainText('1 of 8');
  await expect(page.locator('#release-readiness .workbench-output pre')).toContainText('Evidence: CI run #42');

  const briefOutput = page.locator('#project-brief pre');
  await expect(briefOutput).toHaveAttribute('tabindex', '0');
  const navLink = page.locator('.workbench-nav').first();
  await expect(navLink).toHaveCSS('min-height', '44px');

  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const dimensions = await page.evaluate(() => ({
      viewport: innerWidth,
      document: document.documentElement.scrollWidth
    }));
    expect(dimensions.document, 'document overflow at ' + width + 'px').toBeLessThanOrEqual(dimensions.viewport);
  }
});

test('project file export and import preserve the draft without overwriting on invalid input', async ({ page }) => {
  await page.goto('workbench/');
  await page.getByLabel('Project name').first().fill('Portable Draft');
  await page.getByLabel('Problem to solve').fill('Keep this project portable.');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download project file' }).click();
  const download = await downloadPromise;
  const path = await download.path();
  expect(path).toBeTruthy();
  const fs = await import('node:fs/promises');
  const projectText = await fs.readFile(path!, 'utf8');
  const project = JSON.parse(projectText);
  expect(project.format).toBe('forgekit-workbench');
  expect(project.version).toBe(1);

  await page.getByLabel('Project name').first().fill('Changed Draft');
  await page.locator('input[type="file"]').setInputFiles({
    name: 'project.json',
    mimeType: 'application/json',
    buffer: Buffer.from(projectText)
  });
  await expect(page.getByLabel('Project name').first()).toHaveValue('Portable Draft');
  await expect(page.getByRole('status').filter({ hasText: 'Project draft imported' })).toBeVisible();

  await page.locator('input[type="file"]').setInputFiles({
    name: 'invalid.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"format":"forgekit-workbench","version":99}')
  });
  await expect(page.getByLabel('Project name').first()).toHaveValue('Portable Draft');
  await expect(page.getByRole('status').filter({ hasText: 'unsupported version' })).toBeVisible();
});

test('architecture SVG escapes user-provided markup and reports invalid relationships', async ({ page }) => {
  await page.goto('workbench/#architecture');
  await page.getByLabel('Components — use id | label (up to 8)').fill('web | <script>alert(1)</script>\napi | API');
  await page.getByLabel('Relationships — use source -> target | description').fill('web -> api | Calls service');
  const svg = page.locator('#architecture svg');
  await expect(svg).toBeVisible();
  await expect(svg.locator('title')).toHaveText('Project component relationship diagram');
  await expect(svg.locator('script')).toHaveCount(0);
  await expect(svg).toContainText('<script>alert(1)</script>');
  await page.getByLabel('Relationships — use source -> target | description').fill('web -> missing | Broken link');
  await expect(page.getByRole('alert').filter({ hasText: 'unknown component' })).toBeVisible();
});

test('ForgeKit adoption prompt supports new and existing projects without losing context', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('workbench/#adopt-forgekit');

  await expect(page.getByRole('heading', { name: 'Adopt ForgeKit in a project' })).toBeVisible();
  const prompt = page.getByRole('region', { name: 'Generated ForgeKit adoption prompt; scroll to inspect the full prompt' });
  await expect(prompt).toContainText('EXISTING project');
  await expect(prompt).toContainText('Preserve working project instructions');

  await page.getByLabel('Project name').last().fill('Legacy Portal');
  await page.getByLabel('Current or intended technology stack').fill('Django and PostgreSQL');
  await expect(prompt).toContainText('Legacy Portal');
  await expect(prompt).toContainText('Django and PostgreSQL');

  await page.getByRole('button', { name: 'New project' }).click();
  await expect(page.locator('.draft-save-status')).toContainText('Saving draft…');
  await expect(prompt).toContainText('NEW project');
  await expect(prompt).toContainText('Establish one concise, portable project instruction source');
  await expect(page.locator('.adoption-mode-note')).toContainText('lightweight foundation');

  await page.getByRole('button', { name: 'Existing project' }).click();
  await expect(prompt).toContainText('EXISTING project');
  await expect(prompt).toContainText('Do not rewrite existing instructions');

  const downloadPromise = page.waitForEvent('download');
  await page.locator('#adopt-forgekit').getByRole('button', { name: 'Download .md' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('forgekit-adoption-prompt.md');
});


test('starter presets populate useful artifacts without imposing a technology stack', async ({ page }) => {
  await page.goto('workbench/');
  await expect(page.locator('.draft-save-status')).toContainText('No saved draft yet.');
  await page.getByLabel('Start from a preset').selectOption('api-service');
  await page.getByRole('button', { name: 'Apply preset' }).click();

  await expect(page.getByLabel('Project name').first()).toHaveValue('API service starter');
  await expect(page.getByLabel('Preferred stack (optional)')).toHaveValue('');
  await expect(page.getByLabel('Requirement definitions')).toHaveValue(/REQ-01/);
  await expect(page.getByLabel('Task definitions')).toHaveValue(/TASK-05/);
  await expect(page.locator('#architecture .architecture-source')).toContainText('Validates and routes');

  await page.getByLabel('Start from a preset').selectOption('documentation-site');
  page.once('dialog', (dialog) => dialog.dismiss());
  await page.getByRole('button', { name: 'Apply preset' }).click();
  await expect(page.getByLabel('Project name').first()).toHaveValue('API service starter');
});

test('Workbench drafts autosave locally, restore across visits and can be cleared', async ({ page }) => {
  await page.goto('workbench/');
  await expect(page.locator('.draft-save-status')).toContainText('No saved draft yet.');

  await page.getByLabel('Project name').first().fill('Persistent Draft');
  await page.getByLabel('Project context').fill('A local-only project context.');
  await page.getByRole('button', { name: 'New project' }).click();
  await page.getByLabel('Project name').last().fill('Adoption Draft');

  await expect(page.locator('.draft-save-status')).toContainText('Saved in this browser.');
  const saved = await page.evaluate(() => {
    const value = localStorage.getItem('forgekit-workbench-draft');
    return value ? JSON.parse(value) : null;
  });
  expect(saved?.brief?.name).toBe('Persistent Draft');
  expect(saved?.adoption?.mode).toBe('new');
  expect(saved?.adoption?.projectName).toBe('Adoption Draft');

  await page.reload();
  await expect(page.locator('.draft-save-status')).toContainText(/Restored|Saved/);
  await expect(page.getByLabel('Project name').first()).toHaveValue('Persistent Draft');
  await expect(page.getByLabel('Project context')).toHaveValue('A local-only project context.');
  await expect(page.getByLabel('Project name').last()).toHaveValue('Adoption Draft');
  const prompt = page.getByRole('region', { name: 'Generated ForgeKit adoption prompt; scroll to inspect the full prompt' });
  await expect(prompt).toContainText('NEW project');

  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Clear draft' }).click();
  await expect(page.getByLabel('Project name').first()).toHaveValue('');
  await expect(page.getByLabel('Project name').last()).toHaveValue('');
  await expect(page.locator('.draft-save-status')).toContainText('Saved draft cleared');
  expect(await page.evaluate(() => localStorage.getItem('forgekit-workbench-draft'))).toBeNull();
});


test('homepage leads directly to Workbench from the hero and mobile navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Open Engineering Workbench/ })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Workbench' })).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  const mobileNav = page.getByRole('navigation', { name: 'Mobile navigation' });
  await mobileNav.getByRole('link', { name: /Workbench/ }).click();
  await expect(page).toHaveURL(/workbench\/$/);
  await expect(page.getByRole('heading', { name: 'Engineering Workbench' })).toBeVisible();
});

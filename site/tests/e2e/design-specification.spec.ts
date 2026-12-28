import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('agent and human design guides are separately discoverable and share one standard', async ({ page }) => {
  await page.goto('guides/ai-agent-guide/');

  const aiGuide = page.getByRole('article');
  const agentGuideLink = aiGuide.getByRole('link', { name: 'Agent Design Guide' }).first();
  await expect(agentGuideLink).toHaveAttribute('href', '/ForgeKit/guides/agent-design-guide/');
  await agentGuideLink.click();

  const agentGuide = page.getByRole('article');
  await expect(page.locator('main h1')).toHaveText('Agent design guide');
  await expect(agentGuide.getByRole('heading', { name: 'Workflow' })).toBeVisible();
  await expect(agentGuide.getByRole('link', { name: 'Project Design Specification Standard' }).first()).toHaveAttribute(
    'href',
    '/ForgeKit/guides/design-specification-standard/'
  );
  await expect(agentGuide.getByRole('link', { name: 'Optional DESIGN.md template' })).toHaveAttribute(
    'href',
    '/ForgeKit/templates/design-specification/'
  );

  await page.goto('guides/');
  const guideCollectionLink = page.getByRole('link', { name: 'Working with a project design specification' });
  await expect(guideCollectionLink).toHaveAttribute('href', '/ForgeKit/guides/design-specification-guide/');
  await guideCollectionLink.click();

  const humanGuide = page.getByRole('article');
  await expect(page.locator('main h1')).toHaveText('Working with a project design specification');
  await expect(humanGuide.getByRole('heading', { name: 'When it helps — and when it does not' })).toBeVisible();
  await expect(humanGuide.getByRole('heading', { name: 'Review and approve decisions' })).toBeVisible();
  await expect(humanGuide.getByRole('link', { name: 'Project Design Specification Standard' }).first()).toHaveAttribute(
    'href',
    '/ForgeKit/guides/design-specification-standard/'
  );
  await expect(humanGuide.getByRole('link', { name: 'optional DESIGN.md template' })).toHaveAttribute(
    'href',
    '/ForgeKit/templates/design-specification/'
  );
  await expect(humanGuide.getByRole('link', { name: 'design specification workflow exercises' })).toHaveAttribute(
    'href',
    '/ForgeKit/examples/design-specification-workflow-exercises/'
  );
});

test('the optional design template captures typography and surface decisions without duplicating the Design Playbook', async ({ page }) => {
  await page.goto('templates/design-specification/');

  const template = page.getByRole('article');
  await expect(template.getByRole('heading', { name: 'Typography roles' })).toBeVisible();
  const typographyMap = template.getByRole('table').filter({ hasText: 'Typeface token or family; fallback / licence source' });
  await expect(typographyMap).toBeVisible();
  await expect(typographyMap.getByRole('columnheader', { name: 'Size / weight' })).toBeVisible();
  await expect(typographyMap.getByRole('columnheader', { name: 'Line height / letter spacing' })).toBeVisible();

  await expect(template.getByRole('heading', { name: 'Surface and elevation relationships' })).toBeVisible();
  const surfaceMap = template.getByRole('table').filter({ hasText: 'Semantic token reference(s)' });
  await expect(surfaceMap).toBeVisible();
  await expect(surfaceMap.getByRole('columnheader', { name: 'Separation treatment' })).toBeVisible();
  await expect(template).toContainText('do not repeat their raw values');
  await expect(template).toContainText("This table records the product's chosen relationships, not a second set of design rules.");

  const playbookLink = template.getByRole('link', { name: 'ForgeKit Design Playbook' }).first();
  await expect(playbookLink).toHaveAttribute('href', '/ForgeKit/guides/design-system-guide/');
});

test('design specification standard and worked exercises expose their scope and evidence limits', async ({ page }) => {
  await page.goto('guides/design-specification-standard/');

  const standard = page.getByRole('article');
  await expect(standard).toBeVisible();
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(standard.getByRole('heading', { name: 'Evidence and confidence' })).toBeVisible();
  await expect(standard.getByRole('heading', { name: 'Minimum completeness test' })).toBeVisible();
  for (const label of ['Observed', 'Verified', 'Inferred', 'Assumed', 'Unknown']) {
    await expect(standard).toContainText(label);
  }

  await page.goto('examples/design-specification-workflow-exercises/');
  const exercises = page.getByRole('article');
  await expect(exercises.getByRole('heading', { name: /Operational dashboard/ })).toBeVisible();
  await expect(exercises.getByRole('heading', { name: /Documentation website/ })).toBeVisible();
  await expect(exercises.getByRole('heading', { name: /Small utility application/ })).toBeVisible();
  await expect(exercises).toContainText(/model-assisted desk exercises/i);
  await expect(exercises).toContainText('not independent-agent runs');
  await expect(exercises).toContainText('Phase 4 implementation/browser verification');
  await expect(exercises.getByRole('heading', { name: /Component behavior and state contracts/ })).toBeVisible();
  for (const example of ['Retry action in the operational dashboard', 'Copy-code control on the documentation website', 'CSV input and parse preview in the utility']) {
    await expect(exercises.getByRole('heading', { name: new RegExp(example) })).toBeVisible();
  }
  await expect(exercises).toContainText('Do not announce success before the clipboard operation resolves.');
  await expect(exercises).toContainText('stale parse results cannot overwrite the latest preview');
});

test('design guidance pages remain readable without page-level overflow from 320 to 1440 pixels', async ({ page }) => {
  const routes = [
    'guides/agent-design-guide/',
    'guides/design-specification-guide/',
    'guides/design-specification-standard/',
    'templates/design-specification/',
    'examples/design-specification-workflow-exercises/'
  ];

  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });

    for (const route of routes) {
      await page.goto(route);
      await expect(page.getByRole('article')).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        `${route} overflows at ${width}px`
      ).toBe(true);
    }
  }
});

test('published design guidance has no serious or critical automated accessibility violations', async ({ page }) => {
  const routes = [
    'guides/agent-design-guide/',
    'guides/design-specification-guide/',
    'guides/design-specification-standard/',
    'templates/design-specification/',
    'examples/design-specification-workflow-exercises/'
  ];

  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious'
    );
    expect(serious, `${route}: ${serious.map((item) => item.id + ': ' + item.help).join('\n')}`).toEqual([]);
  }
});

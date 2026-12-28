import { expect, test } from '@playwright/test';
import { contentCatalog } from '../../src/lib/content/catalog';

test('home page explains the starting tasks and project journey', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'What are you trying to do?' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'From first question to long-term quality.' })).toBeVisible();

  const taskPaths = page.getByRole('list', { name: 'What are you trying to do?' });
  await expect(taskPaths.getByRole('listitem')).toHaveCount(3);
  await expect(taskPaths.getByRole('heading', { level: 3 })).toHaveCount(3);
  const journey = page.locator('main ol');
  await expect(journey.getByRole('heading', { level: 3 })).toHaveCount(5);
  const collections = page.getByRole('list', { name: 'Documentation collections' });
  await expect(collections.getByRole('listitem')).toHaveCount(4);
  await expect(collections.getByRole('heading', { level: 3 })).toHaveCount(4);
  await expect(page.getByRole('link', { name: /Start a project/ }).first()).toHaveAttribute(
    'href',
    '/ForgeKit/workbench/#project-brief'
  );
  await expect(page.getByRole('link', { name: 'Read the interface design guide' })).toHaveAttribute(
    'href',
    '/ForgeKit/guides/interface-design-and-data-visualization/'
  );
});

test('getting-started choices are semantic, base-path-aware links and workflow steps remain ordered', async ({ page }) => {
  await page.goto('get-started/');

  const choices = page.getByRole('list', { name: 'Pick the path that fits.' });
  await expect(choices.getByRole('listitem')).toHaveCount(4);
  await expect(choices.getByRole('heading', { level: 3 })).toHaveCount(4);
  await expect(choices.getByRole('link', { name: /Start a new project/ })).toHaveAttribute(
    'href',
    '/ForgeKit/guides/first-project-workflow/'
  );
  await expect(choices.getByRole('link', { name: /Change a user interface/ })).toHaveAttribute(
    'href',
    '/ForgeKit/guides/agent-design-guide/'
  );

  const workflow = page.locator('main > ol');
  await expect(workflow.getByRole('listitem')).toHaveCount(5);

  const localPaths = await page.locator('main a[href]').evaluateAll((links) =>
    links.map((link) => new URL((link as HTMLAnchorElement).href).pathname)
  );
  expect(localPaths.length).toBeGreaterThan(10);
  for (const path of localPaths) {
    expect(path, 'local navigation must retain the GitHub Pages base path').toMatch(/^\/ForgeKit(?:\/|$)/);
  }
});

test('mobile navigation opens, navigates and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();

  const drawer = page.getByRole('dialog', { name: 'Explore ForgeKit' });
  await expect(drawer).toBeVisible();
  await drawer.getByRole('link', { name: /Templates/ }).click();
  await expect(page).toHaveURL(/\/ForgeKit\/templates\/$/);
  await expect(page.getByRole('heading', { name: 'Templates' })).toBeVisible();
});

test('mobile navigation remains usable when reduced motion is requested', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByRole('dialog', { name: 'Explore ForgeKit' })).toBeVisible();
  await page.getByRole('dialog', { name: 'Explore ForgeKit' }).getByRole('button', { name: 'Close navigation menu' }).click();
  await expect(page.getByRole('dialog', { name: 'Explore ForgeKit' })).toHaveCount(0);
});

test('mobile navigation isolates the background and identifies the current section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('templates/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();

  const drawer = page.getByRole('dialog', { name: 'Explore ForgeKit' });
  await expect(drawer).toBeVisible();
  await expect(page.locator('header')).toHaveAttribute('inert', '');
  await expect(page.locator('#main-content')).toHaveAttribute('inert', '');
  await expect(page.locator('footer')).toHaveAttribute('inert', '');
  await expect(drawer.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: /Templates/ }))
    .toHaveAttribute('aria-current', 'page');

  await page.keyboard.press('Escape');
  await expect(drawer).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();
  await expect(page.locator('#main-content')).not.toHaveAttribute('inert', '');
});

test('collection search and project-stage filters refine the resource list', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('guides/');
  await expect(page.getByRole('heading', { name: 'Guides' })).toBeVisible();

  const stageGroup = page.getByRole('group', { name: 'Project stage' });
  await expect(stageGroup).toBeVisible();
  const stageTargetSizes = await stageGroup.getByRole('button').evaluateAll((buttons) =>
    buttons.map((button) => {
      const rect = button.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    })
  );
  expect(stageTargetSizes.length).toBeGreaterThan(1);
  expect(stageTargetSizes.every(({ width, height }) => width >= 44 && height >= 44)).toBe(true);

  await page.getByRole('button', { name: 'Understand', exact: true }).click();
  await expect(page.getByRole('link', { name: /ForgeKit Product Charter/ })).toBeVisible();
  const searchbox = page.getByRole('searchbox', { name: 'Search this collection' });
  await searchbox.fill('zzzz-never-match-this-resource');
  await expect(page.getByRole('link', { name: /Security and Software Supply-Chain Guide/ })).toHaveCount(0);
  await expect(page.getByText('No resources match “zzzz-never-match-this-resource”.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Clear all' })).toBeVisible();

  const clearSearch = page.getByRole('button', { name: 'Clear search' });
  const clearSearchBounds = await clearSearch.boundingBox();
  expect(clearSearchBounds?.height).toBeGreaterThanOrEqual(44);
  await clearSearch.click();
  await expect(searchbox).toHaveValue('');
  await expect(page.getByRole('link', { name: /ForgeKit Product Charter/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Clear all' })).toBeVisible();

  await searchbox.fill('zzzz-never-match-this-resource');
  await page.getByRole('button', { name: 'Clear all' }).click();
  await expect(searchbox).toHaveValue('');
  await expect(page.getByRole('button', { name: 'All', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('link', { name: /Security and Software Supply-Chain Guide/ })).toBeVisible();
});

test('collection resources can be sorted without losing the active project-stage filter', async ({ page }) => {
  await page.goto('guides/');

  const sort = page.getByRole('combobox', { name: 'Sort resources' });
  const resources = page.locator('main [data-resource-list] > li > a');
  await expect(sort).toHaveValue('recommended');
  const recommendedTitles = await resources.locator('div.min-w-0 > div > h2').allTextContents();
  expect(recommendedTitles.length).toBeGreaterThan(1);

  await sort.selectOption('title');
  const titleSorted = await resources.locator('div.min-w-0 > div > h2').allTextContents();
  expect(titleSorted).toEqual(
    [...titleSorted].sort((left, right) =>
      left.localeCompare(right, 'en', { sensitivity: 'base', numeric: true })
    )
  );

  await sort.selectOption('shortest');
  const shortestDurations = await resources.evaluateAll((items) =>
    items.map((item) => {
      const label = Array.from(item.querySelectorAll('span'))
        .map((span) => span.textContent?.trim() ?? '')
        .find((text) => /^\d+ min read$/.test(text));
      return Number(label?.split(' ')[0] ?? NaN);
    })
  );
  expect(shortestDurations.every(Number.isFinite)).toBe(true);
  expect(shortestDurations).toEqual([...shortestDurations].sort((left, right) => left - right));

  await sort.selectOption('longest');
  const longestDurations = await resources.evaluateAll((items) =>
    items.map((item) => {
      const label = Array.from(item.querySelectorAll('span'))
        .map((span) => span.textContent?.trim() ?? '')
        .find((text) => /^\d+ min read$/.test(text));
      return Number(label?.split(' ')[0] ?? NaN);
    })
  );
  expect(longestDurations).toEqual(
    [...longestDurations].sort((left, right) => right - left)
  );

  await sort.selectOption('recommended');
  await expect(resources.locator('div.min-w-0 > div > h2')).toHaveText(recommendedTitles);

  await page.getByRole('button', { name: 'Understand', exact: true }).click();
  const filteredCount = await resources.count();
  await sort.selectOption('longest');
  await expect(page.getByRole('button', { name: 'Understand', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(resources).toHaveCount(filteredCount);
});

test('collection resources are semantic, scannable rows with touch-sized links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('guides/');

  const list = page.locator('[data-resource-list]');
  await expect(list).toBeVisible();
  const rows = list.locator(':scope > li > a');
  expect(await rows.count()).toBeGreaterThan(1);
  const firstRow = await rows.first().boundingBox();
  expect(firstRow?.height).toBeGreaterThanOrEqual(44);
  await expect(rows.first().locator('div.min-w-0 > div > h2')).toBeVisible();
});

test('skill pages omit YAML metadata and duplicate source titles', async ({ page }) => {
  await page.goto('skills/spec-driven-development/');
  const article = page.locator('.article-content');
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(article).not.toContainText('name: spec-driven-development');
  await expect(article).not.toContainText('description: Turn project ideas and feature requests');
  await expect(article.locator('h1')).toHaveCount(0);
  await expect(article.getByRole('heading', { name: 'Workflow' })).toBeVisible();
});

test('GitHub Pages deployment guide has a generated public route', async ({ page }) => {
  await page.goto('guides/github-pages-deployment/');
  await expect(page).toHaveURL(/github-pages-deployment\/$/);
  await expect(page.getByRole('heading', { name: 'Publishing the ForgeKit documentation site' })).toBeVisible();
  await expect(page.locator('main h1')).toHaveCount(1);
});


test('article table of contents is available on mobile and follows the active section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('guides/project-starter-guide/');
  const toc = page.locator('details.mobile-toc');
  await expect(toc).toBeVisible();
  await toc.locator('summary').click();
  const tocNav = toc.getByRole('navigation', { name: 'On this page' });
  await expect(tocNav).toBeVisible();
  const firstLink = tocNav.getByRole('link').first();
  const target = await firstLink.getAttribute('href');
  expect(target).toMatch(/^#/);
  await firstLink.click();
  await expect(page).toHaveURL(new RegExp('project-starter-guide/'));
  await expect(firstLink).toHaveAttribute('aria-current', 'location');
});


test('client-side route changes move focus to the new page heading', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Start a project/ }).first().click();
  const heading = page.locator('#main-content h1');
  await expect(heading).toBeFocused();
  await expect(heading).toHaveAttribute('tabindex', '-1');
});



test('feedback triage guide is published with its review principles', async ({ page }) => {
  await page.goto('guides/feedback-triage/');
  await expect(page.getByRole('heading', { name: 'Documentation feedback and triage' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Evaluate evidence and generality' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Decide and record' })).toBeVisible();
  await expect(page.locator('main h1')).toHaveCount(1);
});


test('cross-agent skill revalidation protocol explains evidence states and task suite', async ({ page }) => {
  await page.goto('guides/cross-agent-skill-revalidation/');
  await expect(page.getByRole('heading', { name: 'Cross-agent skill revalidation protocol' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Representative task suite' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Evaluation rubric' })).toBeVisible();
  await expect(page.locator('main h1')).toHaveCount(1);
});

test('each route exposes exactly one main landmark and the skip link focuses its content', async ({ page }) => {
  for (const route of ['/', 'get-started/', 'guides/', 'guides/quality-gates/']) {
    await page.goto(route);
    await expect(page.locator('main')).toHaveCount(1);
  }

  await page.goto('/');
  const skipLink = page.getByRole('link', { name: 'Skip to content' });
  // Focus the visually-hidden skip link directly: route initialization also
  // moves focus to the page heading, so a first-Tab assertion is nondeterministic.
  await skipLink.focus();
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
});


test('home, collection and article layouts stay within common viewport widths', async ({ page }) => {
  const routes = ['/', 'get-started/', 'guides/', 'guides/interface-design-and-data-visualization/'];
  const widths = [320, 360, 390, 768, 1024, 1440];

  for (const route of routes) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth
      }));
      expect(
        dimensions.document,
        'horizontal overflow on ' + route + ' at ' + width + 'px'
      ).toBeLessThanOrEqual(dimensions.viewport);
      await expect(page.locator('main')).toBeVisible();
    }
  }
});


test('not-found page offers useful recovery routes', async ({ page }) => {
  const response = await page.goto('this-page-does-not-exist-for-the-404-test/');
  expect(response?.status()).toBe(404);

  await expect(page).toHaveTitle(/Page not found · ForgeKit/);
  await expect(page.getByRole('heading', { name: 'This page is not here.' })).toBeVisible();

  const navigation = page.getByRole('navigation', { name: 'Helpful pages' });
  await expect(navigation.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/ForgeKit/');
  await expect(navigation.getByRole('link', { name: 'Get started' })).toHaveAttribute(
    'href',
    '/ForgeKit/get-started/'
  );
  await expect(navigation.getByRole('link', { name: 'Browse guides' })).toHaveAttribute(
    'href',
    '/ForgeKit/guides/'
  );
  await expect(navigation.getByRole('link', { name: 'Explore templates' })).toHaveAttribute(
    'href',
    '/ForgeKit/templates/'
  );
});


test('primary landing pages expose canonical and social-sharing metadata', async ({ page }) => {
  const routes = [
    { path: '/', canonical: 'https://leenusdarnal.github.io/ForgeKit/', title: 'ForgeKit — Build software properly' },
    { path: 'get-started/', canonical: 'https://leenusdarnal.github.io/ForgeKit/get-started/', title: 'Get started · ForgeKit' },
    { path: 'guides/', canonical: 'https://leenusdarnal.github.io/ForgeKit/guides/', title: 'Guides · ForgeKit' }
  ];

  for (const route of routes) {
    await page.goto(route.path);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', route.canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', route.canonical);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', route.title);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', route.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
  }
});

test('article pages expose route-specific canonical and social-sharing metadata', async ({ page }) => {
  await page.goto('guides/quality-gates/');

  const canonicalUrl = 'https://leenusdarnal.github.io/ForgeKit/guides/quality-gates/';
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonicalUrl);
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'ForgeKit');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonicalUrl);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Quality gates · ForgeKit');
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', 'Quality gates · ForgeKit');
  await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute('content', /.+/);
});

test('homepage names the interface design guide without an unexplained acronym', async ({ page }) => {
  await page.goto('/');
  const guideLink = page.getByRole('link', { name: 'Read the interface design guide' });
  await expect(guideLink).toBeVisible();
  await expect(guideLink).toHaveAttribute(
    'href',
    '/ForgeKit/guides/interface-design-and-data-visualization/'
  );
});



test('all public pages contain no outbound links, remote images or remote requests', async ({ page }) => {
  await page.goto('/');
  const localOrigin = new URL(page.url()).origin;
  const remoteRequests: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if ((url.protocol === 'http:' || url.protocol === 'https:') && url.origin !== localOrigin) {
      remoteRequests.push(url.origin);
    }
  });

  const routes = [...new Set([
    '/',
    'get-started/',
    ...['guides', 'skills', 'templates', 'examples', 'about'].map((section) => section + '/'),
    ...contentCatalog.map((record) => record.section + '/' + record.slug + '/')
  ])];

  for (const route of routes) {
    await page.goto(route);
    const outboundLinks = await page.locator('a[href]').evaluateAll((links) =>
      links
        .map((link) => (link as HTMLAnchorElement).href)
        .filter((href) => new URL(href).origin !== window.location.origin)
    );
    const remoteImages = await page.locator('img[src], img[srcset], source[src], source[srcset]').evaluateAll((images) =>
      images
        .flatMap((image) => [
          image.getAttribute('src'),
          image.getAttribute('srcset')
        ])
        .filter((value): value is string => Boolean(value))
        .flatMap((value) => value.split(',').map((candidate) => candidate.trim().split(' ')[0]))
        .filter((src) => src.startsWith('http://') || src.startsWith('https://'))
        .filter((src) => new URL(src).origin !== window.location.origin)
    );
    expect(outboundLinks, 'outbound anchors on ' + route).toEqual([]);
    expect(remoteImages, 'remote images on ' + route).toEqual([]);
  }

  expect([...new Set(remoteRequests)], 'remote network requests').toEqual([]);
});

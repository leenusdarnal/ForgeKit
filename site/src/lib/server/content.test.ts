import { mkdtemp, mkdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { loadArticle, loadArticles } from './content';
import type { ContentRecord } from '../content/catalog';

const roots: string[] = [];
const record: ContentRecord = {
  section: 'guides',
  slug: 'sample-guide',
  sourcePath: 'docs/sample-guide.md',
  summary: 'A sample guide for testing the content loader.',
  related: []
};

async function createRepository(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), 'forgekit-content-'));
  roots.push(root);
  await mkdir(join(root, 'docs'), { recursive: true });
  return root;
}

afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

describe('loadArticles', () => {
  it('loads an explicit Markdown source and derives article metadata', async () => {
    const root = await createRepository();
    await writeFile(join(root, record.sourcePath), '# Sample Guide\n\nA short article with useful content.', 'utf8');

    const [article] = await loadArticles(root, [record]);

    expect(article.title).toBe('Sample Guide');
    expect(article.plainText).toContain('useful content');
    expect(article.readingMinutes).toBe(1);
    expect(article.html).toContain('<h1');
  });

  it('rejects a catalog entry whose source file is missing', async () => {
    const root = await createRepository();

    await expect(loadArticles(root, [record])).rejects.toThrow(/missing|ENOENT/i);
  });

  it('rejects paths that traverse outside the repository', async () => {
    const root = await createRepository();
    const unsafe = { ...record, sourcePath: '../outside.md' };

    await expect(loadArticles(root, [unsafe])).rejects.toThrow(/invalid|outside|path/i);
  });

  it('rejects a symlink that resolves outside the repository', async () => {
    const root = await createRepository();
    const outside = join(root, '..', 'outside-forgekit.md');
    await writeFile(outside, '# Outside\n', 'utf8');
    await symlink(outside, join(root, record.sourcePath));

    await expect(loadArticles(root, [record])).rejects.toThrow(/outside|escape|repository/i);
    await rm(outside, { force: true });
  });
});

describe('canonical repository catalogue', () => {
  it('loads all published Markdown from the repository root during build and tests', async () => {
    const articles = await loadArticles();

    expect(articles.length).toBeGreaterThan(0);
    expect(articles.some((article) => article.sourcePath === 'docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md')).toBe(true);
  });
});

describe('loadArticle', () => {
  it('returns null for an unknown route without reading arbitrary files', async () => {
    const root = await createRepository();

    await expect(loadArticle('guides', 'not-in-catalog', root, [record])).resolves.toBeNull();
  });
});

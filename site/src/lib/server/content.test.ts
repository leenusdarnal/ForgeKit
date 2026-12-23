import { mkdtemp, mkdir, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { loadArticle, loadArticles, toArticlePage, toArticleSummary } from './content';
import { contentCatalog, type ContentRecord } from '../content/catalog';

const roots: string[] = [];
const repositoryRoot = resolve(process.cwd(), '..');
const intentionallyUnpublishedSources = new Set([
  // Internal implementation artifacts; public guides, skills, templates and examples must be catalogued.
  'docs/superpowers/plans/2026-12-12-sveltekit-docs-site.md',
  'docs/superpowers/specs/2026-12-12-sveltekit-docs-site-design.md',
  // Retired source directory retained as a local deprecation note, not published as a reader guide.
  'docs/REFERENCE-SOURCES.md',
  // Internal archive indexes and implementation artifacts are intentionally unpublished.
  'docs/evidence/README.md',
  'docs/evidence/2026-12-16/REFERENCE-SOURCES-ARCHIVE-2026-12-16.md',
  'docs/evidence/2026-12-19/RESOURCE-CATALOGUE-PRUNING.md',
  'docs/evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.md',
  'docs/evidence/2026-12-19/RESOURCE-LINK-AUDIT.md',
  'docs/evidence/2026-12-19/RESOURCE-DOCUMENTATION-RECONCILIATION.md',
  'docs/evidence/2026-12-19/SELECTED-RESOURCE-TECHNICAL-REVIEW.md',
  // Dated source-verification evidence is retained for audit traceability, not published as a reader guide.
  'docs/evidence/2026-12-19/RESOURCE-TECHNICAL-VERIFICATION-BATCH-01.md',
  'docs/evidence/2026-12-19/RESOURCE-TECHNICAL-VERIFICATION-BATCH-02.md',
  'docs/evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-03.md',
  'docs/evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-04.md',
  'docs/evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-05.md',
  'docs/evidence/2026-12-20/ONLOOK-AND-STARRED-REPOSITORY-REVIEW.md',
  'docs/evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-07.md',
  'docs/evidence/2026-12-20/RESOURCE-TECHNICAL-VERIFICATION-BATCH-09.md',
  'docs/evidence/2026-12-20/SKILL-DISCOVERY-DIRECTORY-REVIEW.md',
  'docs/evidence/2026-12-20/SCANNER-CANDIDATE-REASSESSMENT.md',
  'docs/evidence/2026-12-20/RELEASE-READINESS-BASELINE.md',
  'docs/evidence/2026-12-20/SECURITY-DEPENDENCY-REVIEW-v0.1.0.md',
  'docs/evidence/2026-12-20/CHANGELOG-v0.1.0-DRAFT.md',
  'docs/evidence/2026-12-20/RELEASE-CHECKLIST-v0.1.0.md',
  'docs/evidence/2026-12-20/DESIGN-AND-UI-SKILL-DEEP-REVIEW.md',
  'docs/evidence/2026-12-20/ANTHROPIC-SKILLS-DEEP-REVIEW.md',
  'docs/evidence/2026-12-20/SKILLSPECTOR-DEEP-SOURCE-REVIEW.md',
  'docs/evidence/2026-12-20/ADDY-OSMANI-AGENT-SKILLS-DEEP-REVIEW.md',
  'docs/evidence/2026-12-20/REPOMIX-DEEP-TECHNICAL-REVIEW.md',
  'docs/evidence/2026-12-20/AST-GREP-TECHNICAL-REVIEW.md',
  'docs/evidence/2026-12-20/GOOSE-AGENT-RUNTIME-TECHNICAL-REVIEW.md',
  'docs/evidence/2026-12-20/E2B-RUNTIME-TECHNICAL-SECURITY-REVIEW.md',
  'docs/evidence/2026-12-20/AGENT-INTEROPERABILITY-AND-PROTOCOL-BOUNDARY-REVIEW.md',
  'docs/evidence/2026-12-20/DEEPER-VERIFICATION-METHODS-COMPARATIVE-REVIEW.md',
  'docs/evidence/2026-12-20/SPEC-DRIVEN-DEVELOPMENT-COMPARATIVE-REVIEW.md',
  // Historical reference catalogues are retained as evidence, not duplicate public guides.
  'docs/evidence/2026-12-14/AGENT-RESOURCE-REVIEW.md',
  'docs/evidence/2026-12-14/DESIGN-RESOURCE-REVIEW.md',
  'docs/evidence/2026-12-14/MCP-RESOURCE-REVIEW.md',
  'docs/evidence/2026-12-14/SECURITY-RESOURCE-REVIEW.md',
  'docs/evidence/2026-12-14/STANDARDS-RESOURCE-REVIEW.md',
  'docs/evidence/2026-12-19/ANIMATION-TOOLING-REVIEW.md',
  // Historical reports and deferred pilot protocols remain in Git but are not reader-facing guides.
  'docs/evidence/2026-12-14/UI-AUDIT-2026-12-14.md',
  'docs/DEVELOPER-ADOPTION-PILOT.md',
  'docs/evidence/cross-agent/2026-12-11/CROSS-AGENT-COPILOT-REPORT.md',
  'docs/evidence/cross-agent/2026-12-11/CROSS-AGENT-CHATGPT-REPORT.md',
  'docs/evidence/skill-revalidation/chatgpt/REPORT.md',
  'docs/evidence/skill-revalidation/copilot/REPORT.md',
  'docs/evidence/skill-revalidation/INDEPENDENT-REVIEW-WORKSHEET.md',
  'docs/evidence/cross-agent/2026-12-11/CROSS-AGENT-CLAUDE-REPORT.md',
  'docs/evidence/2026-12-16/DOCUMENTATION-RECONCILIATION.md',
  'docs/evidence/2026-12-16/LIGHTHOUSE-REPEAT-RUN-REVIEW.md',
  'docs/evidence/2026-12-19/ANIMATION-REPOSITORY-REVIEW.md',
  'docs/evidence/2026-12-19/UI-DESIGN-SKILLS-REVIEW.md',
  'docs/evidence/2026-12-19/DESIGN-RESOURCES-REVIEW.md',
  'docs/evidence/2026-12-19/AI-LEARNING-AND-AGENT-SKILLS-AUDIT.md',
  'docs/evidence/2026-12-19/COMPLETE-RESOURCE-LINK-AUDIT.md',
  'docs/evidence/2026-12-19/SECURITY-SCANNER-AND-SKILL-LINTER-CANDIDATE-REVIEW.md',
  'docs/evidence/2026-12-19/GITHUB-REPOSITORY-PATH-REVALIDATION.md',
  'docs/evidence/2026-12-19/UNCLEAR-URL-MANUAL-REVALIDATION.md',
  'docs/evidence/2026-12-19/REPOSITORY-FILE-INVENTORY-AND-CLEANUP-AUDIT.md',
  'docs/evidence/2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md',
  'docs/evidence/2026-12-16/REPOSITORY-AUDIT-BASELINE-AND-FOLLOW-UP.md',
  'docs/evidence/2026-12-16/OMGSKILLS-DISCOVERY-REVIEW.md',
]);

async function listMarkdownFiles(root: string, directory: string): Promise<string[]> {
  const entries = await readdir(join(root, directory), { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const sourcePath = join(directory, entry.name).split('\\').join('/');
    if (entry.isDirectory()) return listMarkdownFiles(root, sourcePath);
    return entry.isFile() && entry.name.toLowerCase().endsWith('.md') ? [sourcePath] : [];
  }));
  return nested.flat();
}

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
    await writeFile(
      join(root, record.sourcePath),
      '---\nname: sample-guide\ndescription: A sample guide with enough detail for loader regression coverage.\n---\n\n# Sample Guide\n\n## First section\n\nA short article with useful content.',
      'utf8'
    );

    const [article] = await loadArticles(root, [record]);

    expect(article.title).toBe('Sample Guide');
    expect(article.plainText).toContain('useful content');
    expect(article.readingMinutes).toBe(1);
    expect(article.html).not.toContain('<h1');
    expect(article.html).not.toContain('name: sample-guide');
    expect(article.html).toContain('<h2 id="first-section">First section</h2>');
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
  it('loads the expected published Markdown from the repository root', async () => {
    const articles = await loadArticles();

    expect(articles.length).toBeGreaterThan(0);
    expect(articles.some((article) => article.sourcePath === 'docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md')).toBe(true);
  });

  it('reuses the canonical rendered catalogue across route loads', async () => {
    const first = await loadArticles();
    const second = await loadArticles();

    expect(second).toBe(first);
    expect(await loadArticle(first[0].section, first[0].slug)).toBe(first[0]);
  });

  it('creates compact collection and detail payloads', async () => {
    const article = (await loadArticles()).find((item) => item.section === 'guides');
    expect(article).toBeDefined();
    if (!article) throw new Error('Expected at least one guide');

    const summary = toArticleSummary(article);
    expect(summary).not.toHaveProperty('html');
    expect(summary).not.toHaveProperty('plainText');
    expect(summary).not.toHaveProperty('markdown');

    const page = toArticlePage(article);
    expect(page).not.toHaveProperty('plainText');
    expect(page).not.toHaveProperty('markdown');
  });

  it('maps every public Markdown source exactly once and declares internal exclusions', async () => {
    const sourceRoots = ['docs', 'skills', 'templates', 'examples'];
    const discovered = (await Promise.all(
      sourceRoots.map((directory) => listMarkdownFiles(repositoryRoot, directory))
    )).flat().sort();

    expect([...intentionallyUnpublishedSources].every((source) => discovered.includes(source))).toBe(true);

    const expectedPublicSources = discovered
      .filter((source) => !intentionallyUnpublishedSources.has(source))
      .sort();
    const catalogSources = contentCatalog.map((content) => content.sourcePath).sort();

    expect(catalogSources).toEqual(expectedPublicSources);
  });
});

describe('loadArticle', () => {
  it('returns null for an unknown route without reading arbitrary files', async () => {
    const root = await createRepository();

    await expect(loadArticle('guides', 'not-in-catalog', root, [record])).resolves.toBeNull();
  });
});

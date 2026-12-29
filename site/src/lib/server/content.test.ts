import { mkdtemp, mkdir, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { loadArticle, loadArticles } from './content';
import { contentCatalog, type ContentRecord } from '../content/catalog';

const roots: string[] = [];
const repositoryRoot = resolve(process.cwd(), '..');
const intentionallyUnpublishedSources = new Set([
  // Internal implementation artifacts and audit records are not public reader guides.
  'docs/REFERENCE-SOURCES.md',
  'docs/evidence/README.md',
  'docs/evidence/2026-12-23/REPOSITORY-PRUNING-AND-PERFORMANCE-AUDIT.md',
  'docs/evidence/2026-12-23/LIGHTHOUSE-DEPLOYMENT-SNAPSHOT.md',
  'docs/evidence/2026-12-20/RELEASE-READINESS-BASELINE.md',
  'docs/evidence/2026-12-20/SECURITY-DEPENDENCY-REVIEW-v0.1.0.md',
  'docs/evidence/2026-12-20/CHANGELOG-v0.1.0-DRAFT.md',
  'docs/evidence/2026-12-20/RELEASE-CHECKLIST-v0.1.0.md',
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
  'docs/evidence/2026-12-11/OWNER-PROJECT-PILOT-VALIDATION.md',
  'docs/evidence/2026-12-16/REPOSITORY-AUDIT-BASELINE-AND-FOLLOW-UP.md',
  'docs/evidence/2026-12-28/BASELINE-VERIFICATION.md',
  'docs/evidence/2026-12-28/FORGEKIT-SITE-SELF-APPLICATION.md',
  'docs/evidence/2026-12-28/ISSUE-181-BASELINE.md',
  'docs/evidence/2026-12-28/ADOPTION-BASELINE.md',
  'docs/evidence/2026-12-28/AWESOME-DESIGN-MD-ROUND-1-RESEARCH.md',
  'docs/evidence/2026-12-28/DESIGN-SPECIFICATION-ROUND-2-VALIDATION.md',
  'docs/evidence/2026-12-28/PRE-IMPLEMENTATION-LESSONS-CHECKLIST.md',
  'docs/evidence/2026-12-29/FINAL-BASELINE-VERIFICATION.md'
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
      '---\\nname: sample-guide\\ndescription: A sample guide with enough detail for loader regression coverage.\\n---\\n\\n# Sample Guide\\n\\n## First section\\n\\nA short article with useful content.',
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

  it('reuses the same parsed article collection across prerender loaders', async () => {
    const root = await createRepository();
    await writeFile(join(root, record.sourcePath), '# Sample Guide\\n\\nReusable content.', 'utf8');

    const first = await loadArticles(root, [record]);
    const second = await loadArticles(root, [record]);
    const single = await loadArticle('guides', 'sample-guide', root, [record]);

    expect(second).toBe(first);
    expect(single).toBe(first[0]);
  });

  it('reloads edited Markdown during development instead of using the prerender cache', async () => {
    const root = await createRepository();
    const source = join(root, record.sourcePath);
    await writeFile(source, 'Original content.', 'utf8');
    const previousNodeEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'development';

    try {
      const first = await loadArticles(root, [record]);
      await writeFile(source, 'Updated content.', 'utf8');
      const second = await loadArticles(root, [record]);

      expect(second).not.toBe(first);
      expect(second[0].plainText).toContain('Updated content');
    } finally {
      if (previousNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = previousNodeEnv;
    }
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
    await writeFile(outside, '# Outside\\n', 'utf8');
    await symlink(outside, join(root, record.sourcePath));

    await expect(loadArticles(root, [record])).rejects.toThrow(/outside|escape|repository/i);
    await rm(outside, { force: true });
  });
});

describe('project starter paths', () => {
  it('distinguishes new-project briefing from existing-project context preservation', async () => {
    const [brief, starter, workflow, kickoff, readme] = await Promise.all([
      readFile(join(repositoryRoot, 'templates/project-brief.md'), 'utf8'),
      readFile(join(repositoryRoot, 'docs/PROJECT-STARTER-GUIDE.md'), 'utf8'),
      readFile(join(repositoryRoot, 'docs/FIRST-PROJECT-WORKFLOW.md'), 'utf8'),
      readFile(join(repositoryRoot, 'templates/project-kickoff-prompt.md'), 'utf8'),
      readFile(join(repositoryRoot, 'README.md'), 'utf8')
    ]);

    expect(brief).toContain('complete only missing, disputed or decision-relevant context');
    expect(brief).toContain('For each evidence item, identify its source and date');
    expect(brief).toContain('Separate direct observation from inference and hypothesis');
    expect(brief).toContain('primary users and affected roles');
    expect(brief).toContain('Mark unknown information as `TBD`');
    expect(brief).toContain('Skip this section for a genuinely new project.');
    expect(starter).toContain('For an existing repository, ask the agent to inspect:');
    expect(workflow).toContain('For a new project, copy and complete the [Project Brief]');
    expect(workflow).toContain('For an existing project, use its current documentation and instructions as the baseline');
    expect(kickoff).toContain('**New project:**');
    expect(kickoff).toContain('**Existing project:**');
    expect(kickoff).toContain('Do not classify a repository as new merely because one expected file is absent.');
    expect(kickoff).toContain('preserve working behavior, conventions, architecture and project rules');
    expect(kickoff).toContain('do not create or rewrite a brief merely to satisfy this workflow');
    expect(readme).toContain('canonical skill-selection guidance');
    expect(readme).not.toContain('skill chooser');
  });
});

describe('agent skill discovery guidance', () => {
  it('keeps skill selection canonical and distinguishes host discovery from application', async () => {
    const [agentGuide, contract, compatibility] = await Promise.all([
      readFile(join(repositoryRoot, 'docs/AI-AGENT-GUIDE.md'), 'utf8'),
      readFile(join(repositoryRoot, 'docs/SKILL-USAGE-AND-QUALITY.md'), 'utf8'),
      readFile(join(repositoryRoot, 'docs/AI-AGENT-COMPATIBILITY.md'), 'utf8')
    ]);

    expect(agentGuide).toContain('[Skill Usage and Quality Contract](SKILL-USAGE-AND-QUALITY.md) as the single source');
    expect(agentGuide).toContain('[AI Agent Compatibility guide](AI-AGENT-COMPATIBILITY.md)');
    expect(agentGuide).not.toContain('| Verify unfamiliar facts, versions or constraints |');
    expect(contract).toContain('Discovered');
    expect(contract).toContain('Loaded');
    expect(contract).toContain('Invoked');
    expect(contract).toContain('Applied');
    expect(compatibility).toContain('Do not assume that a filename or directory is universally recognized.');
    expect(compatibility).toContain('A portable text format does not guarantee that an environment discovers, invokes or safely executes it.');
  });
});

describe('repository design-guide discovery', () => {
  it('links the agent and human guides from their intended first-use paths', async () => {
    const [instructions, agentGuide, firstWorkflow, kickoffPrompt] = await Promise.all([
      readFile(join(repositoryRoot, 'AGENTS.md'), 'utf8'),
      readFile(join(repositoryRoot, 'docs/AI-AGENT-GUIDE.md'), 'utf8'),
      readFile(join(repositoryRoot, 'docs/FIRST-PROJECT-WORKFLOW.md'), 'utf8'),
      readFile(join(repositoryRoot, 'templates/project-kickoff-prompt.md'), 'utf8')
    ]);

    expect(instructions).toContain('[Agent Design Guide](docs/AGENT-DESIGN-GUIDE.md)');
    expect(agentGuide).toContain('[Agent Design Guide](AGENT-DESIGN-GUIDE.md)');
    expect(firstWorkflow).toContain('[Agent Design Guide](AGENT-DESIGN-GUIDE.md)');
    expect(firstWorkflow).toContain('[human-facing Design Specification Guide](DESIGN-SPECIFICATION-GUIDE.md)');
    expect(kickoffPrompt).toContain('[Agent Design Guide](../docs/AGENT-DESIGN-GUIDE.md)');
    expect(kickoffPrompt).toContain('[Project Design Specification Guide](../docs/DESIGN-SPECIFICATION-GUIDE.md)');
  });
});

describe('canonical repository catalogue', () => {
  it('loads the expected published Markdown from the repository root', async () => {
    const articles = await loadArticles();

    expect(articles.length).toBeGreaterThan(0);
    expect(articles.some((article) => article.sourcePath === 'docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md')).toBe(true);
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

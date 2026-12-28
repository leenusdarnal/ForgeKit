import { realpath, readFile } from 'node:fs/promises';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import {
  assertUniqueContentRoutes,
  contentCatalog,
  type ContentRecord
} from '../content/catalog';
import { renderMarkdown, type HeadingRecord } from './markdown';

export interface Article extends ContentRecord {
  title: string;
  markdown: string;
  html: string;
  plainText: string;
  headings: HeadingRecord[];
  readingMinutes: number;
}

export interface SearchDocument {
  title: string;
  section: string;
  href: string;
  headings: string[];
  bodyText: string;
}

export interface RouteEntry {
  section: string;
  slug: string;
}

export interface SectionEntry {
  section: string;
}

const repositoryRoot = resolve(process.cwd(), '..');
const allowedSourcePattern = /^(docs|skills|templates|examples)\/[A-Za-z0-9._/-]+\.md$/;

const articleCache = new Map<string, Promise<Article[]>>();

function assertSafeSourcePath(sourcePath: string): void {
  if (
    isAbsolute(sourcePath) ||
    sourcePath.includes('\\') ||
    !allowedSourcePattern.test(sourcePath) ||
    sourcePath.split('/').some((segment) => segment === '..' || segment === '.' || segment.length === 0)
  ) {
    throw new Error('Invalid content source path: ' + sourcePath);
  }
}

function assertContainedPath(root: string, file: string): void {
  const rel = relative(root, file);
  if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) {
    throw new Error('Content source escapes repository root: ' + file);
  }
}

function deriveTitle(markdown: string, fallback: string): string {
  const firstHeading = markdown.match(/^#\s+(.+?)\s*#*\s*$/m);
  if (!firstHeading) return fallback;
  return firstHeading[1]
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(new RegExp(String.fromCharCode(96), 'g'), '')
    .replace(/[*_~]/g, '')
    .trim() || fallback;
}

async function loadOne(record: ContentRecord, rootRealPath: string): Promise<Article> {
  assertSafeSourcePath(record.sourcePath);
  const resolvedPath = await realpath(resolve(rootRealPath, record.sourcePath));
  assertContainedPath(rootRealPath, resolvedPath);
  const markdown = await readFile(resolvedPath, 'utf8');
  const title = deriveTitle(markdown, record.slug);
  const rendered = renderMarkdown(markdown, {
    sourcePath: record.sourcePath,
    records: contentCatalog,
    basePath: process.env.BASE_PATH ?? '',
    omitFirstH1: true
  });
  const wordCount = rendered.plainText.split(/\s+/).filter(Boolean).length;

  return {
    ...record,
    title,
    markdown,
    html: rendered.html,
    plainText: rendered.plainText,
    headings: rendered.headings,
    readingMinutes: Math.max(1, Math.ceil(wordCount / 220))
  };
}

function assertRelatedRoutes(records: readonly ContentRecord[]): void {
  const routes = new Set(records.map((record) => record.section + '/' + record.slug));
  for (const record of records) {
    for (const related of record.related) {
      if (!routes.has(related)) {
        throw new Error('Unknown related content route ' + related + ' in ' + record.section + '/' + record.slug);
      }
    }
  }
}

export function getArticleRouteEntries(records: readonly ContentRecord[] = contentCatalog): RouteEntry[] {
  assertUniqueContentRoutes(records);
  return records.map(({ section, slug }) => ({ section, slug }));
}

export function getSectionRouteEntries(records: readonly ContentRecord[] = contentCatalog): SectionEntry[] {
  assertUniqueContentRoutes(records);
  return [...new Set(records.map((record) => record.section))]
    .sort()
    .map((section) => ({ section }));
}

export async function loadArticles(
  root: string = repositoryRoot,
  records: readonly ContentRecord[] = contentCatalog
): Promise<Article[]> {
  assertUniqueContentRoutes(records);
  assertRelatedRoutes(records);
  const rootRealPath = await realpath(root);
  if (process.env.NODE_ENV === 'development') {
    return Promise.all(records.map((record) => loadOne(record, rootRealPath)));
  }
  const cacheKey = rootRealPath + "\\0" + JSON.stringify(records);
  const cached = articleCache.get(cacheKey);
  if (cached) return cached;

  const pending = Promise.all(records.map((record) => loadOne(record, rootRealPath)));
  articleCache.set(cacheKey, pending);
  try {
    return await pending;
  } catch (error) {
    if (articleCache.get(cacheKey) === pending) articleCache.delete(cacheKey);
    throw error;
  }
}

export async function loadArticle(
  section: string,
  slug: string,
  root: string = repositoryRoot,
  records: readonly ContentRecord[] = contentCatalog
): Promise<Article | null> {
  assertUniqueContentRoutes(records);
  if (!records.some((record) => record.section === section && record.slug === slug)) return null;
  const articles = await loadArticles(root, records);
  return articles.find((article) => article.section === section && article.slug === slug) ?? null;
}

export function buildSearchIndex(articles: readonly Article[]): SearchDocument[] {
  const documents: SearchDocument[] = articles.map((article) => ({
    title: article.title,
    section: article.section,
    href: '/' + article.section + '/' + article.slug + '/',
    headings: article.headings.map((heading) => heading.text),
    bodyText: article.plainText
  }));

  documents.push({
    title: 'Engineering Workbench', section: 'workbench', href: '/workbench/',
    headings: ['Project brief generator', 'Requirements and acceptance criteria', 'Component relationship visualizer', 'Dependency-aware implementation planner', 'Coding-agent task generator', 'Adopt ForgeKit in a new or existing project', 'Evidence-backed release checklist'],
    bodyText: 'Create a project brief, define requirements, acceptance criteria and task traceability, create architecture diagrams to visualize components and their relationships, plan implementation tasks and dependencies in parallel work waves, prepare coding-agent instructions, adopt ForgeKit in a new or existing project, and record release verification evidence. Start from web application, API service or documentation site presets. Drafts are saved locally in this browser.'
  });
  return documents;
}

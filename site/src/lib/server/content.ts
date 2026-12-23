import { realpath, readFile } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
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

export type ArticlePage = Omit<Article, 'plainText' | 'markdown'> & { markdown?: string };

export type ArticleSummary = Pick<
  Article,
  'section' | 'slug' | 'title' | 'summary' | 'related' | 'journeyStage' | 'updatedAt' | 'readingMinutes'
>;

export function toArticlePage(article: Article): ArticlePage {
  const { plainText: _plainText, ...page } = article;
  if (article.section === 'templates') return page;
  const { markdown: _markdown, ...compactPage } = page;
  return compactPage;
}

export function toArticleSummary(article: Article): ArticleSummary {
  const { section, slug, title, summary, related, journeyStage, updatedAt, readingMinutes } = article;
  return { section, slug, title, summary, related, journeyStage, updatedAt, readingMinutes };
}

export interface SearchDocument {
  title: string;
  section: string;
  href: string;
  headings: string[];
  bodyText: string;
  excerpt: string;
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

let canonicalArticlesPromise: Promise<Article[]> | undefined;

async function loadArticlesUncached(
  root: string,
  records: readonly ContentRecord[]
): Promise<Article[]> {
  const rootRealPath = await realpath(root);
  return Promise.all(records.map((record) => loadOne(record, rootRealPath)));
}

export async function loadArticles(
  root: string = repositoryRoot,
  records: readonly ContentRecord[] = contentCatalog
): Promise<Article[]> {
  assertUniqueContentRoutes(records);
  assertRelatedRoutes(records);

  // Static generation calls the same content loader for every route. Cache only
  // the canonical repository catalogue; custom roots/records in tests stay isolated.
  if (root !== repositoryRoot || records !== contentCatalog) {
    return loadArticlesUncached(root, records);
  }

  canonicalArticlesPromise ??= loadArticlesUncached(root, records).catch((cause: unknown) => {
    canonicalArticlesPromise = undefined;
    throw cause;
  });
  return canonicalArticlesPromise;
}

export async function loadArticle(
  section: string,
  slug: string,
  root: string = repositoryRoot,
  records: readonly ContentRecord[] = contentCatalog
): Promise<Article | null> {
  assertUniqueContentRoutes(records);
  if (root === repositoryRoot && records === contentCatalog) {
    const articles = await loadArticles(root, records);
    return articles.find((article) => article.section === section && article.slug === slug) ?? null;
  }
  const record = records.find((item) => item.section === section && item.slug === slug);
  if (!record) return null;
  const rootRealPath = await realpath(root);
  return loadOne(record, rootRealPath);
}

export function buildSearchIndex(articles: readonly Article[]): SearchDocument[] {
  return articles.map((article) => ({
    title: article.title,
    section: article.section,
    href: '/' + article.section + '/' + article.slug + '/',
    headings: article.headings.map((heading) => heading.text),
    bodyText: article.plainText,
    excerpt: article.plainText.slice(0, 220)
  }));
}

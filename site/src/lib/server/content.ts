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

export interface SearchDocument {
  title: string;
  section: string;
  href: string;
  headings: string[];
  titleTerms: string[];
  headingTerms: string[];
  bodyTerms: string[];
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

// Static generation visits the same content from many route loaders. Share each
// parsed article promise so Markdown is read and rendered once per build process.
const articleCache = new Map<string, Promise<Article>>();

function loadOneCached(record: ContentRecord, rootRealPath: string): Promise<Article> {
  const key = rootRealPath + '\\0' + record.sourcePath + '\\0' + JSON.stringify(record);
  const cached = articleCache.get(key);
  if (cached) return cached;

  const pending = loadOne(record, rootRealPath).catch((error: unknown) => {
    if (articleCache.get(key) === pending) articleCache.delete(key);
    throw error;
  });
  articleCache.set(key, pending);
  return pending;
}

function searchTerms(value: string): string[] {
  return [...new Set(
    value.normalize('NFKC').toLocaleLowerCase().match(/[\\p{L}\\p{N}_+#.-]+/gu) ?? []
  )];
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
  return Promise.all(records.map((record) => loadOneCached(record, rootRealPath)));
}

export async function loadArticle(
  section: string,
  slug: string,
  root: string = repositoryRoot,
  records: readonly ContentRecord[] = contentCatalog
): Promise<Article | null> {
  assertUniqueContentRoutes(records);
  const record = records.find((item) => item.section === section && item.slug === slug);
  if (!record) return null;
  const rootRealPath = await realpath(root);
  return loadOneCached(record, rootRealPath);
}

export function buildSearchIndex(articles: readonly Article[]): SearchDocument[] {
  return articles.map((article) => {
    const headings = article.headings.map((heading) => heading.text);
    return {
      title: article.title,
      section: article.section,
      href: '/' + article.section + '/' + article.slug + '/',
      headings,
      titleTerms: searchTerms(article.title),
      headingTerms: searchTerms(headings.join(' ')),
      bodyTerms: searchTerms(article.plainText),
      excerpt: article.plainText.slice(0, 220)
    };
  });
}

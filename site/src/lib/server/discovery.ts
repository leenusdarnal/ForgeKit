import { contentCatalog, type ContentRecord } from '../content/catalog';

export const SITE_ORIGIN = 'https://leenusdarnal.github.io';

function isValidIsoDate(value: string): boolean {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function isValidIsoDate(value: string): boolean {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function normalizeBasePath(basePath: string): string {
  const trimmed = basePath.trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? '/' + trimmed : '';
}

export function getPublicUrl(path: string, basePath = process.env.BASE_PATH ?? ''): string {
  const normalizedPath = path.replace(/^\/+/, '');
  return SITE_ORIGIN + normalizeBasePath(basePath) + (normalizedPath ? '/' + normalizedPath : '/');
}

export function buildSitemapXml(records: readonly ContentRecord[] = contentCatalog, basePath = process.env.BASE_PATH ?? ''): string {
  const sections = [...new Set(records.map((record) => record.section))].sort();
  const paths = ['', 'get-started/', ...sections.map((section) => section + '/'), ...records.map((record) => record.section + '/' + record.slug + '/')];
  const recordsByPath = new Map(records.map((record) => [record.section + '/' + record.slug + '/', record]));
  const urls = [...new Set(paths)].map((path) => {
    const record = recordsByPath.get(path);
    const lastmod = record?.updatedAt ? '<lastmod>' + escapeXml(record.updatedAt) + '</lastmod>' : '';
    return '  <url><loc>' + escapeXml(getPublicUrl(path, basePath)) + '</loc>' + lastmod + '</url>';
  }).join('\n');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n';
}

export function buildRobotsTxt(basePath = process.env.BASE_PATH ?? ''): string {
  return 'User-agent: *\nAllow: /\nSitemap: ' + getPublicUrl('sitemap.xml', basePath) + '\n';
}

export function buildLlmsTxt(
  articles: readonly (Pick<ContentRecord, 'section' | 'slug' | 'summary'> & { title: string })[],
  basePath = process.env.BASE_PATH ?? ''
): string {
  const entries = articles
    .map((article) => '- [' + article.title + '](' + getPublicUrl(article.section + '/' + article.slug + '/', basePath) + '): ' + article.summary)
    .join('\n');
  return [
    '# ForgeKit', '',
    '> A practical, technology-neutral engineering guide for planning, building, verifying and maintaining software with AI coding agents.', '',
    'ForgeKit is a guide and reusable engineering process, not a framework-specific starter template. Its guidance is designed to work across languages, frameworks, hosting providers and AI coding agents.', '',
    '## Start here', '',
    '- [Get started](' + getPublicUrl('get-started/', basePath) + ')',
    '- [Product charter](' + getPublicUrl('guides/product-charter/', basePath) + ')',
    '- [Project starter guide](' + getPublicUrl('guides/project-starter-guide/', basePath) + ')',
    '- [Make No Mistakes standard](' + getPublicUrl('guides/make-no-mistakes/', basePath) + ')', '',
    '## Content catalogue', '', entries, '', '## Source', '',
    '- Repository: https://github.com/leenusdarnal/ForgeKit', ''
  ].join('\n');
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

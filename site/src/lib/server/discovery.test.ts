import { describe, expect, it } from 'vitest';
import { contentCatalog } from '../content/catalog';
import { buildLlmsTxt, buildRobotsTxt, buildSitemapXml, getPublicUrl } from './discovery';

describe('site discovery documents', () => {
  it('builds canonical URLs with the GitHub Pages project base path', () => {
    expect(getPublicUrl('guides/product-charter/', '/ForgeKit')).toBe('https://leenusdarnal.github.io/ForgeKit/guides/product-charter/');
  });

  it('includes the homepage, section indexes and every article in the sitemap', () => {
    const sitemap = buildSitemapXml(contentCatalog, '/ForgeKit');
    expect(sitemap).toContain('https://leenusdarnal.github.io/ForgeKit/');
    expect(sitemap).toContain('https://leenusdarnal.github.io/ForgeKit/guides/');
    for (const record of contentCatalog) {
      expect(sitemap).toContain('https://leenusdarnal.github.io/ForgeKit/' + record.section + '/' + record.slug + '/');
    }
  });

  it('emits lastmod only for records with an explicit verified update date', () => {
    const sitemap = buildSitemapXml([
      { section: 'guides', slug: 'updated-guide', sourcePath: 'docs/updated.md', summary: 'Updated.', related: [], updatedAt: '2026-12-16' },
      { section: 'guides', slug: 'unchanged-guide', sourcePath: 'docs/unchanged.md', summary: 'Unchanged.', related: [] }
    ], '/ForgeKit');
    expect(sitemap).toContain('<lastmod>2026-12-16</lastmod>');
    expect(sitemap).toContain('https://leenusdarnal.github.io/ForgeKit/guides/updated-guide/');
    const unchangedUrl = sitemap.split('\\n').find((line) => line.includes('/guides/unchanged-guide/'));
    expect(unchangedUrl).toBeDefined();
    expect(unchangedUrl).not.toContain('<lastmod>');
    const homepageUrl = sitemap.split('\\n').find((line) => line.includes('https://leenusdarnal.github.io/ForgeKit/</loc>'));
    expect(homepageUrl).not.toContain('<lastmod>');
  });

  it('publishes the sitemap URL in robots.txt', () => {
    expect(buildRobotsTxt('/ForgeKit')).toContain('Sitemap: https://leenusdarnal.github.io/ForgeKit/sitemap.xml');
  });

  it('creates an llms.txt catalogue with summaries and source attribution', () => {
    const articles = contentCatalog.map((record) => ({
      ...record,
      title: record.slug === 'product-charter' ? 'ForgeKit Product Charter' : record.slug
    }));
    const llms = buildLlmsTxt(articles, '/ForgeKit');
    expect(llms).toContain('# ForgeKit');
    expect(llms).toContain('technology-neutral');
    expect(llms).toContain('https://github.com/leenusdarnal/ForgeKit');
    expect(llms).toContain('- [ForgeKit Product Charter](https://leenusdarnal.github.io/ForgeKit/guides/product-charter/)');
    expect(llms).not.toContain('[guides: product-charter]');
  });
});

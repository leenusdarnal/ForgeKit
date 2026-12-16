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
    expect(sitemap).toContain('<url><loc>https://leenusdarnal.github.io/ForgeKit/guides/unchanged-guide/</loc></url>');
    expect(sitemap).toContain('<url><loc>https://leenusdarnal.github.io/ForgeKit/</loc></url>');
  });

  it.each(['2026-2-16', '2026-02-30', '2025-02-29', 'not-a-date'])(
    'rejects invalid sitemap lastmod date %s',
    (updatedAt) => {
      expect(() => buildSitemapXml([
        { section: 'guides', slug: 'bad-date', sourcePath: 'docs/bad.md', summary: 'Bad date.', related: [], updatedAt }
      ])).toThrow('Invalid content updatedAt date');
    }
  );

  it('accepts a valid leap-day sitemap lastmod date', () => {
    expect(buildSitemapXml([
      { section: 'guides', slug: 'leap-day', sourcePath: 'docs/leap.md', summary: 'Leap day.', related: [], updatedAt: '2024-02-29' }
    ])).toContain('<lastmod>2024-02-29</lastmod>');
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

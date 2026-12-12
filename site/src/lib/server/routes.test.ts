import { describe, expect, it } from 'vitest';
import { contentCatalog } from '../content/catalog';
import { getArticleRouteEntries, getSectionRouteEntries } from './content';

describe('content route entries', () => {
  it('creates one stable route entry for every canonical content record', () => {
    const entries = getArticleRouteEntries();

    expect(entries).toHaveLength(contentCatalog.length);
    expect(new Set(entries.map((entry) => `${entry.section}/${entry.slug}`)).size).toBe(entries.length);
  });

  it('creates one section entry per distinct content section', () => {
    const entries = getSectionRouteEntries();
    const expected = [...new Set(contentCatalog.map((item) => item.section))].sort();

    expect(entries.map((entry) => entry.section)).toEqual(expected);
  });

  it('rejects duplicate route identifiers in an explicit catalogue', () => {
    const duplicate = [contentCatalog[0], { ...contentCatalog[0] }];

    expect(() => getArticleRouteEntries(duplicate)).toThrow(/duplicate/i);
  });
});

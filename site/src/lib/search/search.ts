import type { SearchDocument } from '../server/content';

export interface SearchResult extends SearchDocument {
  score: number;
  excerpt: string;
}

function normalize(value: string): string {
  return value.normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
}

function makeExcerpt(bodyText: string, tokens: string[]): string {
  const body = bodyText.replace(/\s+/g, ' ').trim();
  if (body.length <= 180) return body;

  const normalizedBody = normalize(body);
  const matchPositions = tokens
    .map((token) => normalizedBody.indexOf(token))
    .filter((position) => position >= 0);
  if (matchPositions.length === 0) return body.slice(0, 177) + '…';

  const matchAt = Math.min(...matchPositions);
  const start = Math.max(0, matchAt - 62);
  const end = Math.min(body.length, start + 150);
  return (start > 0 ? '…' : '') + body.slice(start, end).trim() + (end < body.length ? '…' : '');
}

export function searchDocuments(
  index: readonly SearchDocument[],
  query: string,
  limit = 8
): SearchResult[] {
  const normalizedQuery = normalize(query);
  const tokens = normalizedQuery.split(' ').filter(Boolean);
  const safeLimit = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 8;
  if (tokens.length === 0 || safeLimit === 0) return [];

  const results: SearchResult[] = [];
  for (const document of index) {
    const title = normalize(document.title);
    const headings = document.headings.map(normalize);
    const body = normalize(document.bodyText);
    let score = 0;
    let matchedTokens = 0;

    for (const token of tokens) {
      let tokenScore = 0;
      if (title.includes(token)) tokenScore = Math.max(tokenScore, title.startsWith(token) ? 120 : 90);
      if (headings.some((heading) => heading.includes(token))) tokenScore = Math.max(tokenScore, 60);
      if (body.includes(token)) tokenScore = Math.max(tokenScore, 20);
      if (tokenScore > 0) {
        matchedTokens += 1;
        score += tokenScore;
      }
    }

    if (matchedTokens === tokens.length) {
      if (title.includes(normalizedQuery)) score += 30;
      if (headings.some((heading) => heading.includes(normalizedQuery))) score += 15;
      results.push({
        ...document,
        score,
        excerpt: document.excerpt || makeExcerpt(document.bodyText, tokens)
      });
    }
  }

  return results
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .slice(0, safeLimit)
    .map((result) => ({
      ...result,
      excerpt: result.excerpt || makeExcerpt(result.bodyText, tokens)
    }));
}

import type { SearchDocument } from '../server/content';

export interface SearchResult extends SearchDocument {
  score: number;
  matchedHeading: string | null;
}

export interface HighlightSegment {
  text: string;
  matched: boolean;
}

function normalize(value: string): string {
  return value.normalize('NFKC').toLocaleLowerCase().replace(/\\s+/g, ' ').trim();
}

/** Split display text into safe text/highlight segments without injecting HTML. */
export function highlightMatches(text: string, query: string): HighlightSegment[] {
  const tokens = [...new Set(normalize(query).split(' ').filter(Boolean))].sort(
    (a, b) => b.length - a.length
  );
  if (tokens.length === 0) return [{ text, matched: false }];

  const source = text.toLocaleLowerCase();
  const segments: HighlightSegment[] = [];
  let cursor = 0;
  while (cursor < text.length) {
    let nextIndex = -1;
    let nextToken = '';
    for (const token of tokens) {
      const foundAt = source.indexOf(token, cursor);
      if (foundAt >= 0 && (nextIndex < 0 || foundAt < nextIndex)) {
        nextIndex = foundAt;
        nextToken = token;
      }
    }
    if (nextIndex < 0) break;
    if (nextIndex > cursor) segments.push({ text: text.slice(cursor, nextIndex), matched: false });
    const matchedText = text.slice(nextIndex, nextIndex + nextToken.length);
    segments.push({ text: matchedText, matched: true });
    cursor = nextIndex + nextToken.length;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor), matched: false });
  return segments.length > 0 ? segments : [{ text, matched: false }];
}

function findMatchedHeading(headings: string[], tokens: string[]): string | null {
  let bestHeading: string | null = null;
  let bestScore = 0;
  for (const heading of headings) {
    const normalizedHeading = normalize(heading);
    const score = tokens.filter((token) => normalizedHeading.includes(token)).length;
    if (score > bestScore) {
      bestHeading = heading;
      bestScore = score;
    }
    if (score === tokens.length && score > 0) return heading;
  }
  return bestHeading;
}

function hasTerm(terms: readonly string[], token: string): boolean {
  return terms.some((term) => term.includes(token));
}

export function searchDocuments(index: readonly SearchDocument[], query: string, limit = 8): SearchResult[] {
  const normalizedQuery = normalize(query);
  const tokens = normalizedQuery.split(' ').filter(Boolean);
  const safeLimit = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 8;
  if (tokens.length === 0 || safeLimit === 0) return [];

  const results: SearchResult[] = [];
  for (const document of index) {
    let score = 0;
    let matchedTokens = 0;
    for (const token of tokens) {
      let tokenScore = 0;
      if (hasTerm(document.titleTerms, token)) {
        tokenScore = Math.max(tokenScore, normalize(document.title).startsWith(token) ? 120 : 90);
      }
      if (hasTerm(document.headingTerms, token)) tokenScore = Math.max(tokenScore, 60);
      if (hasTerm(document.bodyTerms, token)) tokenScore = Math.max(tokenScore, 20);
      if (tokenScore > 0) {
        matchedTokens += 1;
        score += tokenScore;
      }
    }
    if (matchedTokens === tokens.length) {
      if (normalize(document.title).includes(normalizedQuery)) score += 30;
      if (document.headings.some((heading) => normalize(heading).includes(normalizedQuery))) score += 15;
      results.push({
        ...document,
        score,
        matchedHeading: findMatchedHeading(document.headings, tokens)
      });
    }
  }
  return results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, safeLimit);
}

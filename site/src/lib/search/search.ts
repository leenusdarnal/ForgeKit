import type { SearchDocument } from '../server/content';

export interface SearchResult extends SearchDocument {
  score: number;
  excerpt: string;
  matchedHeading: string | null;
}

export interface HighlightSegment {
  text: string;
  matched: boolean;
}

function normalize(value: string): string {
  return value.normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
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

interface PreparedSearchDocument {
  document: SearchDocument;
  normalizedTitle: string;
  normalizedHeadings: string[];
  normalizedBody: string;
}

const preparedIndexCache = new WeakMap<readonly SearchDocument[], PreparedSearchDocument[]>();

function prepareIndex(index: readonly SearchDocument[]): PreparedSearchDocument[] {
  const cached = preparedIndexCache.get(index);
  if (cached) return cached;

  const prepared = index.map((document) => ({
    document,
    normalizedTitle: normalize(document.title),
    normalizedHeadings: document.headings.map(normalize),
    normalizedBody: normalize(document.bodyText)
  }));
  preparedIndexCache.set(index, prepared);
  return prepared;
}

function findMatchedHeading(normalizedHeadings: string[], tokens: string[]): string | null {
  let bestHeading: string | null = null;
  let bestScore = 0;
  for (let index = 0; index < normalizedHeadings.length; index += 1) {
    const heading = normalizedHeadings[index];
    const score = tokens.filter((token) => heading.includes(token)).length;
    if (score > bestScore) {
      bestHeading = heading;
      bestScore = score;
    }
    if (score === tokens.length && score > 0) return heading;
  }
  return bestHeading;
}

function makeExcerpt(bodyText: string, tokens: string[], normalizedBody = normalize(bodyText)): string {
  const body = bodyText.replace(/\s+/g, ' ').trim();
  if (body.length <= 180) return body;
  const matchPositions = tokens.map((token) => normalizedBody.indexOf(token)).filter((position) => position >= 0);
  if (matchPositions.length === 0) return body.slice(0, 177) + '…';
  const matchAt = Math.min(...matchPositions);
  const start = Math.max(0, matchAt - 62);
  const end = Math.min(body.length, start + 150);
  return (start > 0 ? '…' : '') + body.slice(start, end).trim() + (end < body.length ? '…' : '');
}

export function searchDocuments(index: readonly SearchDocument[], query: string, limit = 8): SearchResult[] {
  const normalizedQuery = normalize(query);
  const tokens = normalizedQuery.split(' ').filter(Boolean);
  const safeLimit = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 8;
  if (tokens.length === 0 || safeLimit === 0) return [];

  const results: SearchResult[] = [];
  for (const prepared of prepareIndex(index)) {
    const document = prepared.document;
    let score = 0;
    let matchedTokens = 0;
    for (const token of tokens) {
      let tokenScore = 0;
      if (prepared.normalizedTitle.includes(token)) {
        tokenScore = Math.max(tokenScore, prepared.normalizedTitle.startsWith(token) ? 120 : 90);
      }
      if (prepared.normalizedHeadings.some((heading) => heading.includes(token))) {
        tokenScore = Math.max(tokenScore, 60);
      }
      if (prepared.normalizedBody.includes(token)) tokenScore = Math.max(tokenScore, 20);
      if (tokenScore > 0) {
        matchedTokens += 1;
        score += tokenScore;
      }
    }
    if (matchedTokens === tokens.length) {
      if (prepared.normalizedTitle.includes(normalizedQuery)) score += 30;
      if (prepared.normalizedHeadings.some((heading) => heading.includes(normalizedQuery))) score += 15;
      results.push({
        ...document,
        score,
        excerpt: makeExcerpt(document.bodyText, tokens, prepared.normalizedBody),
        matchedHeading: findMatchedHeading(prepared.normalizedHeadings, tokens)
      });
    }
  }
  return results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, safeLimit);
}

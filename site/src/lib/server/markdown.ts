import sanitizeHtml from 'sanitize-html';
import { posix } from 'node:path';
import { Marked, Renderer, marked, type Tokens } from 'marked';
import type { ContentRecord } from '../content/catalog';

export interface HeadingRecord {
  depth: number;
  id: string;
  text: string;
}

export interface RenderedMarkdown {
  html: string;
  plainText: string;
  headings: HeadingRecord[];
}

function stripInlineMarkdown(value: string): string {
  return value
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]*>/g, '')
    .replace(new RegExp(String.fromCharCode(96), 'g'), '')
    .replace(/[*_~]/g, '')
    .replace(/\\([\\*_{}[\]()#+\-.!>])/g, '$1')
    .trim();
}

function slugify(value: string): string {
  const slug = value
    .normalize('NFC')
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/[\s-]+/g, '-');
  return slug || 'section';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function plainTextFromHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;/gi, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export interface RenderMarkdownOptions {
  sourcePath?: string;
  basePath?: string;
  records?: readonly ContentRecord[];
  omitFirstH1?: boolean;
}

function stripYamlFrontmatter(markdown: string): string {
  const match = markdown.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  if (!match || !/^(?:name|title|description):[ \t]*/m.test(match[1])) return markdown;
  return markdown.slice(match[0].length);
}

function canonicalSourceHref(sourcePath: string, suffix: string): string {
  const encodedPath = sourcePath.split('/').map(encodeURIComponent).join('/');
  return 'https://github.com/leenusdarnal/ForgeKit/blob/main/' + encodedPath + suffix;
}

function resolveMarkdownHref(href: string, options: RenderMarkdownOptions): string {
  const sourcePath = options.sourcePath;
  if (!sourcePath || !href || href.startsWith('#')) return href;

  let target: URL;
  try {
    target = new URL(href, 'https://forgekit.invalid/' + sourcePath);
  } catch {
    return '#';
  }

  if (target.origin !== 'https://forgekit.invalid') return href;

  const rawPath = href.split(/[?#]/, 1)[0];
  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(rawPath);
  } catch {
    return '#';
  }

  const repositoryPath = posix.normalize(
    decodedPath.startsWith('/')
      ? decodedPath.replace(/^[/]+/, '')
      : posix.join(posix.dirname(sourcePath), decodedPath)
  );

  if (
    repositoryPath === '.' ||
    repositoryPath === '..' ||
    repositoryPath.startsWith('../') ||
    repositoryPath.startsWith('/')
  ) {
    return '#';
  }

  const suffix = target.search + target.hash;
  if (repositoryPath.toLowerCase().endsWith('.md')) {
    const record = options.records?.find((item) => item.sourcePath === repositoryPath);
    if (record) {
      const base = (options.basePath ?? '').replace(/^[/]+|[/]+$/g, '');
      const prefix = base ? '/' + base : '';
      return prefix + '/' + record.section + '/' + record.slug + '/' + suffix;
    }
  }

  return canonicalSourceHref(repositoryPath, suffix);
}


function resolveMarkdownImageSrc(href: string, options: RenderMarkdownOptions): string {
  const sourcePath = options.sourcePath;
  if (!sourcePath || !href) return href;

  let target: URL;
  try {
    target = new URL(href, 'https://forgekit.invalid/' + sourcePath);
  } catch {
    return '#';
  }
  if (target.origin !== 'https://forgekit.invalid') return href;

  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(href.split(/[?#]/, 1)[0]);
  } catch {
    return '#';
  }

  const repositoryPath = posix.normalize(
    decodedPath.startsWith('/')
      ? decodedPath.replace(/^[/]+/, '')
      : posix.join(posix.dirname(sourcePath), decodedPath)
  );
  if (
    repositoryPath === '.' ||
    repositoryPath === '..' ||
    repositoryPath.startsWith('../') ||
    !repositoryPath.startsWith('site/static/')
  ) {
    return '#';
  }

  const assetPath = repositoryPath
    .slice('site/static/'.length)
    .split('/')
    .map(encodeURIComponent)
    .join('/');
  const base = (options.basePath ?? '').replace(/^[/]+|[/]+$/g, '');
  const prefix = base ? '/' + base : '';
  return prefix + '/' + assetPath + target.search + target.hash;
}

export function renderMarkdown(markdown: string, options: RenderMarkdownOptions = {}): RenderedMarkdown {
  const headings: HeadingRecord[] = [];
  const usedIds = new Map<string, number>();
  const renderer = new Renderer();
  let omittedFirstH1 = false;

  renderer.html = () => '';
  renderer.link = function (this: Renderer, token: Tokens.Link): string {
    const href = resolveMarkdownHref(token.href, options);
    const title = token.title ? ' title="' + escapeHtml(token.title) + '"' : '';
    const text = this.parser.parseInline(token.tokens) as string;
    return '<a href="' + escapeHtml(href) + '"' + title + '>' + text + '</a>';
  };

  renderer.image = (token: Tokens.Image): string => {
    const src = resolveMarkdownImageSrc(token.href, options);
    const alt = escapeHtml(token.text);
    const title = token.title ? ' title="' + escapeHtml(token.title) + '"' : '';
    return '<img src="' + escapeHtml(src) + '" alt="' + alt + '"' + title + '>';
  };
  renderer.heading = (token: Tokens.Heading): string => {
    if (options.omitFirstH1 && token.depth === 1 && !omittedFirstH1) {
      omittedFirstH1 = true;
      return '';
    }
    const text = stripInlineMarkdown(token.text);
    const baseId = slugify(text);
    const occurrence = usedIds.get(baseId) ?? 0;
    usedIds.set(baseId, occurrence + 1);
    const id = occurrence === 0 ? baseId : baseId + '-' + occurrence;
    headings.push({ depth: token.depth, id, text });
    const inlineHtml = marked.parseInline(token.text) as string;
    return '<h' + token.depth + ' id="' + escapeHtml(id) + '">' + inlineHtml + '</h' + token.depth + '>';
  };

  const parser = new Marked({ gfm: true, renderer });
  const parsed = parser.parse(stripYamlFrontmatter(markdown));
  if (typeof parsed !== 'string') throw new Error('Markdown parser returned an asynchronous result unexpectedly.');

  const sanitizedHtml = sanitizeHtml(parsed, {
    allowedTags: [
      'a', 'blockquote', 'br', 'code', 'del', 'em', 'h1', 'h2', 'h3', 'h4',
      'h5', 'h6', 'hr', 'img', 'li', 'ol', 'p', 'pre', 's', 'strong',
      'sub', 'sup', 'table', 'tbody', 'td', 'th', 'thead', 'tr', 'ul'
    ],
    allowedAttributes: {
      a: ['href', 'title'],
      h1: ['id'], h2: ['id'], h3: ['id'], h4: ['id'], h5: ['id'], h6: ['id'],
      img: ['src', 'alt', 'title'],
      td: ['align'], th: ['align']
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowedSchemesAppliedToAttributes: ['href', 'src'],
    allowProtocolRelative: false,
    disallowedTagsMode: 'completelyDiscard'
  });

  // Add keyboard-scrollable wrappers only after sanitization so raw source HTML
  // cannot introduce region roles, labels or focusable containers.
  const html = sanitizedHtml.replace(/<table>([\\s\\S]*?)<\\/table>/g, (_match, tableMarkup: string) => {
    const headers = Array.from(tableMarkup.matchAll(/<th\\b[^>]*>([\\s\\S]*?)<\\/th>/gi))
      .map((match) => plainTextFromHtml(match[1]).slice(0, 48))
      .filter(Boolean)
      .slice(0, 3);
    const label = headers.length > 0
      ? 'Scrollable table: ' + headers.join(', ')
      : 'Scrollable data table';
    return '<div class="table-scroll-region" role="region" tabindex="0" aria-label="' + escapeHtml(label) + '">' +
      '<table>' + tableMarkup + '</table></div>';
  });

  return { html, plainText: plainTextFromHtml(html), headings };
}

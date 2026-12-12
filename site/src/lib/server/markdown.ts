import sanitizeHtml from 'sanitize-html';
import { Marked, Renderer, marked, type Tokens } from 'marked';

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

export function renderMarkdown(markdown: string): RenderedMarkdown {
  const headings: HeadingRecord[] = [];
  const usedIds = new Map<string, number>();
  const renderer = new Renderer();

  renderer.html = () => '';
  renderer.heading = (token: Tokens.Heading): string => {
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
  const parsed = parser.parse(markdown);
  if (typeof parsed !== 'string') throw new Error('Markdown parser returned an asynchronous result unexpectedly.');

  const html = sanitizeHtml(parsed, {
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

  return { html, plainText: plainTextFromHtml(html), headings };
}

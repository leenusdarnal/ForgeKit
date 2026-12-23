import { describe, expect, it } from 'vitest';
import { renderMarkdown } from './markdown';

describe('renderMarkdown', () => {
  it('preserves common Markdown structures and internal links', () => {
    const result = renderMarkdown(
      '# Main title\n\n## A section\n\n- One\n- Two\n\n`code` and [safe](#a-section).'
    );

    expect(result.html).toContain('<h1');
    expect(result.html).toContain('<ul>');
    expect(result.html).toContain('<code>code</code>');
    expect(result.html).toContain('href="#a-section"');
    expect(result.headings.map((heading) => heading.text)).toEqual(['Main title', 'A section']);
  });

  it('strips leading skill frontmatter and can omit the duplicate document title', () => {
    const result = renderMarkdown(
      [
        '---',
        'name: spec-driven-development',
        'description: A reusable planning workflow for substantial software changes.',
        '---',
        '',
        '# Spec-Driven Development',
        '',
        '## Workflow',
        '',
        'Plan, implement and verify.'
      ].join('\n'),
      { omitFirstH1: true }
    );

    expect(result.html).not.toContain('name: spec-driven-development');
    expect(result.html).not.toContain('description: A reusable planning workflow');
    expect(result.html).not.toContain('<h1');
    expect(result.html).toContain('<h2 id="workflow">Workflow</h2>');
    expect(result.plainText).not.toContain('name:');
    expect(result.headings.map((heading) => heading.text)).toEqual(['Workflow']);
  });

  it('wraps Markdown tables in named keyboard-scrollable regions', () => {
    const result = renderMarkdown(
      [
        '| ID | Severity | Finding |',
        '|---|---|---|',
        '| FK-AUD-01 | High | CI failed before validation |'
      ].join(String.fromCharCode(10))
    );

    expect(result.html).toContain(
      '<div class="table-scroll-region" role="region" tabindex="0" aria-label="Scrollable table: ID, Severity, Finding">'
    );
    expect(result.html).toContain('<table>');
    expect(result.html).toContain('</table></div>');
    expect(result.plainText).toContain('FK-AUD-01');
  });

  it('does not preserve raw HTML focus or ARIA attributes in table cells', () => {
    const result = renderMarkdown(
      [
        '| Name | State |',
        '|---|---|',
        '| <span tabindex="0" aria-label="injected" onclick="alert(1)">Example</span> | Ready |'
      ].join(String.fromCharCode(10))
    );

    expect(result.html).toContain('class="table-scroll-region"');
    expect(result.html).not.toContain('aria-label="injected"');
    expect(result.html).not.toContain('onclick');
    expect(result.html).not.toContain('alert(1)');
  });

  it('strips executable raw HTML and inline event handlers', () => {
    const result = renderMarkdown(
      '<script>alert(1)</script><img src="https://example.com/x.png" onerror="alert(2)"><p onclick="alert(3)">Unsafe raw text</p>\n\nSafe Markdown text.'
    );

    expect(result.html).not.toMatch(/<script|onerror|onclick|alert\(/i);
    expect(result.html).toContain('Safe Markdown text');
    expect(result.html).not.toContain('Unsafe raw text');
  });

  it('rejects unsafe URL schemes and protocol-relative links', () => {
    const result = renderMarkdown(
      '[script](javascript:alert(1)) [data](data:text/html,evil) [protocol](//evil.example)'
    );

    expect(result.html).not.toContain('javascript:');
    expect(result.html).not.toContain('data:text/html');
    expect(result.html).not.toContain('href="//evil.example"');
  });

  it('ignores raw HTML elements entirely instead of trusting embedded markup', () => {
    const result = renderMarkdown('<div><strong>unsafe wrapper</strong></div>\n\n# Visible heading');

    expect(result.html).not.toContain('<div>');
    expect(result.html).toContain('<h1');
    expect(result.plainText).toContain('Visible heading');
  });

  it('rewrites relative Markdown links to published article routes and preserves fragments', () => {
    const result = renderMarkdown(
      '[First project workflow](../docs/FIRST-PROJECT-WORKFLOW.md#the-first-60-90-minutes)',
      {
        sourcePath: 'docs/PRODUCT-CHARTER.md',
        basePath: '/ForgeKit',
        records: [
          {
            section: 'guides',
            slug: 'first-project-workflow',
            sourcePath: 'docs/FIRST-PROJECT-WORKFLOW.md',
            summary: 'First project workflow guide.',
            related: []
          }
        ]
      }
    );

    expect(result.html).toContain(
      'href="/ForgeKit/guides/first-project-workflow/#the-first-60-90-minutes"'
    );
  });

  it('renders unpublished relative Markdown links as plain text', () => {
    const result = renderMarkdown(
      '[Internal note](../private/INTERNAL.md)',
      { sourcePath: 'docs/PRODUCT-CHARTER.md', records: [] }
    );

    expect(result.html).toContain(
      'Internal note'
    );
  });

  it('renders outbound Markdown links as text without an anchor', () => {
    const result = renderMarkdown('[External documentation](https://example.invalid/guide)');
    expect(result.html).toContain('External documentation');
    expect(result.html).not.toContain('<a');
    expect(result.html).not.toContain('example.invalid');
  });

  it('creates stable unique anchors for duplicate and Unicode headings', () => {
    const result = renderMarkdown('# Über Guide\n\n## Über Guide\n\n## Über Guide');

    expect(result.headings.map((heading) => heading.id)).toEqual([
      'über-guide',
      'über-guide-1',
      'über-guide-2'
    ]);
    expect(result.headings.map((heading) => heading.depth)).toEqual([1, 2, 2]);
  });

  it('resolves local static image assets through the configured site base path', () => {
    const result = renderMarkdown(
      '![A system context diagram](../site/static/diagrams/system-context.svg "System context")',
      { sourcePath: 'docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md', basePath: '/ForgeKit' }
    );

    expect(result.html).toContain(
      '<img src="/ForgeKit/diagrams/system-context.svg" alt="A system context diagram" title="System context" />'
    );
  });

  it('rejects local image paths outside the published static asset directory', () => {
    const result = renderMarkdown(
      '![Private file](../private/secret.svg)',
      { sourcePath: 'docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md', basePath: '/ForgeKit' }
    );

    expect(result.html).toContain('Private file');
    expect(result.html).not.toContain('<img');
    expect(result.html).not.toContain('/private/secret.svg');
  });

  it('does not request external images and preserves their alternative text', () => {
    const result = renderMarkdown(
      '![Diagram & overview](https://example.com/diagram.svg)',
      { sourcePath: 'docs/INTERFACE-DESIGN-AND-DATA-VISUALIZATION.md' }
    );

    expect(result.html).not.toContain('https://example.com/diagram.svg');
    expect(result.html).not.toContain('<img');
    expect(result.html).toContain('Diagram &amp; overview');
  });

});

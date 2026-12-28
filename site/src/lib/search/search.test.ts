import { describe, expect, it } from 'vitest';
import { highlightMatches, searchDocuments } from './search';
import type { SearchDocument } from '../server/content';

const index: SearchDocument[] = [
  {
    title: 'Project setup',
    section: 'guides',
    href: '/guides/project-setup/',
    headings: ['Ask the agent to plan first', 'Release'],
    bodyText: 'Create the project, write a brief, and ask your agent to plan before implementation.'
  },
  {
    title: 'Quality gates',
    section: 'guides',
    href: '/guides/quality-gates/',
    headings: ['Testing and verification'],
    bodyText: 'Use tests and review before releasing your project.'
  },
  {
    title: 'Engineering Workbench',
    section: 'workbench',
    href: '/workbench/',
    headings: ['Project brief generator', 'Requirements and acceptance criteria', 'Component relationship visualizer', 'Dependency-aware implementation planner', 'Coding-agent task generator', 'ForgeKit adoption', 'Release checklist'],
    bodyText: 'Create project briefs, requirements, acceptance criteria, architecture diagrams, dependency-aware implementation plans, coding-agent tasks, project adoption prompts and release verification checklists.'
  },
  {
    title: 'Project brief',
    section: 'templates',
    href: '/templates/project-brief/',
    headings: ['Outcome and constraints'],
    bodyText: 'Capture the project outcome, users and constraints.'
  }
];

describe('searchDocuments', () => {
  it('matches case-insensitively across title, heading and body text', () => {
    expect(searchDocuments(index, 'PROJECT').map((item) => item.title)).toEqual([
      'Project brief',
      'Project setup',
      'Engineering Workbench',
      'Quality gates'
    ]);
  });


  it('finds the Engineering Workbench by its name and its core tasks', () => {
    expect(searchDocuments(index, 'workbench')[0]).toMatchObject({ title: 'Engineering Workbench', href: '/workbench/' });
    expect(searchDocuments(index, 'architecture diagrams')[0]?.title).toBe('Engineering Workbench');
    expect(searchDocuments(index, 'release checklist')[0]?.title).toBe('Engineering Workbench');
  });

  it('ranks title matches ahead of body-only matches', () => {
    const results = searchDocuments(index, 'quality');
    expect(results[0].title).toBe('Quality gates');
  });

  it('requires every query term to match and returns no results when one does not', () => {
    expect(searchDocuments(index, 'project missing')).toEqual([]);
  });

  it('includes a useful excerpt for body matches', () => {
    const result = searchDocuments(index, 'implementation')[0];
    expect(result.excerpt.toLowerCase()).toContain('implementation');
  });

  it('returns the most relevant matching heading as search context', () => {
    const result = searchDocuments(index, 'agent plan').find((item) => item.title === 'Project setup');
    expect(result?.matchedHeading).toBe('Ask the agent to plan first');
  });

  it('highlights case-insensitive query terms while preserving unmatched text', () => {
    expect(highlightMatches('Build with Agents safely', 'agents build')).toEqual([
      { text: 'Build', matched: true },
      { text: ' with ', matched: false },
      { text: 'Agents', matched: true },
      { text: ' safely', matched: false }
    ]);
  });

  it('treats query punctuation literally and leaves empty queries unchanged', () => {
    expect(highlightMatches('Use C++ (not C)', 'C++')).toEqual([
      { text: 'Use ', matched: false },
      { text: 'C++', matched: true },
      { text: ' (not C)', matched: false }
    ]);
    expect(highlightMatches('No match', '')).toEqual([{ text: 'No match', matched: false }]);
  });

  it('returns no results for blank input and respects a non-negative result limit', () => {
    expect(searchDocuments(index, '   ')).toEqual([]);
    expect(searchDocuments(index, 'project', 1)).toHaveLength(1);
    expect(searchDocuments(index, 'project', -2)).toEqual([]);
  });
});

import { describe, expect, it } from 'vitest';
import { buildAdoptionPrompt } from './adoption';

describe('ForgeKit adoption prompt', () => {
  const base = {
    projectName: 'Example project',
    stack: 'Existing stack',
    context: 'A small project.',
    constraints: 'No paid services.',
    agent: 'Codex'
  };

  it.each(['new', 'existing'] as const)('includes design and known-failure adoption for a %s project', (mode) => {
    const prompt = buildAdoptionPrompt({ ...base, mode });

    expect(prompt).toContain('docs/AGENT-DESIGN-GUIDE.md');
    expect(prompt).toContain('docs/KNOWN-FAILURES.md');
    expect(prompt).toContain('Design guidance is part of every ForgeKit adoption');
    expect(prompt).toContain('Known-failure guidance is also part of every ForgeKit adoption');
    expect(prompt).toContain('project-owned, lightweight known-failures register');
    expect(prompt).toContain('link it from the canonical agent instructions');
    expect(prompt).toContain('Do not copy ForgeKit’s own visual style');
    expect(prompt).toContain('established cause');
  });
});

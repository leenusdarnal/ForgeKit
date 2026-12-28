import { describe, expect, it } from 'vitest';
import {
  buildAgentTask,
  buildArchitectureSvg,
  buildImplementationPlan,
  buildProjectBrief,
  buildRequirementsSpec,
  parseImplementationPlan,
  parseRequirements
} from './workbench';

const brief = {
  name: 'Field Notes',
  problem: 'Teams lose project context.',
  users: 'Small engineering teams.',
  outcome: 'Create a shared project brief.',
  constraints: 'No paid services.',
  stack: 'Existing stack'
};

describe('engineering workbench generators', () => {
  it('builds a project brief and marks missing fields as TBD', () => {
    const result = buildProjectBrief(brief);
    expect(result).toContain('# Project brief');
    expect(result).toContain('Teams lose project context.');
    expect(buildProjectBrief({ ...brief, problem: '' })).toContain('TBD');
  });

  it('turns requirement lines into stable IDs and acceptance criteria', () => {
    expect(parseRequirements('- Users can search\n2. Results are keyboard accessible')).toEqual([
      'Users can search',
      'Results are keyboard accessible'
    ]);
    const spec = buildRequirementsSpec('Users can search\nResults are keyboard accessible');
    expect(spec).toContain('REQ-01');
    expect(spec).toContain('AC-02');
  });

  it('orders tasks after their dependencies, even when entered out of order', () => {
    const result = parseImplementationPlan(
      'TASK-03 | Verify | TASK-02\nTASK-01 | Define scope\nTASK-02 | Build | TASK-01'
    );
    expect(result.errors).toEqual([]);
    expect(result.ordered.map((task) => task.id)).toEqual(['TASK-01', 'TASK-02', 'TASK-03']);
    expect(buildImplementationPlan('TASK-02 | Build | TASK-01\nTASK-01 | Define scope')).toContain('TASK-01');
  });

  it('rejects unknown dependencies and dependency cycles', () => {
    expect(parseImplementationPlan('TASK-01 | Build | TASK-99').errors[0]).toContain('unknown task');
    expect(parseImplementationPlan('TASK-01 | A | TASK-02\nTASK-02 | B | TASK-01').errors[0]).toContain('cycle');
  });

  it('generates an agent prompt from the brief, requirements and plan', () => {
    const prompt = buildAgentTask(brief, 'REQ-01: Search', 'TASK-01: Build search');
    expect(prompt).toContain('Field Notes');
    expect(prompt).toContain('REQ-01: Search');
    expect(prompt).toContain('TASK-01: Build search');
    expect(prompt).toContain('verification evidence');
  });

  it('escapes user-supplied labels in a downloadable architecture SVG', () => {
    const svg = buildArchitectureSvg(['Browser UI', '<script>alert(1)</script>', 'Data store']);
    expect(svg).toContain('&lt;script&gt;');
    expect(svg).not.toContain('<script>');
    expect(svg).toContain('aria-labelledby');
    expect(svg).toContain('<svg');
  });
});
